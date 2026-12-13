(function () {
  "use strict";

  var LAST_READ_KEY = "stellarquest:last-read";

  var PROJECT_META = {
    NativeEnglishReader: {
      name: "Native English Reader",
      accent: { dark: "#7aa2e3", darkSoft: "#1a2940", light: "#2563eb", lightSoft: "#dbeafe" }
    },
    "git-teach": {
      name: "Git",
      accent: { dark: "#d99262", darkSoft: "#3d2110", light: "#c2410c", lightSoft: "#ffedd5" }
    },
    CppMemorySafety: {
      name: "C++ Memory Safety",
      accent: { dark: "#6bb8b2", darkSoft: "#133836", light: "#0f766e", lightSoft: "#ccfbf1" }
    },
    cppthread: {
      name: "C++ Thread",
      accent: { dark: "#6ec4a3", darkSoft: "#11382a", light: "#059669", lightSoft: "#d1fae5" }
    },
    GrokingCppEngineering: {
      name: "Grokking C++ Engineering",
      accent: { dark: "#a996e0", darkSoft: "#281f47", light: "#6d28d9", lightSoft: "#ede9fe" }
    },
    docker: {
      name: "Docker",
      accent: { dark: "#6eb5d9", darkSoft: "#0c354c", light: "#0284c7", lightSoft: "#e0f2fe" }
    },
    "google-cpp-style": {
      name: "Google C++ Style",
      accent: { dark: "#7baaf7", darkSoft: "#1e3a5f", light: "#1a73e8", lightSoft: "#e8f0fe" }
    },
    AgenticEngineering: {
      name: "Agentic Engineering",
      accent: { dark: "#38bdf8", darkSoft: "#132a3a", light: "#0284c7", lightSoft: "#e0f2fe" }
    }
  };

  function findProjectId(segment) {
    if (!segment) return "";
    if (PROJECT_META[segment]) return segment;
    var lower = segment.toLowerCase();
    var keys = Object.keys(PROJECT_META);
    for (var i = 0; i < keys.length; i += 1) {
      if (keys[i].toLowerCase() === lower) return keys[i];
    }
    return "";
  }

  function validateFilePath(rawFile) {
    if (!rawFile) return null;
    var cleaned = rawFile.trim().replace(/^\/+/, "");
    if (!cleaned) return null;
    if (cleaned.indexOf("\0") !== -1 || cleaned.indexOf("\\") !== -1) return null;
    if (cleaned.indexOf("://") !== -1 || cleaned.indexOf("//") === 0) return null;

    var parts = cleaned.split("/").filter(function (part) {
      return part.length > 0 && part !== ".";
    });
    if (!parts.length) return null;
    for (var i = 0; i < parts.length; i += 1) {
      if (parts[i] === "..") return null;
    }
    return parts;
  }

  function injectAccentTheme(projectId) {
    var meta = projectId && PROJECT_META[projectId];
    if (!meta || !meta.accent) return;
    var accent = meta.accent;
    var style = document.createElement("style");
    style.textContent =
      ":root{--accent:" + accent.dark + ";--accent-soft:" + accent.darkSoft + ";}" +
      "html[data-theme='light']{--accent:" + accent.light + ";--accent-soft:" + accent.lightSoft + ";}";
    document.head.appendChild(style);
  }

  function renderBreadcrumbs(container, relParts) {
    if (!container) return;
    container.innerHTML = "";

    var homeLink = document.createElement("a");
    homeLink.href = "./";
    homeLink.textContent = "StellarQuest";
    container.appendChild(homeLink);

    relParts.forEach(function (part, idx) {
      var sep = document.createElement("span");
      sep.className = "md-crumb-sep";
      sep.setAttribute("aria-hidden", "true");
      sep.textContent = "/";
      container.appendChild(sep);

      var span = document.createElement("span");
      span.className = idx === relParts.length - 1 ? "md-crumb-current" : "md-crumb-dir";
      span.textContent = part;
      container.appendChild(span);
    });
  }

  function showError(contentEl, title, message) {
    if (!contentEl) return;
    contentEl.innerHTML = "";
    var h1 = document.createElement("h1");
    h1.textContent = title;
    var p = document.createElement("p");
    p.textContent = message;
    var backP = document.createElement("p");
    var backLink = document.createElement("a");
    backLink.href = "./";
    backLink.textContent = "返回 StellarQuest 首页";
    backP.appendChild(backLink);
    contentEl.appendChild(h1);
    contentEl.appendChild(p);
    contentEl.appendChild(backP);
  }

  function rewriteRelativeUrls(contentEl, encodedFilePath) {
    if (!contentEl) return;
    var siteRootUrl = new URL("./", window.location.href);
    var fileUrl = new URL(encodedFilePath, siteRootUrl);

    contentEl.querySelectorAll("a[href]").forEach(function (link) {
      var rawHref = (link.getAttribute("href") || "").trim();
      if (!rawHref) return;
      if (/^(#|mailto:|tel:|javascript:|data:|https?:\/\/|\/\/)/i.test(rawHref)) return;

      try {
        var resolved = new URL(rawHref, fileUrl);
        if (
          resolved.origin === siteRootUrl.origin &&
          resolved.pathname.indexOf(siteRootUrl.pathname) === 0 &&
          /\.(md|markdown)$/i.test(resolved.pathname)
        ) {
          var targetRelPath = decodeURIComponent(resolved.pathname.slice(siteRootUrl.pathname.length));
          link.setAttribute("href", "viewer.html?file=" + encodeURIComponent(targetRelPath) + resolved.hash);
        } else {
          link.setAttribute("href", resolved.href);
        }
      } catch (error) {}
    });

    contentEl.querySelectorAll("img[src]").forEach(function (img) {
      var rawSrc = (img.getAttribute("src") || "").trim();
      if (!rawSrc) return;
      if (/^(data:|blob:|https?:\/\/|\/\/)/i.test(rawSrc)) return;
      try {
        img.setAttribute("src", new URL(rawSrc, fileUrl).href);
      } catch (error) {}
    });
  }

  function recordLastRead(projectId, relPath, title) {
    if (!projectId || !relPath) return;
    try {
      var raw = localStorage.getItem(LAST_READ_KEY);
      var map = raw ? JSON.parse(raw) : {};
      if (!map || typeof map !== "object") map = {};
      map[projectId] = {
        path: relPath,
        title: (title || relPath.split("/").pop() || "").trim(),
        ts: Date.now()
      };
      localStorage.setItem(LAST_READ_KEY, JSON.stringify(map));
    } catch (error) {}
  }

  function init() {
    var contentEl = document.getElementById("sq-md-content");
    var breadcrumbsEl = document.getElementById("sq-md-breadcrumbs");
    var rawLinkEl = document.getElementById("sq-md-raw-link");
    var toggleBtn = document.getElementById("sq-md-toggle");

    var params = new URLSearchParams(window.location.search);
    var relParts = validateFilePath(params.get("file"));

    if (!relParts) {
      if (toggleBtn) toggleBtn.hidden = true;
      if (rawLinkEl) rawLinkEl.hidden = true;
      showError(contentEl, "未指定有效的 Markdown 文档", "请从首页或课程页面重新打开需要阅读的文档。");
      return;
    }

    var normalizedRelPath = relParts.join("/");
    var encodedFilePath = relParts.map(encodeURIComponent).join("/");
    var fileName = relParts[relParts.length - 1];
    var projectId = findProjectId(relParts[0]);
    var projectName = projectId && PROJECT_META[projectId] ? PROJECT_META[projectId].name : "";

    injectAccentTheme(projectId);
    renderBreadcrumbs(breadcrumbsEl, relParts);
    if (rawLinkEl) {
      rawLinkEl.href = encodedFilePath;
    }

    fetch(encodedFilePath)
      .then(function (resp) {
        if (!resp.ok) {
          throw new Error("HTTP " + resp.status);
        }
        return resp.text();
      })
      .then(function (text) {
        if (!window.StellarQuestMdViewer || typeof window.StellarQuestMdViewer.render !== "function") {
          throw new Error("Markdown renderer unavailable");
        }
        window.StellarQuestMdViewer.render(text);
        rewriteRelativeUrls(contentEl, encodedFilePath);

        var h1 = contentEl ? contentEl.querySelector("h1") : null;
        var docTitle = (h1 && h1.textContent ? h1.textContent.trim() : "") || fileName;
        document.title = projectName ? docTitle + " · " + projectName : docTitle + " · StellarQuest";

        recordLastRead(projectId, normalizedRelPath, document.title);

        if (window.location.hash) {
          var targetId = decodeURIComponent(window.location.hash.slice(1));
          var anchor = document.getElementById(targetId);
          if (anchor) anchor.scrollIntoView();
        }
      })
      .catch(function () {
        if (toggleBtn) toggleBtn.hidden = true;
        showError(contentEl, "无法加载文档", "未能读取 " + normalizedRelPath + "，请确认文件路径存在或稍后重试。");
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
