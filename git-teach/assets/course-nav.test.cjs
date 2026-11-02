// Run: node git-teach/assets/course-nav.test.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { pathToFileURL, fileURLToPath } = require('node:url');

class Element {
  constructor(tag) { this.tag = tag; this.children = []; this.attributes = {}; this.classList = { add() {} }; }
  append(...children) { this.children.push(...children); }
  insertBefore(child) { this.children.unshift(child); }
  setAttribute(name, value) { this.attributes[name] = value; }
  addEventListener() {}
  querySelector() { return null; }
}
function descendants(element) {
  return [element, ...element.children.flatMap(descendants)];
}

const script = path.join(__dirname, 'course-nav.js');
const source = fs.readFileSync(script, 'utf8');
const lessonsDir = path.resolve(__dirname, '../lessons');
const files = fs.readdirSync(lessonsDir).filter(name => name.endsWith('.html')).sort();
for (const folder of ['lessons', 'reference']) {
  const dir = path.resolve(__dirname, '..', folder);
  for (const file of fs.readdirSync(dir).filter(name => name.endsWith('.html'))) {
    const host = new Element('main');
    const location = new URL(pathToFileURL(path.join(dir, file)));
    const document = {
      currentScript: { src: pathToFileURL(script).href },
      querySelector: selector => selector === '.wrap, article' ? host : {},
      getElementById: () => ({}),
      createElement: tag => new Element(tag),
    };
    vm.runInNewContext(source, { document, window: { location, localStorage: { getItem: () => null } }, URL });
    const elements = descendants(host);
    const navs = elements.filter(e => e.className === 'course-nav');
    assert.equal(navs.length, 2);
    for (const nav of navs) {
      const links = descendants(nav).filter(e => e.tag === 'a');
      assert.deepEqual(links.map(e => path.basename(fileURLToPath(e.href))), files);
      for (const link of links) assert.ok(fs.existsSync(fileURLToPath(link.href)));
      const current = links.filter(e => e.attributes['aria-current'] === 'page');
      assert.equal(current.length, folder === 'lessons' ? 1 : 0);
      if (current.length) assert.equal(current[0].href, location.href);
    }
    const next = elements.filter(e => e.className === 'course-footer__next');
    const index = files.indexOf(file);
    const expected = folder === 'lessons' && index + 1 < files.length;
    assert.equal(next.length, expected ? 1 : 0);
    if (expected) assert.equal(next[0].children[0].href, pathToFileURL(path.join(lessonsDir, files[index + 1])).href);
  }
}
console.log(`PASS: course links, current markers and next links from all ${files.length} lessons and every reference page`);
