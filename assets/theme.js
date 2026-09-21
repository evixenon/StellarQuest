(function () {
  "use strict";

  var source = document.currentScript;
  if (source) {
    var shared = new URL("./", source.src);
    if (!document.querySelector("link[data-stellarquest-project-nav]")) {
      var navStyle = document.createElement("link");
      navStyle.rel = "stylesheet";
      navStyle.href = new URL("project-nav.css", shared).href;
      navStyle.setAttribute("data-stellarquest-project-nav", "");
      document.head.appendChild(navStyle);
    }
    if (!document.getElementById("stellarquest-project-nav-script")) {
      var navScript = document.createElement("script");
      navScript.id = "stellarquest-project-nav-script";
      navScript.src = new URL("project-nav.js", shared).href;
      navScript.defer = true;
      document.head.appendChild(navScript);
    }
  }

  var STORAGE_KEY = "stellarquest-theme";
  var LEGACY_KEYS = ["ner-theme", "git-teach-theme", "lesson-theme"];

  function savedTheme() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "light" || saved === "dark") return saved;
      for (var i = 0; i < LEGACY_KEYS.length; i += 1) {
        saved = localStorage.getItem(LEGACY_KEYS[i]);
        if (saved === "light" || saved === "dark") return saved;
      }
    } catch (error) {}
    return "dark";
  }

  function currentTheme() {
    var theme = document.documentElement.getAttribute("data-theme");
    return theme === "light" || theme === "dark" ? theme : savedTheme();
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem(STORAGE_KEY, theme); } catch (error) {}
    var button = document.getElementById("theme-toggle");
    if (button) {
      var light = theme === "dark";
      button.setAttribute("aria-label", light ? "切换到浅色模式" : "切换到深色模式");
      button.setAttribute("title", light ? "浅色模式" : "深色模式");
    }
  }

  function mount() {
    if (document.getElementById("theme-toggle")) return;
    var button = document.createElement("button");
    button.type = "button";
    button.id = "theme-toggle";
    button.className = "theme-toggle";
    button.innerHTML =
      '<svg class="icon-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 14.5A8.5 8.5 0 0 1 9.5 3 7 7 0 1 0 21 14.5z"/></svg>' +
      '<svg class="icon-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>';
    button.addEventListener("click", function () {
      applyTheme(currentTheme() === "dark" ? "light" : "dark");
    });
    document.body.appendChild(button);
    applyTheme(currentTheme());
  }

  applyTheme(savedTheme());
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
