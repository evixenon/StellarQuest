# Agentic Engineering Resources

> 按课程（Lesson 0001–0007）分组整理；同一来源若与多课强关联，会在对应课次下分别列出，并标明各自的强关联段落与关联点。

## Lesson 0001：意图、边界与验收契约（Vibe Coding vs Agentic Engineering）

- Whitepaper: _The New SDLC With Vibe Coding_ — Addy Osmani, Shubham Saboo, Sokratis Kartakis (Google)
  （注：引用公开摘要与目录结构，后续逐字摘录正文前需核对完整原文。）
  - **强关联段落**：_AI Agents: A Quick Refresher / What is Vibe Coding?_、_The New Software Development Life Cycle (SDLC)_（Requirements & Design 阶段）
  - **关联点**：界定适合快速试错的 Vibe Coding 与面向生产交付的 Agentic Engineering，强调代码生成廉价后，稀缺的是意图规格与边界判断。
- [Article: _Harness Engineering: Leveraging Codex in an Agent-First World_ — OpenAI (Ryan Lopopolo)](https://openai.com/index/harness-engineering/)
  - **强关联段落**：_Redefining the role of the engineer_、_What “agent-generated” actually means_
  - **关联点**：阐述工程师职责从手写代码转向定义意图规格、拆分任务与把关验收，呼应本课从模糊 User Story 收敛到 `Goal / Context / Constraints / Done-When` 四件套契约。
- [Article: _The AI-Native SDLC Playbook_ — Anthropic](https://claude.com/resources/articles/the-ai-native-sdlc-playbook)
  - **强关联段落**：_01. Code is no longer the bottleneck_、_03. Stage 1 — Plan_（_Capture as `intent.md`_）、_04. Stage 2 — Design_（_Requirements and design_）
  - **关联点**：指出代码编写已不再是研发瓶颈，强调动手前先以 `intent.md` 固化意图与设计边界，与本课四件套契约和隐含决策排查同构。
- [Project: _Pi (`pi-coding-agent`)_ — Mario Zechner](https://pi.dev)
  - **强关联段落**：极简四工具核心（`read / write / edit / bash` 与不足千 token 的系统提示词、无内置 Plan 拦截）
  - **关联点**：作为无隐藏工作流拦截的裸机实验台，放大“模糊提示 vs 四件套契约”在改动扩散度与审查代价上的差异（Pi Lab 01）。

## Lesson 0002：Agent = Model + Harness（把黑盒拆开看）

- Whitepaper: _The New SDLC With Vibe Coding_ — Addy Osmani, Shubham Saboo, Sokratis Kartakis (Google)
  （注：引用公开摘要与目录结构，后续逐字摘录正文前需核对完整原文。）
  - **强关联段落**：_Harness Engineering: What Surrounds the Model_（尤其是 _What's in the harness_）
  - **关联点**：提出 `Agent = Model (10%) + Harness (90%)`，列举规则文件、工具、沙箱、编排与可观测性等外围组件，直接支撑本课 4 层 Harness 拆解与“优先排障 Harness”铁律。
- [Article: _Harness Engineering: Leveraging Codex in an Agent-First World_ — OpenAI (Ryan Lopopolo)](https://openai.com/index/harness-engineering/)
  - **强关联段落**：_Redefining the role of the engineer_、_Increasing application legibility_
  - **关联点**：展示如何把精力投入外围环境（Harness）而非靠人肉兜底或盲目换模型，为本课归因框架提供工程实例。
- [Guide: _A Practical Guide to Building Agents_ — OpenAI](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents)
  - **强关联段落**：_Agent Design Foundations_（_Model_、_Tools_、_Instructions_）
  - **关联点**：将 Agent 基础构成拆解为模型、工具（Data / Action / Orchestration 分级）与指令（SOP），可与本课 4 层 Harness 框架对照阅读。
- [Project: _Pi (`pi-coding-agent`)_ — Mario Zechner](https://pi.dev)
  - **强关联段落**：_Primitives, not features_ 极简内核设计与 `AGENTS.md` 启动加载机制
  - **关联点**：作为极简裸机 Harness 与工业级成品（Codex / Antigravity）的 4 层对照基准，并用于 Pi Lab 02 的无规则 vs `AGENTS.md` 沙箱实验。
- [Tutorial: _Pi Agent 双轨教程 · 实战上手 + 源码学习_ — dgzhuya.com](https://www.dgzhuya.com/)
  - **强关联段落**：源码学习篇 _M02 第 2 章：三层架构_、_M05 第 5 章：工具系统_；实战上手篇 _P02 读懂第一个 Agent_、_P04 系统提示词_
  - **关联点**：拆解 `pi-ai`（模型抽象）、`pi-agent-core`（核心运行时）与 `pi-coding-agent`（工具与扩展外壳）分层，与本课 4 层 Harness 架构一一映射。

## Lesson 0003：拆解 Agent Loop（为什么会越聊越蠢 / Context Rot）

- [Article: _Unrolling the Codex Agent Loop_ — OpenAI](https://openai.com/index/unrolling-the-codex-agent-loop/)
  - **强关联段落**：_The agent loop_、_Building the initial prompt_、_The first turn_、_Performance considerations_（无状态全量重传与 Prompt Caching 前缀匹配部分）
  - **关联点**：揭示无状态模型 + 不断追加 `messages` 的多轮循环如何导致输入成本滚雪球，以及前缀稳定性对 Prompt Caching 命中的关键影响，直接支撑本课 Agent Loop 与 Context Rot 机制分析。
- [Tutorial: _Pi Agent 双轨教程 · 实战上手 + 源码学习_ — dgzhuya.com](https://www.dgzhuya.com/)
  - **强关联段落**：源码学习篇 _M03 第 3 章：Agent Loop_、_M06 第 6 章：消息系统_、_M07 第 7 章：事件驱动_
  - **关联点**：从源码层面拆解 `pi-agent-core` 的 `turn_start → tool_call → tool_result → turn_end` 事件循环与消息列表追加过程，呼应本课循环示意图。
- [Project: _Pi (`pi-coding-agent`)_ — Mario Zechner](https://pi.dev)
  - **强关联段落**：原生 `bash` 工具输出与单线透明上下文观测
  - **关联点**：无隐藏输出截断地暴露长日志刷屏对上下文体积与调用轮次的拖累，用于 Pi Lab 03 对比话痨命令与 `check.sh` 抗噪声入口。

## Lesson 0004：Context Engineering（把注意力窗口当稀缺内存管）

- [Whitepaper: _Context Engineering: Sessions & Memory_ — Google / Kaggle (Kimberly Milam, Antonio Gulli)](https://www.kaggle.com/whitepaper-context-engineering-sessions-and-memory)
  - **强关联段落**：_Context Engineering_、_Sessions_（尤其是 _Managing long context conversation: tradeoffs and optimizations_）
  - **关联点**：系统阐明从 Prompt Engineering 转向 Context Engineering 的工程视角，分析短期 Session（Events + State）的动态装配、裁剪与长对话压缩权衡，直接对应本课上下文治理策略。
- [Article: _Unrolling the Codex Agent Loop_ — OpenAI](https://openai.com/index/unrolling-the-codex-agent-loop/)
  - **强关联段落**：_Performance considerations_（Context Management / Compaction 部分：手动 `/compact`、自动 `/responses/compact` 与 `auto_compact_limit`）
  - **关联点**：解释 Codex 如何在上下文逼近阈值时执行压缩，帮助建立本课“继续聊 vs Compact vs Handoff + 开新会话”的判别标准。
- Whitepaper: _The New SDLC With Vibe Coding_ — Addy Osmani, Shubham Saboo, Sokratis Kartakis (Google)
  （注：引用公开摘要与目录结构，后续逐字摘录正文前需核对完整原文。）
  - **强关联段落**：_Context Engineering: The Real Skill_
  - **关联点**：强调多步 Agent 执行中决定质量的不是单句措辞，而是每一步喂给模型的上下文信噪比，呼应本课核心模型一。
- [Tutorial: _Pi Agent 双轨教程 · 实战上手 + 源码学习_ — dgzhuya.com](https://www.dgzhuya.com/)
  - **强关联段落**：源码学习篇 _M08 第 8 章：上下文工程_、_M09 第 9 章：上下文压缩_、_M10 第 10 章：会话管理_
  - **关联点**：对照 Pi 源码中的上下文拼装、长对话压缩与会话存储/分叉实现，深化本课交接与重开策略的底层认知。
- [Project: _Pi (`pi-coding-agent`)_ — Mario Zechner](https://pi.dev)
  - **强关联段落**：轻量多会话隔离与树状会话历史（`/tree`）
  - **关联点**：不依赖隐藏子代理，直接用两个独立 Pi 会话 + `HANDOFF.md` 透明演练“只读调研 → 交接单 → 干净实现”（Pi Lab 04）。

## Lesson 0005：Memory 分层与仓库可读性基建（写好 AGENTS.md 与 Skills）

- [Article: _Harness Engineering: Leveraging Codex in an Agent-First World_ — OpenAI (Ryan Lopopolo)](https://openai.com/index/harness-engineering/)
  - **强关联段落**：_We made repository knowledge the system of record_、_Agent legibility is the goal_
  - **关联点**：提出将 `AGENTS.md` 写成指向结构化文档的索引地图而非臃肿百科全书，把仓库知识建成 Agent 可直接发现的唯一事实来源，直接支撑第 5 课仓库可读性基建。
- [Whitepaper: _Context Engineering: Sessions & Memory_ — Google / Kaggle (Kimberly Milam, Antonio Gulli)](https://www.kaggle.com/whitepaper-context-engineering-sessions-and-memory)
  - **强关联段落**：_Memory_（尤其是 _Types of memory_、_Memory scope_、_Memory Generation: Extraction and Consolidation_、_Inference with Memories_ 中的 _Memories in the System Instructions_ 与 _Procedural memories_）
  - **关联点**：区分短期 Session 与跨会话长期 Memory，阐明记忆作用域、提取沉淀与按需注入机制，对应本课 Memory 分层设计。
- [Project: _Pi (`pi-coding-agent`)_ — Mario Zechner](https://pi.dev)
  - **强关联段落**：`AGENTS.md` 目录发现机制与 _Skills (`SKILL.md`)_ 的渐进式披露（Progressive Disclosure：启动仅注册名称/描述，按需读取正文）
  - **关联点**：作为第 5 课落地仓库规则与按需加载个人 Skills 的运行时底座。
- [Article: _The AI-Native SDLC Playbook_ — Anthropic](https://claude.com/resources/articles/the-ai-native-sdlc-playbook)
  - **强关联段落**：_05. Stage 3 — Build_ 中的 _`CLAUDE.md`_ 与 _Skills_
  - **关联点**：说明项目级规则文件与可复用 Skills 的边界与配合方式，与本课 `AGENTS.md` + Skills 分层沉淀高度一致。
- [Article: _Components of Agent Memory_ — Anthropic](https://www.anthropic.com/research/components-of-agent-memory)
  - **强关联段落**：_Memory notes_、_Memory can be a prediction about what the future will need_、_Steering Claude to write memory_、_Dreaming can promote notes up the memory hierarchy_
  - **关联点**：探讨 Agent 记忆笔记的显著性筛选、引导写入以及通过后台整理（Dreaming）纠偏并提升记忆层级的思路，作为第 5 课长期记忆演进的延伸参考。

## Lesson 0006：自动化验证闭环（最小注意力代价换最大掌控力）

- [Article: _Harness Engineering: Leveraging Codex in an Agent-First World_ — OpenAI (Ryan Lopopolo)](https://openai.com/index/harness-engineering/)
  - **强关联段落**：_Enforcing architecture and taste_、_Throughput changes the merge philosophy_、_Entropy and garbage collection_
  - **关联点**：用自定义 linter、结构测试与自动化门禁把架构规范固化为确定性检查，并用持续清理机制抵御代码熵增，直接对应第 6 课用自动化验证替代逐行肉眼审 Diff。
- Whitepaper: _The New SDLC With Vibe Coding_ — Addy Osmani, Shubham Saboo, Sokratis Kartakis (Google)
  （注：引用公开摘要与目录结构，后续逐字摘录正文前需核对完整原文。）
  - **强关联段落**：_Harness Engineering: What Surrounds the Model_ → _Harness in SDLC_（_Testing & QA (The Feedback Loop)_、_Code Review, Deployment, & Maintenance (Observing the Harness)_）
  - **关联点**：将测试与评审建模为 Harness 的确定性反馈和可观测闭环，呼应本课验收门禁体系。
- [Guide: _A Practical Guide to Building Agents_ — OpenAI](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents)
  - **强关联段落**：_Guardrails_（规则防护、工具风险分级与人工审批门禁、Tripwires 与输出校验）
  - **关联点**：给出将确定性安全护栏与校验器作为一等公民嵌入执行链路的工程模式。
- [Article: _The AI-Native SDLC Playbook_ — Anthropic](https://claude.com/resources/articles/the-ai-native-sdlc-playbook)
  - **强关联段落**：_05. Stage 3 — Build_ 中的 _Hooks_、_06. Stage 4 — Test_（_Give Claude a feedback loop_、_Continuous evals in CI_）、_07. Stage 5 — Deploy_（_AI in the PR review loop_、_Hooks as approval gates_）
  - **关联点**：展示如何通过测试反馈回路、CI 持续评估与 Hooks 审批门禁构成端到端质量防线。
- [Architecture Guide: _Choose a design pattern for your agentic AI system_ — Google Cloud Architecture Center](https://cloud.google.com/architecture/choose-design-pattern-agentic-ai-system)
  - **强关联段落**：_Iterative patterns_（Iterative Refinement / 生成-评审-修正循环与最大迭代保护）
  - **关联点**：形式化描述“生成 → 自动验证/评审 → 修正”的迭代闭环与防死循环上限。
- [Project: _Pi (`pi-coding-agent`)_ — Mario Zechner](https://pi.dev)
  - **强关联段落**：_Extensions_（事件拦截 Hooks，可拦截工具调用或挂接收尾验证检查）
  - **关联点**：演示如何在极简 Harness 上用扩展把自动化验证门禁接进执行生命周期。
- [Tutorial: _Pi Agent 双轨教程 · 实战上手 + 源码学习_ — dgzhuya.com](https://www.dgzhuya.com/)
  - **强关联段落**：实战上手篇 _P05 定义工具_、_P06 事件监听_
  - **关联点**：提供在 Pi 中通过自定义工具与事件监听挂接验证与拦截逻辑的实操参考。

## Lesson 0007：编排与多 Agent 取舍（单 Agent、流水线与隔离并行）

- [Guide: _A Practical Guide to Building Agents_ — OpenAI](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents)
  - **强关联段落**：_When Should You Build an Agent?_、_Agent Design Foundations_ 中的编排模式（Single-agent 优先、_Manager Pattern_ 与 _Handoff / Distributed Pattern_）
  - **关联点**：提供从单 Agent 起步、按复杂度决定是否升级为多 Agent 编排的核心判别标准。
- [Architecture Guide: _Choose a design pattern for your agentic AI system_ — Google Cloud Architecture Center](https://cloud.google.com/architecture/choose-design-pattern-agentic-ai-system)
  - **强关联段落**：_Sequential pattern_（流水线）、_Parallel pattern_（扇出/汇聚并行）、_Iterative patterns_ 及各模式的适用条件与权衡
  - **关联点**：系统对比单 Agent、线性流水线、并行扇出与迭代优化的延迟、成本与适用边界，直接指导第 7 课编排选型。
- [Whitepaper: _Context Engineering: Sessions & Memory_ — Google / Kaggle (Kimberly Milam, Antonio Gulli)](https://www.kaggle.com/whitepaper-context-engineering-sessions-and-memory)
  - **强关联段落**：_Sessions_ → _Sessions for multi-agent systems_
  - **关联点**：探讨多 Agent 协作下的会话隔离与状态共享边界，支撑本课隔离并行设计。
- [Article: _The AI-Native SDLC Playbook_ — Anthropic](https://claude.com/resources/articles/the-ai-native-sdlc-playbook)
  - **强关联段落**：_05. Stage 3 — Build_ 中的 _Plan mode / Auto mode / Parallel sessions_、_02. Plays_（_The dependency graph_）
  - **关联点**：介绍并行会话与任务依赖图编排实践，作为本课多会话并行的延伸对照。
- [Project: _Pi (`pi-coding-agent`)_ — Mario Zechner](https://pi.dev)
  - **强关联段落**：_Extensions_（`pi.registerTool()` / `pi.registerCommand()`）、多执行模式（`-p` / `--mode rpc` / SDK）与多模型切换（`/model`）
  - **关联点**：用于第 7 课将前面积累的规则、模板、Skills 与验证扩展组装成可复用的 v1 个人 Harness。
- [Tutorial: _Pi Agent 双轨教程 · 实战上手 + 源码学习_ — dgzhuya.com](https://www.dgzhuya.com/)
  - **强关联段落**：实战上手篇 _P03 模型配置关键点_、_P07 准备上线_；源码学习篇 _M04 第 4 章：模型调用_
  - **关联点**：支撑第 7 课多模型配置与将个人 Harness 封装为稳定可用的工作流工具。

## Motivation and demonstrations

- [Case Study: _Harness Engineering: Leveraging Codex in an Agent-First World_ — OpenAI](https://openai.com/index/harness-engineering/)
  - **强关联段落**：_Redefining the role of the engineer_、_Increasing levels of autonomy_
  - **关联点**：展示工程团队尝试由人掌舵（Steer）、Agent 执行（Execute）交付大规模软件产品的实战复盘，用于建立“人靠环境和闭环掌控项目”的直观目标感；属于特定团队条件下的激励性案例，不直接等价于所有存量业务仓库的通用结论。

## Gaps

- 目前缺少系统对比“极简裸机 Harness（Pi）vs 工业级成品 Harness（Codex / Antigravity）”的中文实操实验文档，本课程将在后续课次中通过对照实验逐步补齐。
