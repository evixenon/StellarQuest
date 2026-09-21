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
    storageKey: "stellarquest:native-english-reader:course-nav",
    label: "Course list",
    countSuffix: "lessons",
    nextLabel: "Next lesson",
    lessons: [
      { file: "0001-doc-skeleton.html", title: "Lesson 0001 · Doc skeleton" },
      { file: "0002-placement-diagnostic.html", title: "Lesson 0002 · Placement diagnostic" },
      { file: "0003-engineering-prose-moves.html", title: "Lesson 0003 · Engineering prose moves" },
      { file: "0004-paper-abstract-moves.html", title: "Lesson 0004 · Paper abstract moves" },
      { file: "0005-ai-prompt-frame.html", title: "Lesson 0005 · AI prompt frame" },
      { file: "0006-cgcq-artifacts-followups.html", title: "Lesson 0006 · CGCQ artifacts and follow-ups" },
      { file: "0007-english-tech-environment.html", title: "Lesson 0007 · English tech environment" },
      { file: "0008-reading-speculative-decoding.html", title: "Lesson 0008 · Reading: speculative decoding" },
      { file: "0009-reading-mixture-of-experts.html", title: "Lesson 0009 · Reading: mixture of experts" },
      { file: "0010-reading-multiview-labelfree.html", title: "Lesson 0010 · Reading: multiview labelfree" },
      { file: "0011-reading-bloom-filters.html", title: "Lesson 0011 · Reading: Bloom filters" },
      { file: "0012-reading-background-subtraction.html", title: "Lesson 0012 · Reading: background subtraction" },
      { file: "0013-reading-consistent-hashing.html", title: "Lesson 0013 · Reading: consistent hashing" },
      { file: "0014-reading-duration-convexity.html", title: "Lesson 0014 · Reading: duration and convexity" }
    ]
  };

  const fileName = decodeURIComponent(window.location.pathname).split(/[\\/]/).pop();
  const host = document.querySelector(".wrap, article") || document.body;

  if (!host || host.querySelector(".course-nav")) return;

  const currentIndex = course.lessons.findIndex((lesson) => lesson.file === fileName);
  const makeNavigation = () => {
    const details = document.createElement("details"); details.className = "course-nav";
    try { details.open = window.localStorage.getItem(course.storageKey) !== "closed"; } catch (error) { details.open = true; }
    details.addEventListener("toggle", () => { try { window.localStorage.setItem(course.storageKey, details.open ? "open" : "closed"); } catch (error) {} });
    const summary = document.createElement("summary"); summary.className = "course-nav__summary";
    const label = document.createElement("span"); label.className = "course-nav__label"; label.textContent = course.label;
    const count = document.createElement("span"); count.className = "course-nav__count"; count.textContent = `${course.lessons.length} ${course.countSuffix}`;
    summary.append(label, count); details.append(summary);
    const navigation = document.createElement("nav"); navigation.setAttribute("aria-label", course.label);
    const list = document.createElement("ol"); list.className = "course-nav__list";
    course.lessons.forEach((lesson) => { const item = document.createElement("li"); item.className = "course-nav__item"; const link = document.createElement("a"); link.className = "course-nav__link"; link.href = lesson.file; link.textContent = lesson.title; if (lesson.file === fileName) { item.classList.add("is-current"); link.setAttribute("aria-current", "page"); } item.append(link); list.append(item); });
    navigation.append(list); details.append(navigation); return details;
  };
  host.insertBefore(makeNavigation(), host.firstChild);
  const footer = document.createElement("footer"); footer.className = "course-footer";
  const next = currentIndex >= 0 ? course.lessons[currentIndex + 1] : null;
  if (next) { const prompt = document.createElement("p"); prompt.className = "course-footer__next"; const link = document.createElement("a"); link.href = next.file; link.textContent = `${course.nextLabel}: ${next.title}`; prompt.append(link); footer.append(prompt); }
  footer.append(makeNavigation()); host.append(footer);
})();
