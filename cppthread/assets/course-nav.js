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
    storageKey: "stellarquest:cppthread:course-nav",
    label: "C++ 线程课程",
    countSuffix: "课",
    lessons: [
      { file: "0001-thread-object-vs-execution.html", title: "第 1 课 · 线程对象与执行流" },
      { file: "0002-join-vs-detach.html", title: "第 2 课 · join 与 detach" },
      { file: "0003-stop-request-is-cooperation.html", title: "第 3 课 · 停止请求是协作，不是强杀" },
      { file: "0004-mutex-protects-shared-state.html", title: "第 4 课 · mutex 保护共享状态" },
      { file: "0005-condition-variable-wakeup.html", title: "第 5 课 · condition_variable 等待与唤醒" },
      { file: "0006-complete-std-thread-stop-protocol.html", title: "第 6 课 · 完整的 std::thread 停机协议" },
      { file: "0007-jthread-automatic-cleanup-needs-cooperation.html", title: "第 7 课 · jthread 自动收尾仍需协作" },
      { file: "0008-stop-aware-condition-wait.html", title: "第 8 课 · 支持停止唤醒的 wait" },
      { file: "0009-jthread-destructor-vs-explicit-join.html", title: "第 9 课 · jthread 析构与显式 join 的边界" },
      { file: "0010-stop-aware-wait-boundaries.html", title: "第 10 课 · stop-aware wait 的能力边界" },
      { file: "0011-reconstruct-thread-stop-protocol.html", title: "第 11 课 · 实战审计：修复陌生线程停机协议" }
    ]
  };
  const fileName = decodeURIComponent(window.location.pathname).split(/[\\/]/).pop();
  const host = document.querySelector(".wrap, article, main") || document.body;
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
