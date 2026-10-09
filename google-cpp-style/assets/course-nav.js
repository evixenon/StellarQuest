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
    storageKey: "stellarquest:google-cpp-style:course-nav",
    label: "Google C++ Style 课程",
    lessons: [
      { file: "0001-self-contained-headers.html", title: "第 1 课 · 自包含头文件" },
      { file: "0002-include-guards.html", title: "第 2 课 · Include Guard" },
      { file: "0003-include-what-you-use.html", title: "第 3 课 · Include What You Use" },
      { file: "0004-include-order.html", title: "第 4 课 · Include 顺序" },
      { file: "0005-no-using-directives.html", title: "第 5 课 · 禁用 using-directive" },
      { file: "0006-file-names.html", title: "第 6 课 · 文件命名" },
      { file: "0007-type-names.html", title: "第 7 课 · 类型命名" },
      { file: "0008-variable-names.html", title: "第 8 课 · 变量命名" },
      { file: "0009-constant-names.html", title: "第 9 课 · 常量命名" },
      { file: "0010-function-names.html", title: "第 10 课 · 函数命名" },
      { file: "0011-namespace-names.html", title: "第 11 课 · 命名空间命名" },
      { file: "0012-comment-the-why.html", title: "第 12 课 · 注释解释 why" },
      { file: "0013-todo-comments.html", title: "第 13 课 · TODO 注释" },
      { file: "0014-line-length.html", title: "第 14 课 · 80 列上限" },
      { file: "0015-two-space-indent.html", title: "第 15 课 · 两空格缩进" },
      { file: "0016-function-format.html", title: "第 16 课 · 函数格式" },
      { file: "0017-branch-braces.html", title: "第 17 课 · if…else 使用花括号" },
      { file: "0018-preprocessor-column-zero.html", title: "第 18 课 · 预处理从列首开始" },
      { file: "0019-class-section-order.html", title: "第 19 课 · 类分区顺序" },
      { file: "0020-namespace-indentation.html", title: "第 20 课 · 命名空间不缩进" },
      { file: "0021-structs-vs-classes.html", title: "第 21 课 · struct 与 class" },
      { file: "0022-private-data-members.html", title: "第 22 课 · 数据成员私有化" },
      { file: "0023-explicit-constructors.html", title: "第 23 课 · explicit 构造函数" },
      { file: "0024-override-specifier.html", title: "第 24 课 · 明确标注 override" },
      { file: "0025-no-virtual-default-arguments.html", title: "第 25 课 · 虚函数不用默认实参" },
      { file: "0026-nullptr.html", title: "第 26 课 · 空指针用 nullptr" },
      { file: "0027-sizeof-variable.html", title: "第 27 课 · sizeof 优先变量" },
      { file: "0028-named-casts.html", title: "第 28 课 · 使用具名转换" },
      { file: "0029-readable-auto.html", title: "第 29 课 · auto 不隐藏类型" },
      { file: "0030-const-correctness.html", title: "第 30 课 · 用 const 表达只读" }
    ]
  };
  const host = document.querySelector(".wrap, article") || document.body;
  const current = decodeURIComponent(location.pathname).split(/[\\/]/).pop();
  const currentIndex = course.lessons.findIndex((lesson) => lesson.file === current);
  if (!host || host.querySelector(".course-nav")) return;
  const makeNavigation = () => {
    const details = document.createElement("details");
    details.className = "course-nav";
    try { details.open = localStorage.getItem(course.storageKey) !== "closed"; } catch (_) { details.open = true; }
    details.addEventListener("toggle", () => {
      try { localStorage.setItem(course.storageKey, details.open ? "open" : "closed"); } catch (_) {}
    });
    const summary = document.createElement("summary");
    summary.textContent = course.label;
    const count = document.createElement("span");
    count.className = "course-nav__count";
    count.textContent = course.lessons.length + " 课";
    summary.append(count);
    details.append(summary);
    const nav = document.createElement("nav");
    nav.setAttribute("aria-label", course.label);
    const list = document.createElement("ol");
    course.lessons.forEach((lesson) => {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = lesson.file;
      link.textContent = lesson.title;
      if (lesson.file === current) link.setAttribute("aria-current", "page");
      item.append(link);
      list.append(item);
    });
    nav.append(list);
    details.append(nav);
    return details;
  };
  host.insertBefore(makeNavigation(), host.firstChild);
  const footer = document.createElement("footer");
  footer.className = "course-footer";
  const next = currentIndex >= 0 ? course.lessons[currentIndex + 1] : null;
  if (next) {
    const prompt = document.createElement("p");
    prompt.className = "course-footer__next";
    const link = document.createElement("a");
    link.href = next.file;
    link.textContent = "下一课：" + next.title;
    prompt.append(link);
    footer.append(prompt);
  }
  footer.append(makeNavigation());
  host.append(footer);
})();
