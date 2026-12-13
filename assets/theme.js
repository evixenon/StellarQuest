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

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch (error) {
      // Local previews can lack access to the Clipboard API.
    }

    var focused = document.activeElement;
    var field = document.createElement("textarea");
    field.value = text;
    field.readOnly = true;
    field.style.cssText = "position:fixed;top:0;left:0;opacity:0;pointer-events:none";
    document.body.appendChild(field);
    try {
      field.select();
      if (!document.execCommand("copy")) throw new Error("Copy failed");
    } finally {
      field.remove();
      if (focused) focused.focus({ preventScroll: true });
    }
  }

  function mountCopyButtons() {
    document.querySelectorAll("pre, blockquote").forEach(function (block) {
      if (block.parentElement.classList.contains("copyable-block")) return;

      var wrapper = document.createElement("div");
      wrapper.className = "copyable-block";
      var button = document.createElement("button");
      button.type = "button";
      button.className = "copy-block-button";
      button.innerHTML =
        '<svg class="icon-copy" viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>' +
        '<svg class="icon-copy-ok" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>' +
        '<svg class="icon-copy-error" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>';
      button.setAttribute("aria-label", "复制");
      var resetLabel;
      button.addEventListener("click", async function () {
        var text = block.tagName === "PRE" ? block.textContent : block.innerText.trim();
        try {
          await copyText(text);
          button.dataset.status = "success";
          button.setAttribute("aria-label", "已复制");
        } catch (error) {
          button.dataset.status = "error";
          button.setAttribute("aria-label", "复制失败");
        }
        clearTimeout(resetLabel);
        resetLabel = setTimeout(function () {
          delete button.dataset.status;
          button.setAttribute("aria-label", "复制");
        }, 2000);
      });
      block.before(wrapper);
      wrapper.append(block, button);
    });
  }

  function mount() {
    mountCopyButtons();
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
  document.addEventListener("stellarquest:content-updated", mountCopyButtons);
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
