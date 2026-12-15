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
    ["AgenticEngineering", "Agentic Engineering", "lessons/0001-intent-and-boundaries.html"],
    ["OptimizationIntuition", "Optimization Intuition", "lessons/0001-vectors-dot-product-projection.html"]
  ];
  var isViewerPage = /\/viewer\.html$/i.test(window.location.pathname);
  var viewerFile = isViewerPage ? (new URLSearchParams(window.location.search).get("file") || "") : "";
  var path = decodeURIComponent(isViewerPage ? viewerFile : window.location.pathname).toLowerCase();
  var pathSegments = path.split("/").filter(Boolean);
  var isLocalHost = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(window.location.hostname);
  var storageKey = "stellarquest-project-nav";
  var lastReadKey = "stellarquest:last-read";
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

  var homeItem = document.createElement("li");
  homeItem.className = "project-nav__home-item";
  var homeLink = document.createElement("a");
  homeLink.className = "project-nav__link project-nav__link--home";
  homeLink.href = root.href;
  homeLink.textContent = "首页 · StellarQuest";
  homeItem.appendChild(homeLink);
  list.appendChild(homeItem);

  var activeProjectId = null;
  projects.forEach(function (project) {
    var item = document.createElement("li");
    var link = document.createElement("a");
    link.className = "project-nav__link";
    link.href = new URL(project[0] + "/" + project[2], root).href;
    link.textContent = project[1];
    if (pathSegments.indexOf(project[0].toLowerCase()) !== -1) {
      link.setAttribute("aria-current", "page");
      activeProjectId = project[0];
    }
    item.appendChild(link);
    list.appendChild(item);
  });
  nav.appendChild(list);

  function recordLastRead() {
    if (!activeProjectId || isViewerPage) return;
    var rawPath = window.location.pathname;
    if (rawPath.endsWith("/")) return;
    var rootPath = root.pathname;
    var relPath = rawPath.indexOf(rootPath) === 0 ? rawPath.slice(rootPath.length) : rawPath.replace(/^\/+/, "");
    if (!relPath) return;

    try {
      var raw = localStorage.getItem(lastReadKey);
      var map = raw ? JSON.parse(raw) : {};
      if (!map || typeof map !== "object") map = {};
      var fallbackName = decodeURIComponent(relPath.split("/").pop() || "");
      map[activeProjectId] = {
        path: relPath,
        title: (document.title || fallbackName).trim(),
        ts: Date.now()
      };
      localStorage.setItem(lastReadKey, JSON.stringify(map));
    } catch (error) {}
  }

  function mountHomeButton() {
    if (document.body.classList.contains("sq-home")) return;
    if (window.location.pathname === root.pathname) return;
    if (document.getElementById("stellarquest-home-btn")) return;

    var homeBtn = document.createElement("a");
    homeBtn.id = "stellarquest-home-btn";
    homeBtn.className = "sq-home-btn";
    homeBtn.href = root.href;
    homeBtn.setAttribute("aria-label", "返回首页");
    homeBtn.setAttribute("title", "返回 StellarQuest 首页");
    homeBtn.innerHTML =
      '<svg class="sq-home-btn__icon" viewBox="0 0 24 24" aria-hidden="true">' +
      '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h5.5v-6h3v6H19V9.5"/>' +
      "</svg>" +
      '<span class="sq-home-btn__label">首页</span>';
    document.body.appendChild(homeBtn);
  }

  function setupStaticMarkdownLinks() {
    if (isLocalHost) return;
    document.addEventListener("click", function (event) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      var link = event.target && event.target.closest ? event.target.closest("a[href]") : null;
      if (!link || link.hasAttribute("download") || link.target === "_blank") return;

      var rawHref = (link.getAttribute("href") || "").trim();
      if (!rawHref || rawHref.charAt(0) === "#") return;

      try {
        var resolved = new URL(link.href, window.location.href);
        if (resolved.origin !== root.origin || resolved.pathname.indexOf(root.pathname) !== 0) return;
        if (!/\.(md|markdown)$/i.test(resolved.pathname)) return;
        if (/(?:^|[?&])raw=1(?:&|$)/.test(resolved.search)) return;

        var relPath = decodeURIComponent(resolved.pathname.slice(root.pathname.length));
        if (!relPath) return;

        event.preventDefault();
        var viewerUrl = new URL("viewer.html?file=" + encodeURIComponent(relPath) + resolved.hash, root);
        window.location.href = viewerUrl.href;
      } catch (error) {}
    });
  }

  nav.addEventListener("toggle", function () {
    try { localStorage.setItem(storageKey, nav.open ? "open" : "closed"); } catch (error) {}
  });
  function mount() {
    document.body.appendChild(nav);
    mountHomeButton();
    recordLastRead();
    setupStaticMarkdownLinks();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  } else {
    mount();
  }
})();
