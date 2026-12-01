# Agentic Engineering: Current Learning State

## Capabilities
| Capability and scope | Goal | Current assessment | Conditions / limits | Evidence |
| --- | --- | --- | --- | --- |
| 区分 Vibe Coding 与 Agentic Engineering 的适用边界（含误判风险识别） | learning | Self-reported understanding | 学习者自评已清楚两者区别与不区分的风险，并指出真实难点在于克服偷懒、落地约束；尚未在未提示的真实任务中独立检验 | [lessons/0001-intent-and-boundaries.html](lessons/0001-intent-and-boundaries.html) |
| 将模糊 User Story 改写为 `Goal / Context / Constraints / Done-When` 四件套任务契约（含隐含边界补全） | learning | Demonstrated with support | 练习 B 中能套用四件套并显性声明歧义假设；缺少字段-变量映射等细节部分源于题面未给出 `load.ts` 源码（出题缺陷），但漏掉修改红线（Non-goals）为真实缺口；尚未在真实任务验证 | [0001-exercise-b](learning-records/0001-exercise-b-contract-rewrite.md) |
| 在 Pi 中用模糊提示 vs 契约提示执行对照实验，并以 `git diff --stat` 与 Review 耗时评估改动扩散度 | action | Exposed | 学习者手头暂无合适小项目，选择暂跳过；后续课次将提供自带微型沙箱 | [lessons/0001-intent-and-boundaries.html](lessons/0001-intent-and-boundaries.html) |
| 按 4 层 Harness 框架对 Agent 失败进行归因（区分 Harness 缺口与 Model 推理上限） | learning | Exposed | Lesson 0002 已生成，尚未阅读与作答 | [lessons/0002-model-and-harness.html](lessons/0002-model-and-harness.html) |
| 在自带微型沙箱中用 Pi 完成“无规则 vs 有 AGENTS.md”对照实验并观察工具调用轨迹 | action | Demonstrated with support | 学习者在沙箱中运行 Pi 对照组 A 时独立捕获到“Agent 读入 `AGENTS.sample.md` 与教学上下文导致实验污染”的上下文泄漏现象；因原实验未隔离仓库目录树，干净的 A/B 对比已改用 `/tmp/lab-0002`，待重新实操 | [0002-context-leakage](learning-records/0002-pi-lab-context-leakage.md) |

## Current gaps and next useful steps
- **第 2 课已就绪**：[lessons/0002-model-and-harness.html](lessons/0002-model-and-harness.html) 与零依赖迷你沙箱 `labs/0002-harness-anatomy/` 已建立，重点解决“不靠意志力、把规则与门禁下沉进 Harness”以及“Model vs Harness 排障归因”。
- **尚未验证**：无提示真实任务中主动写四件套与修改红线（Non-goals）、第 2 课 4 层排障归因练习与 Pi 沙箱对照实操反馈。
- **下一步**：请学习者阅读第 2 课，在 `labs/0002-harness-anatomy/` 跑一遍 Pi 对照实验并完成练习 A/B 后贴回结果，据此记录学习证据并推进第 3 课（`Agent Loop 与 Context Rot`）。
