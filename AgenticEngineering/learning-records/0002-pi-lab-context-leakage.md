# Pi 实验中发现工作区边界与上下文泄漏（Lesson 0002 Lab）

## Evidence
- Context/source: Lesson 0002 Pi 实验对照组 A（2026-12-01 对话）。
- Learner response/action:
  > 一件有趣的事: 我在使用 pi 运行实验的对照组A时, agent 发现了 agents.sample.md(它读过了), 并且读了相关 teach 上下文文件, 然后认为自己是 control A.
  > 但是它读过那些文件了, 所以我觉得它的结果已经被影响了
- Conditions: 在 `AgenticEngineering/labs/0002-harness-anatomy/`（位于 `StellarQuest` 仓库目录树内）直接启动 Pi 运行对照组 A。

## Assessment
- Target: generalizable learning（识别 Harness 环境边界、目录发现机制与上下文污染对 Agent 行为的真实影响）
- Finding:
  - 学习者独立观察到了两个关键 Harness 现象：(1) 未受目录边界限制时，Agent 会通过工具主动读取同目录下的实验对照文件（`AGENTS.sample.md`）乃至教学上下文；(2) 一旦对照文件或元信息进入上下文，即便模型口头自称“Control A”，其行为已受到先验污染，实验对照失效。
  - 这同时暴露了原实验设计未隔离 `StellarQuest` 目录树的缺陷。
- Boundary: 本证据证明学习者具备识别“工作区泄漏污染 Agent 行为”的敏锐直觉；但干净隔离环境下（`/tmp/lab-0002`）的控制组 A vs B 实操对比尚未完成。

## Teaching consequence
- 在 [LEARNING-STATE.md](../LEARNING-STATE.md) 将 Lesson 0002 Pi 沙箱实操行更新为 `Demonstrated with support`（标明已独立捕获上下文泄漏现象，干净隔离对照组待重跑）。
- 在 [NOTES.md](../NOTES.md) 增加硬性约束：今后所有 Pi 对照实验一律将最小文件拷贝至 `/tmp/` 隔离目录运行，禁止在 `StellarQuest` 仓库树内直接跑对照。
- 立即修复 `labs/0002-harness-anatomy/README.md` 与 `lessons/0002-model-and-harness.html`。
