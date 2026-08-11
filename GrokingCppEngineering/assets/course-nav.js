(() => {
  "use strict";

  const course = {
    storageKey: "stellarquest:groking-cpp-engineering:course-nav",
    label: "课程列表",
    countSuffix: "课",
    lessons: [
      { file: "0001-design-seams-before-code.html", title: "Lesson 0001 · Design seams before code" },
      { file: "0002-when-to-split-and-where-files-go.html", title: "Lesson 0002 · When to split and where files go" },
      { file: "0003-bad-smells-before-refactor.html", title: "Lesson 0003 · Bad smells before refactor" },
      { file: "0004-testing-map-seams-and-doubles.html", title: "Lesson 0004 · Testing map: seams and doubles" }
    ]
  };

  const fileName = decodeURIComponent(window.location.pathname).split(/[\\/]/).pop();
  const host = document.querySelector(".wrap, article") || document.body;

  if (!host || host.querySelector(".course-nav")) {
    return;
  }

  const details = document.createElement("details");
  details.className = "course-nav";
  details.open = true;

  try {
    details.open = window.localStorage.getItem(course.storageKey) !== "closed";
  } catch (error) {
    // localStorage may be unavailable for local files or private browsing.
  }

  details.addEventListener("toggle", () => {
    try {
      window.localStorage.setItem(course.storageKey, details.open ? "open" : "closed");
    } catch (error) {
      // Navigation still works when persistence is unavailable.
    }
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
  host.insertBefore(details, host.firstChild);
})();
