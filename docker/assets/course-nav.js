(() => {
  "use strict";
  const course = { storageKey: "stellarquest:docker:course-nav", label: "课程列表", lessons: [{ file: "0001-find-your-container.html", title: "第 1 课 · 找到你的容器" }] };
  const host = document.querySelector(".wrap, article") || document.body;
  const current = decodeURIComponent(location.pathname).split(/[\\/]/).pop();
  if (!host || host.querySelector(".course-nav")) return;
  const details = document.createElement("details"); details.className = "course-nav";
  try { details.open = localStorage.getItem(course.storageKey) !== "closed"; } catch (_) { details.open = true; }
  details.addEventListener("toggle", () => { try { localStorage.setItem(course.storageKey, details.open ? "open" : "closed"); } catch (_) {} });
  const summary = document.createElement("summary"); summary.textContent = course.label;
  const count = document.createElement("span"); count.className = "course-nav__count"; count.textContent = `${course.lessons.length} 课`; summary.append(count); details.append(summary);
  const nav = document.createElement("nav"); nav.setAttribute("aria-label", course.label); const list = document.createElement("ol");
  course.lessons.forEach((lesson) => { const item = document.createElement("li"); const link = document.createElement("a"); link.href = lesson.file; link.textContent = lesson.title; if (lesson.file === current) link.setAttribute("aria-current", "page"); item.append(link); list.append(item); });
  nav.append(list); details.append(nav); host.insertBefore(details, host.firstChild);
})();
