(function () {
  "use strict";

  var SCRIPT_BASE = document.currentScript
    ? new URL("./", document.currentScript.src)
    : new URL("assets/", window.location.href);

  var KATEX_CSS = "https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css";
  var KATEX_JS = "https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js";
  var MERMAID_JS = "https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.min.js";

  function escapeHtml(text) {
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function sanitizeUrl(url) {
    var trimmed = (url || "").trim();
    if (!trimmed) return "#";
    if (/^(javascript|vbscript|data:text\/html):/i.test(trimmed)) return "#";
    return trimmed;
  }

  function slugify(text, seen) {
    var base = text
      .toLowerCase()
      .trim()
      .replace(/<[^>]+>/g, "")
      .replace(/[^\w\u4e00-\u9fff\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/^-+|-+$/g, "") || "section";
    var slug = base;
    var index = 2;
    while (seen[slug]) {
      slug = base + "-" + index;
      index += 1;
    }
    seen[slug] = true;
    return slug;
  }

  function parseMarkdown(source) {
    var text = source.replace(/\r\n?/g, "\n");
    var codeBlocks = [];
    var mermaidBlocks = [];
    var mathBlocks = [];
    var tocItems = [];
    var seenSlugs = Object.create(null);

    // 1. Protect fenced code blocks (``` or ~~~)
    text = text.replace(
      /(^|\n)[ \t]*(`{3,}|~{3,})([^\n]*)\n([\s\S]*?)\n[ \t]*\2[ \t]*(?=\n|$)/g,
      function (_, lead, fence, info, body) {
        var lang = (info || "").trim().split(/\s+/)[0].toLowerCase();
        var token;
        if (lang === "mermaid") {
          token = "@@SQ_MERMAID_" + mermaidBlocks.length + "@@";
          mermaidBlocks.push(body);
        } else {
          token = "@@SQ_CODE_" + codeBlocks.length + "@@";
          var cls = lang ? ' class="language-' + escapeHtml(lang) + '"' : "";
          codeBlocks.push("<pre><code" + cls + ">" + escapeHtml(body) + "</code></pre>");
        }
        return lead + "\n" + token + "\n";
      }
    );

    // 2. Protect display math ($$...$$ and \[...\])
    text = text.replace(/\$\$([\s\S]+?)\$\$/g, function (_, expr) {
      var idx = mathBlocks.length;
      mathBlocks.push({ expr: expr.trim(), display: true });
      return "\n@@SQ_MATH_BLOCK_" + idx + "@@\n";
    });
    text = text.replace(/\\\[([\s\S]+?)\\\]/g, function (_, expr) {
      var idx = mathBlocks.length;
      mathBlocks.push({ expr: expr.trim(), display: true });
      return "\n@@SQ_MATH_BLOCK_" + idx + "@@\n";
    });

    function renderInline(raw) {
      var inlineCodes = [];
      var inlineMaths = [];
      var escapedChars = [];

      // Protect inline code spans first
      var s = raw.replace(/(`+)([\s\S]*?)\1/g, function (_, ticks, code) {
        var token = "@@SQ_ICODE_" + inlineCodes.length + "@@";
        inlineCodes.push("<code>" + escapeHtml(code.trim()) + "</code>");
        return token;
      });

      // Protect backslash escapes so \$ doesn't trigger inline math
      s = s.replace(/\\([\\`*_{}[\]()#+\-.!|>~$])/g, function (_, ch) {
        var token = "@@SQ_ESC_" + escapedChars.length + "@@";
        escapedChars.push(escapeHtml(ch));
        return token;
      });

      // Protect inline math: \(...\) and $...$
      s = s.replace(/\\\((.+?)\\\)/g, function (_, expr) {
        var idx = mathBlocks.length;
        mathBlocks.push({ expr: expr.trim(), display: false });
        var token = "@@SQ_IMATH_" + inlineMaths.length + "@@";
        inlineMaths.push('<span class="sq-math" data-math-idx="' + idx + '">' + escapeHtml(expr.trim()) + "</span>");
        return token;
      });

      s = s.replace(/(^|[^$])\$([^\s$][^$\n]*?[^\s$]|[^\s$])\$(?!\$)/g, function (_, prefix, expr) {
        var idx = mathBlocks.length;
        mathBlocks.push({ expr: expr.trim(), display: false });
        var token = "@@SQ_IMATH_" + inlineMaths.length + "@@";
        inlineMaths.push('<span class="sq-math" data-math-idx="' + idx + '">' + escapeHtml(expr.trim()) + "</span>");
        return prefix + token;
      });

      s = escapeHtml(s);

      // Images and links
      s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g, function (_, alt, url, title) {
        var titleAttr = title ? ' title="' + escapeHtml(title) + '"' : "";
        return '<img src="' + escapeHtml(sanitizeUrl(url)) + '" alt="' + escapeHtml(alt) + '"' + titleAttr + ' loading="lazy">';
      });

      s = s.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g, function (_, label, url, title) {
        var titleAttr = title ? ' title="' + escapeHtml(title) + '"' : "";
        var safeUrl = sanitizeUrl(url);
        var ext = /^https?:\/\//i.test(safeUrl) ? ' target="_blank" rel="noopener"' : "";
        return '<a href="' + escapeHtml(safeUrl) + '"' + titleAttr + ext + ">" + label + "</a>";
      });

      // Strikethrough, bold, italic
      s = s.replace(/~~([^~]+)~~/g, "<del>$1</del>");
      s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
      s = s.replace(/__([^_]+)__/g, "<strong>$1</strong>");
      s = s.replace(/\*([^*\n]+)\*/g, "<em>$1</em>");
      s = s.replace(/(^|[^\w])_([^_\n]+)_(?=[^\w]|$)/g, "$1<em>$2</em>");

      // Restore inline math, escapes, and inline code
      s = s.replace(/@@SQ_IMATH_(\d+)@@/g, function (_, i) {
        return inlineMaths[Number(i)];
      });
      s = s.replace(/@@SQ_ESC_(\d+)@@/g, function (_, i) {
        return escapedChars[Number(i)];
      });
      s = s.replace(/@@SQ_ICODE_(\d+)@@/g, function (_, i) {
        return inlineCodes[Number(i)];
      });
      return s;
    }

    function isTableSeparator(line) {
      return /^\s*\|?(\s*:?-{3,}:?\s*\|)+\s*:?-{3,}:?\s*\|?\s*$/.test(line) ||
        /^\s*\|?\s*:?-{3,}:?\s*\|?\s*$/.test(line);
    }

    function splitTableRow(line) {
      var trimmed = line.trim();
      if (trimmed.charAt(0) === "|") trimmed = trimmed.slice(1);
      if (trimmed.charAt(trimmed.length - 1) === "|") trimmed = trimmed.slice(0, -1);
      return trimmed.split("|").map(function (cell) { return cell.trim(); });
    }

    function parseAlignments(sepLine) {
      return splitTableRow(sepLine).map(function (cell) {
        var left = cell.charAt(0) === ":";
        var right = cell.charAt(cell.length - 1) === ":";
        if (left && right) return "center";
        if (right) return "right";
        if (left) return "left";
        return "";
      });
    }

    function parseBlocks(lines) {
      var out = [];
      var i = 0;

      function isBoundary(idx) {
        if (idx >= lines.length) return true;
        var l = lines[idx];
        if (!l.trim()) return true;
        if (/^@@SQ_(CODE|MERMAID|MATH_BLOCK)_\d+@@\s*$/.test(l.trim())) return true;
        if (/^\s{0,3}#{1,6}\s+/.test(l)) return true;
        if (/^\s{0,3}([-*_])(?:\s*\1){2,}\s*$/.test(l)) return true;
        if (/^\s{0,3}>\s?/.test(l)) return true;
        if (/^\s*([*+-]|\d+\.)\s+/.test(l)) return true;
        return false;
      }

      while (i < lines.length) {
        var line = lines[i];
        var trimmed = line.trim();

        if (!trimmed) {
          i += 1;
          continue;
        }

        // Protected block tokens
        var codeMatch = trimmed.match(/^@@SQ_CODE_(\d+)@@$/);
        if (codeMatch) {
          out.push(codeBlocks[Number(codeMatch[1])]);
          i += 1;
          continue;
        }

        var mermaidMatch = trimmed.match(/^@@SQ_MERMAID_(\d+)@@$/);
        if (mermaidMatch) {
          var mIdx = Number(mermaidMatch[1]);
          out.push(
            '<div class="mermaid-block" data-mermaid-idx="' + mIdx + '">' +
            '<pre class="mermaid-fallback"><code>' + escapeHtml(mermaidBlocks[mIdx]) + "</code></pre>" +
            "</div>"
          );
          i += 1;
          continue;
        }

        var mathMatch = trimmed.match(/^@@SQ_MATH_BLOCK_(\d+)@@$/);
        if (mathMatch) {
          var mbIdx = Number(mathMatch[1]);
          out.push(
            '<div class="sq-math-block sq-math" data-math-idx="' + mbIdx + '">' +
            '<code class="math-fallback">' + escapeHtml(mathBlocks[mbIdx].expr) + "</code>" +
            "</div>"
          );
          i += 1;
          continue;
        }

        // ATX Headings
        var headingMatch = line.match(/^\s{0,3}(#{1,6})\s+(.+?)\s*#*\s*$/);
        if (headingMatch) {
          var level = headingMatch[1].length;
          var contentHtml = renderInline(headingMatch[2]);
          var slug = slugify(contentHtml, seenSlugs);
          if (level >= 1 && level <= 4) {
            tocItems.push({ level: level, id: slug, text: contentHtml.replace(/<[^>]+>/g, "") });
          }
          out.push(
            "<h" + level + ' id="' + slug + '">' +
            contentHtml +
            '<a class="md-anchor" href="#' + slug + '" aria-label="段落链接">#</a>' +
            "</h" + level + ">"
          );
          i += 1;
          continue;
        }

        // Horizontal rule
        if (/^\s{0,3}([-*_])(?:\s*\1){2,}\s*$/.test(line)) {
          out.push("<hr>");
          i += 1;
          continue;
        }

        // Blockquote
        if (/^\s{0,3}>\s?/.test(line)) {
          var quoteLines = [];
          while (i < lines.length && /^\s{0,3}>\s?/.test(lines[i])) {
            quoteLines.push(lines[i].replace(/^\s{0,3}>\s?/, ""));
            i += 1;
          }
          out.push("<blockquote>" + parseBlocks(quoteLines) + "</blockquote>");
          continue;
        }

        // GFM Table
        if (i + 1 < lines.length && line.indexOf("|") !== -1 && isTableSeparator(lines[i + 1])) {
          var headers = splitTableRow(line);
          var aligns = parseAlignments(lines[i + 1]);
          i += 2;
          var bodyRows = [];
          while (i < lines.length && lines[i].trim() && lines[i].indexOf("|") !== -1 && !isBoundary(i)) {
            bodyRows.push(splitTableRow(lines[i]));
            i += 1;
          }
          var thead = "<thead><tr>" + headers.map(function (cell, col) {
            var align = aligns[col] ? ' style="text-align:' + aligns[col] + '"' : "";
            return "<th" + align + ">" + renderInline(cell) + "</th>";
          }).join("") + "</tr></thead>";
          var tbody = bodyRows.length
            ? "<tbody>" + bodyRows.map(function (row) {
                return "<tr>" + headers.map(function (_, col) {
                  var align = aligns[col] ? ' style="text-align:' + aligns[col] + '"' : "";
                  return "<td" + align + ">" + renderInline(row[col] || "") + "</td>";
                }).join("") + "</tr>";
              }).join("") + "</tbody>"
            : "";
          out.push('<div class="md-table-wrap"><table>' + thead + tbody + "</table></div>");
          continue;
        }

        // Lists (supports nesting & GFM task lists)
        var listMatch = line.match(/^(\s*)([*+-]|\d+\.)\s+(.*)$/);
        if (listMatch) {
          var parseList = function (startIdx, baseIndent) {
            var first = lines[startIdx].match(/^(\s*)([*+-]|\d+\.)\s+(.*)$/);
            var ordered = /\d+\./.test(first[2]);
            var tag = ordered ? "ol" : "ul";
            var items = [];
            var idx = startIdx;

            while (idx < lines.length) {
              var m = lines[idx].match(/^(\s*)([*+-]|\d+\.)\s+(.*)$/);
              if (!m) break;
              var indent = m[1].length;
              var itemOrdered = /\d+\./.test(m[2]);
              if (indent < baseIndent || (indent === baseIndent && itemOrdered !== ordered)) break;

              if (indent > baseIndent) {
                var nested = parseList(idx, indent);
                if (items.length) {
                  items[items.length - 1] += nested.html;
                } else {
                  items.push("<li>" + nested.html + "</li>");
                }
                idx = nested.nextIndex;
                continue;
              }

              var itemText = m[3];
              var taskMatch = itemText.match(/^\[([ xX])\]\s+(.*)$/);
              var itemCls = "";
              if (taskMatch) {
                var checked = taskMatch[1].toLowerCase() === "x" ? " checked" : "";
                itemCls = ' class="md-task-item"';
                itemText = '<input type="checkbox" disabled' + checked + ">" + renderInline(taskMatch[2]);
              } else {
                itemText = renderInline(itemText);
              }

              idx += 1;
              var cont = [];
              while (idx < lines.length && lines[idx].trim()) {
                var nextList = lines[idx].match(/^(\s*)([*+-]|\d+\.)\s+/);
                if (nextList) {
                  if (nextList[1].length > baseIndent) {
                    var child = parseList(idx, nextList[1].length);
                    cont.push(child.html);
                    idx = child.nextIndex;
                    continue;
                  }
                  break;
                }
                if (/^\s{2,}/.test(lines[idx])) {
                  cont.push(renderInline(lines[idx].trim()));
                  idx += 1;
                } else {
                  break;
                }
              }

              var inner = itemText + (cont.length ? " " + cont.join(" ") : "");
              items.push("<li" + itemCls + ">" + inner + "</li>");
            }

            return {
              html: "<" + tag + ">" + items.join("") + "</" + tag + ">",
              nextIndex: idx
            };
          };

          var listResult = parseList(i, listMatch[1].length);
          out.push(listResult.html);
          i = listResult.nextIndex;
          continue;
        }

        // Paragraph
        var paraLines = [];
        while (i < lines.length && !isBoundary(i)) {
          if (i + 1 < lines.length && lines[i].indexOf("|") !== -1 && isTableSeparator(lines[i + 1])) {
            break;
          }
          paraLines.push(lines[i].trim());
          i += 1;
        }
        if (paraLines.length) {
          out.push("<p>" + renderInline(paraLines.join(" ")) + "</p>");
        } else {
          out.push("<p>" + renderInline(trimmed) + "</p>");
          i += 1;
        }
      }

      return out.join("\n");
    }

    return {
      html: parseBlocks(text.split("\n")),
      toc: tocItems,
      mathBlocks: mathBlocks,
      mermaidBlocks: mermaidBlocks
    };
  }

  function loadStylesheet(href) {
    if (document.querySelector('link[href="' + href + '"]')) return;
    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;
    document.head.appendChild(link);
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var existing = document.querySelector('script[src="' + src + '"]');
      if (existing) {
        if (existing.dataset.loaded === "1") resolve();
        else existing.addEventListener("load", resolve, { once: true });
        return;
      }
      var script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.addEventListener("load", function () {
        script.dataset.loaded = "1";
        resolve();
      }, { once: true });
      script.addEventListener("error", reject, { once: true });
      document.head.appendChild(script);
    });
  }

  function loadScriptWithLocalFallback(localUrl, cdnUrl, globalCheck) {
    if (globalCheck()) return Promise.resolve();
    return loadScript(localUrl)
      .then(function () {
        if (!globalCheck()) return loadScript(cdnUrl);
      })
      .catch(function () {
        return loadScript(cdnUrl);
      });
  }

  function renderMath(mathBlocks) {
    if (!mathBlocks.length) return;
    loadStylesheet(KATEX_CSS);
    var localKatex = new URL("vendor/katex/katex.min.js", SCRIPT_BASE).href;
    loadScriptWithLocalFallback(localKatex, KATEX_JS, function () {
      return typeof window.katex !== "undefined";
    })
      .then(function () {
        if (!window.katex) return;
        document.querySelectorAll(".sq-math[data-math-idx]").forEach(function (el) {
          var item = mathBlocks[Number(el.dataset.mathIdx)];
          if (!item) return;
          try {
            window.katex.render(item.expr, el, {
              displayMode: item.display,
              throwOnError: false
            });
          } catch (error) {}
        });
      })
      .catch(function () {});
  }

  var activeMermaidBlocks = [];
  var mermaidObserverBound = false;

  function renderAllMermaid() {
    if (!window.mermaid || !activeMermaidBlocks.length) return;
    var theme = document.documentElement.getAttribute("data-theme") === "light" ? "default" : "dark";
    window.mermaid.initialize({ startOnLoad: false, theme: theme, securityLevel: "strict" });
    var blocks = document.querySelectorAll(".mermaid-block[data-mermaid-idx]");
    blocks.forEach(function (el, idx) {
      var code = activeMermaidBlocks[Number(el.dataset.mermaidIdx)];
      if (!code) return;
      var id = "sq-mermaid-" + idx + "-" + Date.now();
      window.mermaid
        .render(id, code)
        .then(function (result) {
          el.innerHTML = result.svg;
        })
        .catch(function () {});
    });
  }

  function renderMermaid(mermaidBlocks) {
    activeMermaidBlocks = mermaidBlocks || [];
    if (!activeMermaidBlocks.length) return;

    var localMermaid = new URL("vendor/mermaid/mermaid.min.js", SCRIPT_BASE).href;
    loadScriptWithLocalFallback(localMermaid, MERMAID_JS, function () {
      return typeof window.mermaid !== "undefined";
    })
      .then(function () {
        renderAllMermaid();
        if (!mermaidObserverBound) {
          mermaidObserverBound = true;
          var observer = new MutationObserver(function (mutations) {
            for (var i = 0; i < mutations.length; i += 1) {
              if (mutations[i].attributeName === "data-theme") {
                renderAllMermaid();
                break;
              }
            }
          });
          observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
        }
      })
      .catch(function () {});
  }

  function renderSource(source) {
    var contentEl = document.getElementById("sq-md-content");
    var rawEl = document.getElementById("sq-md-raw");
    var toggleBtn = document.getElementById("sq-md-toggle");
    var tocEl = document.getElementById("sq-md-toc");

    if (!contentEl) return null;

    var parsed = parseMarkdown(source || "");
    contentEl.innerHTML = parsed.html;
    contentEl.hidden = false;

    if (rawEl) {
      rawEl.textContent = source || "";
      rawEl.hidden = true;
    }

    var hasToc = parsed.toc.length >= 3;
    if (tocEl) {
      tocEl.innerHTML = "";
      tocEl.hidden = true;
      if (hasToc) {
        var details = document.createElement("details");
        var summary = document.createElement("summary");
        summary.textContent = "目录大纲 (" + parsed.toc.length + ")";
        details.appendChild(summary);

        var list = document.createElement("ul");
        list.className = "md-toc__list";
        parsed.toc.forEach(function (item) {
          var li = document.createElement("li");
          li.className = "md-toc__item md-toc__item--h" + item.level;
          var link = document.createElement("a");
          link.href = "#" + item.id;
          link.textContent = item.text;
          li.appendChild(link);
          list.appendChild(li);
        });
        details.appendChild(list);
        tocEl.appendChild(details);
        tocEl.hidden = false;
      }
    }

    if (toggleBtn && rawEl) {
      toggleBtn.dataset.hasToc = hasToc ? "1" : "0";
      toggleBtn.setAttribute("aria-pressed", "false");
      toggleBtn.textContent = "查看原文";
      if (toggleBtn.dataset.bound !== "1") {
        toggleBtn.dataset.bound = "1";
        toggleBtn.addEventListener("click", function () {
          var showRaw = rawEl.hidden;
          rawEl.hidden = !showRaw;
          contentEl.hidden = showRaw;
          if (tocEl && toggleBtn.dataset.hasToc === "1") {
            tocEl.hidden = showRaw;
          }
          toggleBtn.setAttribute("aria-pressed", showRaw ? "true" : "false");
          toggleBtn.textContent = showRaw ? "返回阅读" : "查看原文";
        });
      }
    }

    document.dispatchEvent(new CustomEvent("stellarquest:content-updated"));
    renderMath(parsed.mathBlocks);
    renderMermaid(parsed.mermaidBlocks);
    return parsed;
  }

  function init() {
    var sourceEl = document.getElementById("sq-md-source");
    if (!sourceEl) return;
    var source = sourceEl.textContent.replace(/<\\\/script/gi, "</script");
    renderSource(source);
  }

  window.StellarQuestMdViewer = {
    render: renderSource,
    parse: parseMarkdown
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
