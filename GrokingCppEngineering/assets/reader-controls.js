/**
 * Floating reader controls: light/dark theme + font size.
 * Persists preferences in localStorage.
 */
(function () {
  const THEME_KEY = "lesson-theme";
  const FONT_KEY = "lesson-font";
  const FONT_STEPS = ["sm", "md", "lg", "xl"];
  const FONT_LABELS = { sm: "A−", md: "A", lg: "A+", xl: "A++" };

  function systemTheme() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function getTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === "light" || saved === "dark" ? saved : systemTheme();
  }

  function getFont() {
    const saved = localStorage.getItem(FONT_KEY);
    return FONT_STEPS.includes(saved) ? saved : "md";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    const btn = document.getElementById("reader-theme-toggle");
    if (btn) {
      const next = theme === "dark" ? "浅色" : "深色";
      btn.textContent = next + "模式";
      btn.setAttribute("aria-label", "切换为" + next + "模式");
      btn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    }
  }

  function applyFont(step) {
    document.documentElement.setAttribute("data-font", step);
    localStorage.setItem(FONT_KEY, step);
    document.querySelectorAll("[data-font-step]").forEach((btn) => {
      btn.setAttribute(
        "aria-pressed",
        btn.getAttribute("data-font-step") === step ? "true" : "false"
      );
    });
  }

  function mount() {
    if (document.querySelector(".reader-controls")) return;

    const root = document.createElement("div");
    root.className = "reader-controls";
    root.setAttribute("role", "region");
    root.setAttribute("aria-label", "阅读设置");

    const fontGroup = document.createElement("div");
    fontGroup.className = "reader-controls__group reader-controls__group--font";
    fontGroup.setAttribute("role", "group");
    fontGroup.setAttribute("aria-label", "字体大小");

    FONT_STEPS.forEach((step) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("data-font-step", step);
      btn.setAttribute("aria-label", "字体 " + step);
      btn.textContent = FONT_LABELS[step];
      btn.addEventListener("click", () => applyFont(step));
      fontGroup.appendChild(btn);
    });

    const themeBtn = document.createElement("button");
    themeBtn.type = "button";
    themeBtn.id = "reader-theme-toggle";
    themeBtn.className = "reader-controls__theme";
    themeBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      applyTheme(current === "dark" ? "light" : "dark");
    });

    root.appendChild(fontGroup);
    root.appendChild(themeBtn);
    document.body.appendChild(root);

    applyTheme(getTheme());
    applyFont(getFont());
  }

  // Apply stored prefs ASAP to reduce flash (script may load deferred).
  document.documentElement.setAttribute("data-theme", getTheme());
  document.documentElement.setAttribute("data-font", getFont());

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
