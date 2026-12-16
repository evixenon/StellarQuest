# OptimizationIntuition Subproject Guidance

- 本子项目遵循仓库根目录 `AGENTS.md` 与 `.agents/skills/teach/SKILL.md` 的教学规范。
- 备课先读 `MISSION.md`、`COURSE.md` 和 `LEARNING-STATE.md`，以 `COURSE.md` 维护课程顺序、前置依赖与课时编排，导航只列已交付课时。
- 生成或修改课时、学习记录时，同步遵守 `teach/` 下的 `MISSION-FORMAT.md`、`RESOURCES-FORMAT.md`、`LEARNING-STATE-FORMAT.md`、`LEARNING-RECORD-FORMAT.md` 与 `GLOSSARY-FORMAT.md`。
- `lessons/` 下每一课 HTML 都必须引入 `../assets/lesson.css`、`../assets/course-nav.css` 和 `../assets/course-nav.js`；增删改课次后同步更新 `assets/course-nav.js` 清单。
- 本地 HTML 预览统一使用端口 `8848`（不要使用 `8765`）。
- 课程制作分工：具体 HTML 课时的编写以及外部参考资料的检索核验均外包给专职子 Agent（`lesson-author` / `research`）完成；主 Agent 负责课程大纲规划、前置条件审计、内容质量审核与学习状态/证据记录更新。
