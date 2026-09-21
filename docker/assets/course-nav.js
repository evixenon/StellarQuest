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
  const course = { storageKey: "stellarquest:docker:course-nav", label: "课程列表", lessons: [{ file: "0001-find-your-container.html", title: "第 1 课 · 找到你的容器" }, { file: "0002-read-container-evidence.html", title: "第 2 课 · 读懂容器线索" }, { file: "0003-exec-with-confidence.html", title: "第 3 课 · 执行命令" }, { file: "0004-control-container-lifecycle.html", title: "第 4 课 · 认识容器生命周期" }, { file: "0005-why-containers.html", title: "第 5 课 · 为什么使用容器" }] };
  const host = document.querySelector(".wrap, article") || document.body;
  const current = decodeURIComponent(location.pathname).split(/[\\/]/).pop();
  const currentIndex = course.lessons.findIndex((lesson) => lesson.file === current);
  if (!host || host.querySelector(".course-nav")) return;
  const makeNavigation = () => {
    const details = document.createElement("details"); details.className = "course-nav";
    try { details.open = localStorage.getItem(course.storageKey) !== "closed"; } catch (_) { details.open = true; }
    details.addEventListener("toggle", () => { try { localStorage.setItem(course.storageKey, details.open ? "open" : "closed"); } catch (_) {} });
    const summary = document.createElement("summary"); summary.textContent = course.label;
    const count = document.createElement("span"); count.className = "course-nav__count"; count.textContent = `${course.lessons.length} 课`; summary.append(count); details.append(summary);
    const nav = document.createElement("nav"); nav.setAttribute("aria-label", course.label); const list = document.createElement("ol");
    course.lessons.forEach((lesson) => { const item = document.createElement("li"); const link = document.createElement("a"); link.href = lesson.file; link.textContent = lesson.title; if (lesson.file === current) link.setAttribute("aria-current", "page"); item.append(link); list.append(item); });
    nav.append(list); details.append(nav); return details;
  };
  host.insertBefore(makeNavigation(), host.firstChild);
  const footer = document.createElement("footer"); footer.className = "course-footer";
  const next = currentIndex >= 0 ? course.lessons[currentIndex + 1] : null;
  if (next) { const prompt = document.createElement("p"); prompt.className = "course-footer__next"; const link = document.createElement("a"); link.href = next.file; link.textContent = `下一课：${next.title}`; prompt.append(link); footer.append(prompt); }
  footer.append(makeNavigation()); host.append(footer);
})();
