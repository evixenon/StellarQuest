# AgenticEngineering Subproject Guidance

- 本子项目遵循仓库根目录 `AGENTS.md` 与 `.agents/skills/teach/SKILL.md` 的教学规范。
- 生成或修改课时、学习记录时，同步遵守 `teach/` 下的 `MISSION-FORMAT.md`、`RESOURCES-FORMAT.md`、`LEARNING-STATE-FORMAT.md`、`LEARNING-RECORD-FORMAT.md`。
- `lessons/` 下每一课 HTML 都必须引入 `../assets/lesson.css`、`../assets/course-nav.css` 和 `../assets/course-nav.js`；增删改课次后同步更新 `assets/course-nav.js` 清单。
- 本地 HTML 预览统一使用端口 `8848`（不要使用 `8765`）。
