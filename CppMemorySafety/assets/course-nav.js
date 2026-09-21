(function loadSharedTheme() {
  var source = document.currentScript;
  if (!source) return;
  var shared = new URL("../../assets/", source.src);
  if (!document.querySelector("link[data-stellarquest-theme]")) {
    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = new URL("theme-toggle.css", shared).href;
    link.setAttribute("data-stellarquest-theme", "");
    document.head.appendChild(link);
  }
  if (!document.getElementById("stellarquest-theme-script")) {
    var script = document.createElement("script");
    script.id = "stellarquest-theme-script";
    script.src = new URL("theme.js", shared).href;
    document.head.appendChild(script);
  }
})();

(() => {
  "use strict";
  const course = {
    storageKey: "stellarquest:cpp-memory-safety:course-nav",
    label: "C++ 资源生命周期课程",
    countSuffix: "课",
    lessons: [
      { file: "0001-descriptor-is-not-resource.html", title: "第 1 课 · 描述符不是资源" },
      { file: "0002-shallow-copy-and-ownership-handoff.html", title: "第 2 课 · 浅拷贝与清理责任交接" },
      { file: "0003-call-chain-resource-ledger.html", title: "第 3 课 · 调用链资源账本" },
      { file: "0004-shared-ptr-is-not-always-owner.html", title: "第 4 课 · shared_ptr 不一定是 owner" }
    ]
  };
  const fileName = decodeURIComponent(window.location.pathname).split(/[\\/]/).pop();
  const host = document.querySelector(".wrap, article") || document.body;
  if (!host || host.querySelector(".course-nav")) return;
  const currentIndex = course.lessons.findIndex((lesson) => lesson.file === fileName);
  const makeNavigation = () => {
    const details = document.createElement("details"); details.className = "course-nav";
    try { details.open = window.localStorage.getItem(course.storageKey) !== "closed"; } catch (_) { details.open = true; }
    details.addEventListener("toggle", () => { try { window.localStorage.setItem(course.storageKey, details.open ? "open" : "closed"); } catch (_) {} });
    const summary = document.createElement("summary"); summary.className = "course-nav__summary";
    const label = document.createElement("span"); label.className = "course-nav__label"; label.textContent = course.label;
    const count = document.createElement("span"); count.className = "course-nav__count"; count.textContent = `${course.lessons.length} ${course.countSuffix}`;
    summary.append(label, count); details.append(summary);
    const nav = document.createElement("nav"); nav.setAttribute("aria-label", course.label);
    const list = document.createElement("ol"); list.className = "course-nav__list";
    course.lessons.forEach((lesson) => { const item = document.createElement("li"); item.className = "course-nav__item"; const link = document.createElement("a"); link.className = "course-nav__link"; link.href = lesson.file; link.textContent = lesson.title; if (lesson.file === fileName) { item.classList.add("is-current"); link.setAttribute("aria-current", "page"); } item.append(link); list.append(item); });
    nav.append(list); details.append(nav); return details;
  };
  host.insertBefore(makeNavigation(), host.firstChild);
  const footer = document.createElement("footer"); footer.className = "course-footer";
  const next = currentIndex >= 0 ? course.lessons[currentIndex + 1] : null;
  if (next) { const p = document.createElement("p"); p.className = "course-footer__next"; const a = document.createElement("a"); a.href = next.file; a.textContent = `下一课：${next.title}`; p.append(a); footer.append(p); }
  footer.append(makeNavigation()); host.append(footer);
})();
