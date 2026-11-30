(function () {
  "use strict";

  var source = document.currentScript;
  if (!source || document.getElementById("stellarquest-project-nav")) return;

  var root = new URL("../", source.src);
  var projects = [
    ["NativeEnglishReader", "Native English Reader", "lessons/0001-doc-skeleton.html"],
    ["git-teach", "Git", "lessons/0001-three-areas.html"],
    ["CppMemorySafety", "C++ Memory Safety", "lessons/0001-descriptor-is-not-resource.html"],
    ["cppthread", "C++ Thread", "lessons/0001-thread-object-vs-execution.html"],
    ["GrokingCppEngineering", "Grokking C++ Engineering", "lessons/0001-design-seams-before-code.html"],
    ["docker", "Docker", "lessons/0001-why-docker.html"],
    ["google-cpp-style", "Google C++ Style", "lessons/0001-self-contained-headers.html"],
    ["AgenticEngineering", "Agentic Engineering", "lessons/0001-intent-and-boundaries.html"]
  ];
  var path = decodeURIComponent(window.location.pathname).toLowerCase();
  var storageKey = "stellarquest-project-nav";
  var nav = document.createElement("details");
  nav.id = "stellarquest-project-nav";
  nav.className = "project-nav";

  try {
    var saved = localStorage.getItem(storageKey);
    nav.open = saved === "open" || (saved === null && !window.matchMedia("(max-width: 640px)").matches);
  } catch (error) {
    nav.open = !window.matchMedia("(max-width: 640px)").matches;
  }

  var summary = document.createElement("summary");
  summary.className = "project-nav__toggle";
  summary.setAttribute("aria-label", "展开或折叠课程项目");
  summary.innerHTML = '<span class="project-nav__title">课程项目</span>';
  nav.appendChild(summary);

  var list = document.createElement("ul");
  list.className = "project-nav__list";
  projects.forEach(function (project) {
    var item = document.createElement("li");
    var link = document.createElement("a");
    link.className = "project-nav__link";
    link.href = new URL(project[0] + "/" + project[2], root).href;
    link.textContent = project[1];
    if (path.split("/").indexOf(project[0].toLowerCase()) !== -1) {
      link.setAttribute("aria-current", "page");
    }
    item.appendChild(link);
    list.appendChild(item);
  });
  nav.appendChild(list);

  nav.addEventListener("toggle", function () {
    try { localStorage.setItem(storageKey, nav.open ? "open" : "closed"); } catch (error) {}
  });
  function mount() {
    document.body.appendChild(nav);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  } else {
    mount();
  }
})();
