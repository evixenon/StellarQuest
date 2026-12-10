# Agentic Engineering: Current Learning State

## Capabilities
| Capability and scope | Goal | Current assessment | Conditions / limits | Evidence |
| --- | --- | --- | --- | --- |
| 区分 Vibe Coding 与 Agentic Engineering 的适用边界（含误判风险识别） | learning | Self-reported understanding | 学习者自评已清楚两者区别与不区分的风险，并指出真实难点在于克服偷懒、落地约束；尚未在未提示的真实任务中独立检验 | [lessons/0001-intent-and-boundaries.html](lessons/0001-intent-and-boundaries.html) |
| 将模糊 User Story 改写为 `Goal / Context / Constraints / Done-When` 四件套任务契约（含隐含边界补全） | learning | Demonstrated with support | 练习 B 中能套用四件套并显性声明歧义假设；缺少字段-变量映射等细节部分源于题面未给出 `load.ts` 源码（出题缺陷），但漏掉修改红线（Non-goals）为真实缺口；尚未在真实任务验证 | [0001-exercise-b](learning-records/0001-exercise-b-contract-rewrite.md) |
| 在 Pi 中用模糊提示 vs 契约提示执行对照实验，并以 `git diff --stat` 与 Review 耗时评估改动扩散度 | action | Exposed | 学习者手头暂无合适小项目，选择暂跳过；后续课次将提供自带微型沙箱 | [lessons/0001-intent-and-boundaries.html](lessons/0001-intent-and-boundaries.html) |
| 按 4 层 Harness 框架对 Agent 失败进行归因（区分 Harness 缺口与 Model 推理上限） | learning | Exposed | Lesson 0002 已生成，尚未阅读与作答 | [lessons/0002-model-and-harness.html](lessons/0002-model-and-harness.html) |
| 在自带微型沙箱中用 Pi 完成“无规则 vs 有 AGENTS.md”对照实验并观察工具调用轨迹 | action | Demonstrated with support | 学习者在沙箱中捕获了上下文泄漏及用户全局 `ponytail` skill 自动加载现象；随后在隔离目录 `/tmp/lab-0002` 用 Luna 5.6 验证了“55 行清晰源码 + 注释 + 就近单测”本身已构成强代码内 Harness（未加 `AGENTS.md` 即满足约束） | [0002-context-leakage](learning-records/0002-pi-lab-context-leakage.md) |
| 识别 Context Rot 的 3 类元凶与早期信号，并选择对应止损策略（裁剪输出 / 压缩 / 新会话） | learning | Self-reported understanding | 学习者反馈已完成第 3 课且练习无疑问；尚未在对话中提交独立作答核验 | [lessons/0003-agent-loop-and-context-rot.html](lessons/0003-agent-loop-and-context-rot.html) |
| 把“抗噪声验证入口”的 3 条行为要求委派给 Agent 生成，并通过 `AGENTS.md` 接入工作流，在 `/tmp/lab-0003` 中对比观测效果 | action | Self-reported understanding | 学习者反馈已完成第 3 课且练习无疑问，并主动弄清了 `check.sh` 逐行语义；尚未提交真实项目中的委派契约或实验输出 | [lessons/0003-agent-loop-and-context-rot.html](lessons/0003-agent-loop-and-context-rot.html) |
| 在不同开发处境下正确选择上下文治理策略（继续聊 / Compact / Handoff + 开新会话） | learning | Self-reported understanding | 学习者反馈已完成第 4 课且练习与自查无疑问；尚未在对话中提交独立作答核验 | [lessons/0004-context-engineering-and-handoff.html](lessons/0004-context-engineering-and-handoff.html) |
| 审查与产出高密度 `HANDOFF.md` 交接单，并在 Pi 隔离目录 `/tmp/lab-0004` 中跑通两阶段交付 | action | Self-reported understanding | 学习者反馈第 4 课实验执行顺畅无阻塞并已完成；尚未提交 `HANDOFF.md` 产物核验 | [lessons/0004-context-engineering-and-handoff.html](lessons/0004-context-engineering-and-handoff.html) |
| 按记忆 3 层架构与分级路由表，区分 `AGENTS.md`、按需 Skill、自动化检查与临时信息 | learning | Exposed | Lesson 0005 已生成，尚未阅读与作答 | [lessons/0005-memory-and-repo-legibility.html](lessons/0005-memory-and-repo-legibility.html) |
| 在 `/tmp/lab-0005` 中用 Pi 对比臃肿 `AGENTS.md` 与“12 行地图 + 按需 Skill”，并验证 Skill 按需触发 | action | Exposed | Lesson 0005 与 `labs/0005-memory-and-skills/` 已生成，尚未实操反馈 | [lessons/0005-memory-and-repo-legibility.html](lessons/0005-memory-and-repo-legibility.html) |

## Current gaps and next useful steps
- **第 5 课已就绪**：[lessons/0005-memory-and-repo-legibility.html](lessons/0005-memory-and-repo-legibility.html) 与隔离沙箱 `labs/0005-memory-and-skills/` 已建立，重点演练记忆 3 层模型、踩坑分级路由与 `AGENTS.md` + Skill 渐进披露。
- **下一步**：请学习者阅读第 5 课，在 `/tmp/lab-0005` 跑通地图与按需 Skill 对照实验并完成练习 A/B 后反馈体验，再推进第 6 课（`自动化验证闭环`）。
