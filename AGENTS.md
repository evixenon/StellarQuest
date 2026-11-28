# StellarQuest Agent Guidance

## Project scope

- This repository contains multiple subprojects.
- Unless the user explicitly says otherwise, each task is limited to one subproject.
- Before editing, identify the relevant subproject and its applicable guidance.
- Do not modify sibling subprojects or shared files outside the task scope without explicit direction.

## Git and commits

- Git is managed for the repository as a whole, across all subprojects.
- Before creating a commit, inspect recent repository history and preserve the existing commit-message style.
- Additional explanation is allowed, but the primary commit subject must follow the established style.
- Keep unrelated changes out of commits.

## HTML preview

- When starting a local preview server for HTML lessons, use port `8848`.
- Do not use port `8765`.

## Lesson theme

- All lesson subprojects share the repository-level design foundation: `assets/lesson-base.css`, `assets/course-nav-base.css`, `assets/fonts/` (LXGW WenKai Mono GB), `assets/theme.js`, and `assets/theme-toggle.css`.
- Each subproject's stylesheet (`assets/lesson.css`, `assets/course.css`, or `assets/style.css`) imports `../../assets/lesson-base.css` and overrides only its subproject `--accent` / `--accent-soft` theme colors (plus any course-specific components); each subproject's `assets/course-nav.css` imports `../../assets/course-nav-base.css`.
- Keep the light/dark toggle visually and behaviorally consistent with `NativeEnglishReader`: a fixed circular sun/moon button in the top-right corner, dark by default, with one shared persisted preference.
- New subprojects must load these shared assets through their required `assets/course-nav.js` and `assets/course-nav.css`; do not create a project-specific theme toggle or font-size control.

## Project navigation

- All lesson subprojects use the repository-level `assets/project-nav.js` and `assets/project-nav.css` collapsible project sidebar, loaded by the shared theme entry point.
- When adding or renaming a subproject, update the project list and first-lesson link in `assets/project-nav.js`.

## Teaching mode

- Use the `teach` skill as the framework for teaching mode.
- Whenever generating a new lesson, invoke the `teach` skill first.
- If `teach` is unavailable in the current Codex session, say so explicitly rather than claiming it was used.
- Every HTML lesson under a subproject's `lessons/` directory must load that subproject's `assets/course-nav.css` and `assets/course-nav.js`.
- When adding, removing, renaming, or reordering lessons, update the corresponding `assets/course-nav.js` manifest and verify every course link.
