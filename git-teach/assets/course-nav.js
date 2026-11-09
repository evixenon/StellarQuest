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
    storageKey: "stellarquest:git-teach:course-nav",
    label: "课程列表",
    countSuffix: "课",
    lessons: [
      { file: "0001-three-areas.html", title: "Lesson 0001 · Three areas" },
      { file: "0002-restore-vs-unstage.html", title: "Lesson 0002 · Restore vs unstage" },
      { file: "0003-diff-three-areas.html", title: "Lesson 0003 · Diff across three areas" },
      { file: "0004-branch-and-head.html", title: "Lesson 0004 · Branch and HEAD" },
      { file: "0005-merge-ff-vs-three-way.html", title: "Lesson 0005 · Fast-forward vs three-way merge" },
      { file: "0006-rebase-vs-merge.html", title: "Lesson 0006 · Rebase vs merge" },
      { file: "0007-squash-ff-only.html", title: "Lesson 0007 · Squash and fast-forward only" },
      { file: "0008-soft-reset-squash.html", title: "Lesson 0008 · Soft reset and squash" },
      { file: "0009-rev-parse.html", title: "Lesson 0009 · Rev-parse" },
      { file: "0010-review-checkpoint.html", title: "Lesson 0010 · Review checkpoint" },
      { file: "0011-command-scenarios.html", title: "Lesson 0011 · Command scenarios" },
      { file: "0012-restore-checkout-reset.html", title: "Lesson 0012 · Restore, checkout, reset" },
      { file: "0013-branch-commit-granularity.html", title: "Lesson 0013 · Branch and commit granularity" },
      { file: "0014-fix-middle-commit.html", title: "Lesson 0014 · Fix a middle commit" },
      { file: "0015-rebase-onto-upstream.html", title: "Lesson 0015 · Rebase onto upstream" },
      { file: "0016-stash.html", title: "Lesson 0016 · Stash" },
      { file: "0017-reflog-recovery.html", title: "Lesson 0017 · Reflog recovery" },
      { file: "0018-tag.html", title: "Lesson 0018 · Tags and versions" },
      { file: "0019-worktree-agents.html", title: "Lesson 0019 · Worktree and agents" }
    ]
  };

  const lessonsBase = new URL("../lessons/", document.currentScript.src);
  const host = document.querySelector(".wrap, article") || document.body;

  if (!host || host.querySelector(".course-nav")) return;

  const currentIndex = course.lessons.findIndex((lesson) => new URL(lesson.file, lessonsBase).pathname === window.location.pathname);
  const makeNavigation = () => {
    const details = document.createElement("details");
    details.className = "course-nav";
    try { details.open = window.localStorage.getItem(course.storageKey) !== "closed"; } catch (error) { details.open = true; }
    details.addEventListener("toggle", () => { try { window.localStorage.setItem(course.storageKey, details.open ? "open" : "closed"); } catch (error) {} });
    const summary = document.createElement("summary"); summary.className = "course-nav__summary";
    const label = document.createElement("span"); label.className = "course-nav__label"; label.textContent = course.label;
    const count = document.createElement("span"); count.className = "course-nav__count"; count.textContent = `${course.lessons.length} ${course.countSuffix}`;
    summary.append(label, count); details.append(summary);
    const navigation = document.createElement("nav"); navigation.setAttribute("aria-label", course.label);
    const list = document.createElement("ol"); list.className = "course-nav__list";
    course.lessons.forEach((lesson, index) => { const item = document.createElement("li"); item.className = "course-nav__item"; const link = document.createElement("a"); link.className = "course-nav__link"; link.href = new URL(lesson.file, lessonsBase).href; link.textContent = lesson.title; if (index === currentIndex) { item.classList.add("is-current"); link.setAttribute("aria-current", "page"); } item.append(link); list.append(item); });
    navigation.append(list); details.append(navigation); return details;
  };
  host.insertBefore(makeNavigation(), host.firstChild);
  const footer = document.createElement("footer"); footer.className = "course-footer";
  const next = currentIndex >= 0 ? course.lessons[currentIndex + 1] : null;
  if (next) { const prompt = document.createElement("p"); prompt.className = "course-footer__next"; const link = document.createElement("a"); link.href = new URL(next.file, lessonsBase).href; link.textContent = `下一课：${next.title}`; prompt.append(link); footer.append(prompt); }
  footer.append(makeNavigation()); host.append(footer);
})();
