(function () {
  "use strict";

  var LAST_READ_KEY = "stellarquest:last-read";
  var EXPANDED_KEY = "stellarquest:home-expanded";
  var isStaticMode = false;

  var FALLBACK_PROJECTS = [
    { id: "NativeEnglishReader", name: "Native English Reader", firstLesson: "NativeEnglishReader/lessons/0001-doc-skeleton.html", accent: { dark: "#7aa2e3", darkSoft: "#1a2940", light: "#2563eb", lightSoft: "#dbeafe" }, description: "Technical English Through Practice", lessons: [], docs: [], reference: [], records: [], extras: [] },
    { id: "git-teach", name: "Git", firstLesson: "git-teach/lessons/0001-three-areas.html", accent: { dark: "#d99262", darkSoft: "#3d2110", light: "#c2410c", lightSoft: "#ffedd5" }, description: "Git 日常熟练度", lessons: [], docs: [], reference: [], records: [], extras: [] },
    { id: "CppMemorySafety", name: "C++ Memory Safety", firstLesson: "CppMemorySafety/lessons/0001-descriptor-is-not-resource.html", accent: { dark: "#6bb8b2", darkSoft: "#133836", light: "#0f766e", lightSoft: "#ccfbf1" }, description: "审计 C++ 与 C 风格 API 交界处的资源生命周期", lessons: [], docs: [], reference: [], records: [], extras: [] },
    { id: "cppthread", name: "C++ Thread", firstLesson: "cppthread/lessons/0001-thread-object-vs-execution.html", accent: { dark: "#6ec4a3", darkSoft: "#11382a", light: "#059669", lightSoft: "#d1fae5" }, description: "C++ 线程生命周期与安全停机", lessons: [], docs: [], reference: [], records: [], extras: [] },
    { id: "GrokingCppEngineering", name: "Grokking C++ Engineering", firstLesson: "GrokingCppEngineering/lessons/0001-design-seams-before-code.html", accent: { dark: "#a996e0", darkSoft: "#281f47", light: "#6d28d9", lightSoft: "#ede9fe" }, description: "成为能独立推进工作的 C++ 工程师", lessons: [], docs: [], reference: [], records: [], extras: [] },
    { id: "docker", name: "Docker", firstLesson: "docker/lessons/0001-why-docker.html", accent: { dark: "#6eb5d9", darkSoft: "#0c354c", light: "#0284c7", lightSoft: "#e0f2fe" }, description: "生产环境中的 Docker 理解与实战", lessons: [], docs: [], reference: [], records: [], extras: [] },
    { id: "google-cpp-style", name: "Google C++ Style", firstLesson: "google-cpp-style/lessons/0001-self-contained-headers.html", accent: { dark: "#7baaf7", darkSoft: "#1e3a5f", light: "#1a73e8", lightSoft: "#e8f0fe" }, description: "Google C++ 代码风格", lessons: [], docs: [], reference: [], records: [], extras: [] },
    { id: "AgenticEngineering", name: "Agentic Engineering", firstLesson: "AgenticEngineering/lessons/0001-intent-and-boundaries.html", accent: { dark: "#38bdf8", darkSoft: "#132a3a", light: "#0284c7", lightSoft: "#e0f2fe" }, description: "掌握 Agentic Engineering 工作范式并用 Pi 搭建个人 Harness", lessons: [], docs: [], reference: [], records: [], extras: [] },
    { id: "OptimizationIntuition", name: "Optimization Intuition", firstLesson: "OptimizationIntuition/lessons/0001-vectors-dot-product-projection.html", accent: { dark: "#fbbf24", darkSoft: "#2e2410", light: "#b45309", lightSoft: "#fef3c7" }, description: "从零重建算法优化的数学与几何直觉", lessons: [], docs: [], reference: [], records: [], extras: [] }
  ];

  function loadJsonStorage(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function saveJsonStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {}
  }

  function encodeHref(relPath) {
    return relPath.split("/").map(encodeURIComponent).join("/");
  }

  function buildItemHref(relPath) {
    if (isStaticMode && /\.(md|markdown)$/i.test(relPath)) {
      return "viewer.html?file=" + encodeURIComponent(relPath);
    }
    return encodeHref(relPath);
  }

  function applyCardThemeColors(card, accent) {
    var isLight = document.documentElement.getAttribute("data-theme") === "light";
    var color = isLight ? accent.light : accent.dark;
    var soft = isLight ? accent.lightSoft : accent.darkSoft;
    card.style.setProperty("--card-accent", color);
    card.style.setProperty("--card-accent-soft", soft);
  }

  function createEl(tag, className, text) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function renderChipSection(title, items, isDir) {
    if (!items || !items.length) return null;
    var section = createEl("div", "drawer-section");
    section.appendChild(createEl("h3", "drawer-section__label", title));
    var chips = createEl("div", "drawer-chips");
    items.forEach(function (item) {
      var link = createEl("a", isDir ? "drawer-chip drawer-chip--dir" : "drawer-chip");
      link.href = isDir ? encodeHref(item.path) : buildItemHref(item.path);
      link.textContent = isDir ? item.name + "/ (" + item.count + ")" : item.name;
      if (item.title && item.title !== item.name) {
        link.title = item.title;
      }
      chips.appendChild(link);
    });
    section.appendChild(chips);
    return section;
  }

  function renderListSection(title, items, lastReadPath) {
    if (!items || !items.length) return null;
    var section = createEl("div", "drawer-section");
    section.appendChild(createEl("h3", "drawer-section__label", title + " (" + items.length + ")"));
    var list = createEl("ul", "drawer-list");
    items.forEach(function (item) {
      var li = createEl("li");
      var link = createEl("a");
      link.href = buildItemHref(item.path);
      var labelSpan = createEl("span", "", item.title || item.name);
      link.appendChild(labelSpan);
      if (lastReadPath && item.path === lastReadPath) {
        link.classList.add("is-last-read");
        link.appendChild(createEl("span", "drawer-list__badge", "上次阅读"));
      }
      li.appendChild(link);
      list.appendChild(li);
    });
    section.appendChild(list);
    return section;
  }

  function buildCard(project, lastReadMap, expandedMap, onToggle) {
    var lastRead = lastReadMap[project.id];
    var targetPath = (lastRead && lastRead.path) || project.firstLesson || (project.id + "/");
    var targetHref = buildItemHref(targetPath);
    var resumeLabel = lastRead && lastRead.path
      ? "继续阅读：" + (lastRead.title || lastRead.path.split("/").pop())
      : (project.firstLesson ? "从第 1 课开始" : "进入课程目录");

    var card = createEl("article", "course-card");
    card.dataset.projectId = project.id;
    card._accent = project.accent;
    applyCardThemeColors(card, project.accent);

    var isExpanded = Boolean(expandedMap[project.id]);
    card.dataset.expanded = isExpanded ? "true" : "false";

    var surface = createEl("div", "course-card__surface");

    var mainArea = createEl("div", "course-card__main");
    var infoBlock = createEl("div", "course-card__info");
    infoBlock.appendChild(createEl("h2", "course-card__title", project.name));
    if (project.description) {
      infoBlock.appendChild(createEl("p", "course-card__desc", project.description));
    }
    mainArea.appendChild(infoBlock);

    var lessonCount = project.lessons ? project.lessons.length : 0;
    if (lessonCount > 0) {
      mainArea.appendChild(createEl("span", "course-card__count", lessonCount + " 课"));
    }
    surface.appendChild(mainArea);

    var bar = createEl("div", "course-card__bar");
    var resumeLink = createEl("a", "course-card__resume");
    resumeLink.href = targetHref;
    resumeLink.title = resumeLabel;
    resumeLink.appendChild(createEl("span", "course-card__dot"));
    resumeLink.appendChild(createEl("span", "course-card__resume-text", resumeLabel));
    bar.appendChild(resumeLink);
    surface.appendChild(bar);
    card.appendChild(surface);

    var drawer = createEl("div", "course-card__drawer");
    drawer.hidden = !isExpanded;

    var leftCol = createEl("div", "drawer-col drawer-col--lessons");
    var lessonsSec = renderListSection("全部课时", project.lessons, lastRead && lastRead.path);
    if (lessonsSec) leftCol.appendChild(lessonsSec);

    var rightCol = createEl("div", "drawer-col drawer-col--resources");
    var docsSec = renderChipSection("核心文档", project.docs, false);
    if (docsSec) rightCol.appendChild(docsSec);

    var refSec = renderListSection("速查与参考", project.reference, lastRead && lastRead.path);
    if (refSec) rightCol.appendChild(refSec);

    var recSec = renderListSection("学习记录", project.records, lastRead && lastRead.path);
    if (recSec) rightCol.appendChild(recSec);

    if (!isStaticMode) {
      var dirItems = (project.extras || []).slice();
      dirItems.unshift({ name: project.id + " 根目录", path: project.id + "/", count: "ALL" });
      var dirSec = renderChipSection("目录浏览", dirItems, true);
      if (dirSec) rightCol.appendChild(dirSec);
    }

    if (lessonsSec) {
      drawer.appendChild(leftCol);
      drawer.appendChild(rightCol);
    } else {
      drawer.classList.add("course-card__drawer--single");
      drawer.appendChild(rightCol);
    }

    card.appendChild(drawer);

    card.addEventListener("click", function (event) {
      if (event.target.closest("a, .course-card__drawer")) return;
      var next = drawer.hidden;
      setCardExpanded(card, next);
      onToggle(project.id, next);
    });

    return card;
  }

  function setCardExpanded(card, expanded) {
    var drawer = card.querySelector(".course-card__drawer");
    card.dataset.expanded = expanded ? "true" : "false";
    if (drawer) drawer.hidden = !expanded;
  }

  function projectMatchesQuery(project, query) {
    if (!query) return { match: true, nested: false };
    var q = query.toLowerCase();
    var topHit =
      project.name.toLowerCase().indexOf(q) !== -1 ||
      project.id.toLowerCase().indexOf(q) !== -1 ||
      (project.description || "").toLowerCase().indexOf(q) !== -1;

    var collections = [project.lessons, project.docs, project.reference, project.records];
    var nestedHit = collections.some(function (list) {
      return (list || []).some(function (item) {
        return (
          (item.title || "").toLowerCase().indexOf(q) !== -1 ||
          (item.name || "").toLowerCase().indexOf(q) !== -1
        );
      });
    });

    return { match: topHit || nestedHit, nested: nestedHit };
  }

  function sortProjectsByName(list) {
    return (list || []).slice().sort(function (a, b) {
      return (a.name || a.id || "").localeCompare(b.name || b.id || "", "en", { sensitivity: "base" });
    });
  }

  function init() {
    var gridEl = document.getElementById("course-grid");
    var statsEl = document.getElementById("home-stats");
    var searchEl = document.getElementById("sq-search");
    var expandAllBtn = document.getElementById("sq-expand-all");
    var emptyEl = document.getElementById("sq-empty");

    if (!gridEl) return;

    var lastReadMap = loadJsonStorage(LAST_READ_KEY, {});
    var expandedMap = loadJsonStorage(EXPANDED_KEY, {});
    var projectsData = sortProjectsByName(FALLBACK_PROJECTS);

    function updateStats(projects) {
      if (!statsEl) return;
      var totalLessons = projects.reduce(function (sum, p) {
        return sum + (p.lessons ? p.lessons.length : 0);
      }, 0);
      var totalDocs = projects.reduce(function (sum, p) {
        return sum + (p.docs ? p.docs.length : 0) + (p.records ? p.records.length : 0) + (p.reference ? p.reference.length : 0);
      }, 0);
      statsEl.innerHTML =
        '<span class="home-stat-pill"><strong>' + projects.length + '</strong> 门课程</span>' +
        '<span class="home-stat-pill"><strong>' + totalLessons + '</strong> 节课时</span>' +
        '<span class="home-stat-pill"><strong>' + totalDocs + '</strong> 份文档与记录</span>';
    }

    function updateExpandAllLabel() {
      if (!expandAllBtn) return;
      var cards = Array.prototype.slice.call(gridEl.querySelectorAll(".course-card"));
      var allExpanded = cards.length > 0 && cards.every(function (c) { return c.dataset.expanded === "true"; });
      expandAllBtn.textContent = allExpanded ? "全部收起" : "全部展开";
    }

    function renderGrid(projects) {
      gridEl.innerHTML = "";
      projects.forEach(function (project) {
        var card = buildCard(project, lastReadMap, expandedMap, function (id, isOpen) {
          expandedMap[id] = isOpen;
          saveJsonStorage(EXPANDED_KEY, expandedMap);
          updateExpandAllLabel();
        });
        gridEl.appendChild(card);
      });
      updateStats(projects);
      updateExpandAllLabel();
    }

    function applyFilter() {
      var query = searchEl ? searchEl.value.trim() : "";
      var visibleCount = 0;
      var cards = gridEl.querySelectorAll(".course-card");
      cards.forEach(function (card, index) {
        var project = projectsData[index];
        var res = projectMatchesQuery(project, query);
        card.hidden = !res.match;
        if (res.match) visibleCount += 1;
        if (query) {
          setCardExpanded(card, res.nested);
        } else {
          setCardExpanded(card, Boolean(expandedMap[project.id]));
        }
      });
      if (emptyEl) emptyEl.hidden = visibleCount > 0;
      updateExpandAllLabel();
    }

    if (expandAllBtn) {
      expandAllBtn.addEventListener("click", function () {
        var cards = Array.prototype.slice.call(gridEl.querySelectorAll(".course-card:not([hidden])"));
        var anyCollapsed = cards.some(function (c) { return c.dataset.expanded !== "true"; });
        cards.forEach(function (card) {
          setCardExpanded(card, anyCollapsed);
          expandedMap[card.dataset.projectId] = anyCollapsed;
        });
        saveJsonStorage(EXPANDED_KEY, expandedMap);
        updateExpandAllLabel();
      });
    }

    if (searchEl) {
      searchEl.addEventListener("input", applyFilter);
      document.addEventListener("keydown", function (event) {
        var active = document.activeElement;
        var inInput = active && (active.tagName === "INPUT" || active.tagName === "TEXTAREA");
        if (event.key === "/" && !inInput && !event.metaKey && !event.ctrlKey) {
          event.preventDefault();
          searchEl.focus();
        } else if (event.key === "Escape" && active === searchEl) {
          searchEl.value = "";
          applyFilter();
          searchEl.blur();
        }
      });
    }

    var observer = new MutationObserver(function (mutations) {
      for (var i = 0; i < mutations.length; i += 1) {
        if (mutations[i].attributeName === "data-theme") {
          gridEl.querySelectorAll(".course-card").forEach(function (card) {
            if (card._accent) applyCardThemeColors(card, card._accent);
          });
          break;
        }
      }
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    var isLocalHost = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(window.location.hostname);
    if (!isLocalHost) {
      isStaticMode = true;
    }

    renderGrid(projectsData);

    function applyCatalogData(data) {
      if (data && Array.isArray(data.projects) && data.projects.length) {
        projectsData = sortProjectsByName(data.projects);
        renderGrid(projectsData);
        if (searchEl && searchEl.value.trim()) applyFilter();
      }
    }

    function loadStaticCatalog() {
      isStaticMode = true;
      return fetch("assets/catalog.json")
        .then(function (resp) {
          if (!resp.ok) throw new Error("catalog error");
          return resp.json();
        })
        .then(applyCatalogData)
        .catch(function () {});
    }

    if (isLocalHost) {
      fetch("/_sq/catalog.json")
        .then(function (resp) {
          if (!resp.ok) throw new Error("catalog error");
          return resp.json();
        })
        .then(applyCatalogData)
        .catch(loadStaticCatalog);
    } else {
      loadStaticCatalog();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
