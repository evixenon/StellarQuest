# Agentic Engineering: Current Learning State

## Capabilities
| Capability and scope | Goal | Current assessment | Conditions / limits | Evidence |
| --- | --- | --- | --- | --- |
| 区分 Vibe Coding 与 Agentic Engineering 的适用边界（含误判风险识别） | learning | Self-reported understanding | 学习者自评已清楚两者区别与不区分的风险，并指出真实难点在于克服偷懒、落地约束；尚未在未提示的真实任务中独立检验 | [lessons/0001-intent-and-boundaries.html](lessons/0001-intent-and-boundaries.html) |
| 将模糊 User Story 改写为 `Goal / Context / Constraints / Done-When` 四件套任务契约（含隐含边界补全） | learning | Demonstrated with support | 练习 B 中能套用四件套并显性声明歧义假设；缺少字段-变量映射等细节部分源于题面未给出 `load.ts` 源码（出题缺陷），但漏掉修改红线（Non-goals）为真实缺口；尚未在真实任务验证 | [0001-exercise-b](learning-records/0001-exercise-b-contract-rewrite.md) |
| 在 Pi 中用模糊提示 vs 契约提示执行对照实验，并以 `git diff --stat` 与 Review 耗时评估改动扩散度 | action | Exposed | 学习者手头暂无合适小项目，选择暂跳过；后续课次将提供自带微型沙箱 | [lessons/0001-intent-and-boundaries.html](lessons/0001-intent-and-boundaries.html) |
| 按 4 层 Harness 框架对 Agent 失败进行归因（区分 Harness 缺口与 Model 推理上限） | learning | Exposed | Lesson 0002 已生成，尚未阅读与作答 | [lessons/0002-model-and-harness.html](lessons/0002-model-and-harness.html) |
| 在自带微型沙箱中用 Pi 完成“无规则 vs 有 AGENTS.md”对照实验并观察工具调用轨迹 | action | Demonstrated with support | 学习者在沙箱中捕获了上下文泄漏及用户全局 `ponytail` skill 自动加载现象；随后在隔离目录 `/tmp/lab-0002` 用 Luna 5.6 验证了“55 行清晰源码 + 注释 + 就近单测”本身已构成强代码内 Harness（未加 `AGENTS.md` 即满足约束） | [0002-context-leakage](learning-records/0002-pi-lab-context-leakage.md) |
| 识别 Context Rot 的 3 类元凶与早期信号，并选择对应止损策略（裁剪输出 / 压缩 / 新会话） | learning | Exposed | Lesson 0003 已生成，尚未阅读与作答 | [lessons/0003-agent-loop-and-context-rot.html](lessons/0003-agent-loop-and-context-rot.html) |
| 编写“成功静默、失败截断且保留非零退出码”的抗噪声验证包装命令并在 `/tmp/lab-0003` 中实操 | action | Exposed | Lesson 0003 与 `labs/0003-context-rot/` 已生成，尚未实操反馈 | [lessons/0003-agent-loop-and-context-rot.html](lessons/0003-agent-loop-and-context-rot.html) |

## Current gaps and next useful steps
- **第 3 课已就绪**：[lessons/0003-agent-loop-and-context-rot.html](lessons/0003-agent-loop-and-context-rot.html) 与隔离沙箱 `labs/0003-context-rot/` 已建立，重点拆解 Agent Loop 滚雪球、Context Rot 3 大元凶（巨型输出 / 试错尸体 / 隐形常驻税）及抗噪声包装。
- **尚未验证**：第 2 课 4 层排障归因练习、第 3 课 Context Rot 止损判别与抗噪声 `check.sh` 编写/实操。
- **下一步**：请学习者阅读第 3 课，完成练习 A/B 或跑一遍 `/tmp/lab-0003` 后贴回结果（尤其欢迎发你的 `check.sh` 写法），据此记录证据并推进第 4 课（`Context Engineering：隔离与交接`）。
