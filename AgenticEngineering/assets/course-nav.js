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
    storageKey: "stellarquest:agentic-engineering:course-nav",
    label: "课程列表",
    countSuffix: "课",
    lessons: [
      { file: "0001-intent-and-boundaries.html", title: "Lesson 0001 · 意图、边界与验收契约" },
      { file: "0002-model-and-harness.html", title: "Lesson 0002 · Agent = Model + Harness" },
      { file: "0003-agent-loop-and-context-rot.html", title: "Lesson 0003 · 拆解 Agent Loop 与 Context Rot" },
      { file: "0004-context-engineering-and-handoff.html", title: "Lesson 0004 · Context Engineering：隔离与交接" },
      { file: "0005-memory-and-repo-legibility.html", title: "Lesson 0005 · Memory 分层与 AGENTS.md / Skills" },
      { file: "0006-verification-loop.html", title: "Lesson 0006 · 自动化验证闭环与高杠杆审查" },
      { file: "0007-orchestration-and-personal-harness.html", title: "Lesson 0007 · 编排与多 Agent 取舍：v1 个人 Harness" }
    ]
  };

  const fileName = decodeURIComponent(window.location.pathname).split(/[\\/]/).pop();
  const host = document.querySelector(".wrap, main, article") || document.body;

  if (!host || host.querySelector(".course-nav")) return;

  const currentIndex = course.lessons.findIndex((lesson) => lesson.file === fileName);
  const makeNavigation = () => {
    const details = document.createElement("details");
    details.className = "course-nav";
    try {
      details.open = window.localStorage.getItem(course.storageKey) !== "closed";
    } catch (error) {
      details.open = true;
    }
    details.addEventListener("toggle", () => {
      try {
        window.localStorage.setItem(course.storageKey, details.open ? "open" : "closed");
      } catch (error) {}
    });

    const summary = document.createElement("summary");
    summary.className = "course-nav__summary";
    const label = document.createElement("span");
    label.className = "course-nav__label";
    label.textContent = course.label;
    const count = document.createElement("span");
    count.className = "course-nav__count";
    count.textContent = `${course.lessons.length} ${course.countSuffix}`;
    summary.append(label, count);
    details.append(summary);

    const navigation = document.createElement("nav");
    navigation.setAttribute("aria-label", course.label);
    const list = document.createElement("ol");
    list.className = "course-nav__list";
    course.lessons.forEach((lesson) => {
      const item = document.createElement("li");
      item.className = "course-nav__item";
      const link = document.createElement("a");
      link.className = "course-nav__link";
      link.href = lesson.file;
      link.textContent = lesson.title;
      if (lesson.file === fileName) {
        item.classList.add("is-current");
        link.setAttribute("aria-current", "page");
      }
      item.append(link);
      list.append(item);
    });
    navigation.append(list);
    details.append(navigation);
    return details;
  };

  host.insertBefore(makeNavigation(), host.firstChild);

  const footer = document.createElement("footer");
  footer.className = "course-footer";
  const next = currentIndex >= 0 ? course.lessons[currentIndex + 1] : null;
  if (next) {
    const prompt = document.createElement("p");
    prompt.className = "course-footer__next";
    const link = document.createElement("a");
    link.href = next.file;
    link.textContent = `下一课：${next.title}`;
    prompt.append(link);
    footer.append(prompt);
  }
  footer.append(makeNavigation());
  host.append(footer);
})();
