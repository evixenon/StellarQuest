# Agentic Engineering Resources

## Knowledge

- [Article: _Harness Engineering: Leveraging Codex in an Agent-First World_ — OpenAI (Ryan Lopopolo)](https://openai.com/index/harness-engineering/)
  阐述工程师职责如何从手写代码转向设计外围环境（Harness）：将 `AGENTS.md` 写成索引地图而非百科全书，并补齐自动化测试与可观测反馈闭环。用于第 2、5、6 课的 Harness 与验证闭环参考。
- [Article: _Unrolling the Codex Agent Loop_ — OpenAI](https://openai.com/index/unrolling-the-codex-agent-loop/)
  拆解 Coding Agent 的多轮工具调用循环、上下文膨胀与 Context Compaction（上下文压缩）、Prompt Caching 机制。用于第 3、4 课理解 Agent Loop 与注意力预算。
- [Guide: _A Practical Guide to Building Agents_ — OpenAI](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents)
  面向工程团队的通用 Agent 构建手册，涵盖何时需要 Agent、工具边界、安全护栏与单/多 Agent 编排。用于第 7 课的编排取舍判断。
- [Whitepaper: _Context Engineering: Sessions & Memory_ — Google / Kaggle (Kimberly Milam, Antonio Gulli)](https://www.kaggle.com/whitepaper-context-engineering-sessions-and-memory)
  系统区分短期 Session（Events + State）与长期 Memory，解释动态装配、裁剪与压缩上下文的工程方法。用于第 4、5 课的上下文与记忆分层。
- [Architecture Guide: _Choose a design pattern for your agentic AI system_ — Google Cloud Architecture Center](https://cloud.google.com/architecture/choose-design-pattern-agentic-ai-system)
  对比 Single Agent、Sequential（流水线）、Parallel（并行）与 Iterative Refinement 等架构模式的适用条件。用于第 7 课。
- Whitepaper: _The New SDLC With Vibe Coding_ — Addy Osmani, Shubham Saboo, Sokratis Kartakis (Google)
  区分原型探索阶段的 Vibe Coding 与生产交付的 Agentic Engineering，提出 `Agent = Model (10%) + Harness (90%)`。注：课程中引用其公开摘要与核心论点；后续引用原文具体段落前需再核对完整原文。
- [Project: _Pi (`pi-coding-agent`)_ — Mario Zechner](https://pi.dev)
  开源极简终端 Coding Agent Harness：仅保留 `read / write / edit / bash` 四个核心工具与不足千 token 的系统提示词，通过 TypeScript 扩展与 Skills 按需叠加能力。本课程全线作为自建与对照实验台。
- [Tutorial: _Pi Agent 双轨教程 · 实战上手 + 源码学习_ — dgzhuya.com](https://www.dgzhuya.com/)
  结合实战与源码剖析 Pi 的分层架构（`pi-ai` 多模型抽象、`pi-agent-core` 事件循环、`pi-tui` 终端渲染、`pi-coding-agent` 工具与扩展运行时），与本课程第 2–7 课高度契合。（注：本会话通过搜索摘要确认其主题与分层结构，未逐章拉取原文正文。）
- [Article: _The AI-Native SDLC Playbook_ — Anthropic](https://claude.com/resources/articles/the-ai-native-sdlc-playbook)
  学习者提供的参考文章，聚焦 AI-native 研发流程演进。**注：本会话未直接抓取并通读原文正文，课程仅作延伸链接保留，未将其作为具体事实论断的直接依据。**
- [Article: _Components of Agent Memory_ — Anthropic](https://www.anthropic.com/research/components-of-agent-memory)
  学习者提供的参考文章，聚焦 Agent 记忆系统组成。**注：本会话未直接抓取并通读原文正文，课程仅作延伸链接保留，未将其作为具体事实论断的直接依据。**

## Motivation and demonstrations

- [Case Study: _Harness Engineering: Leveraging Codex in an Agent-First World_ — OpenAI](https://openai.com/index/harness-engineering/)
  展示工程团队尝试由人掌舵（Steer）、Agent 执行（Execute）交付大规模软件产品的实战复盘。用于建立“人靠环境和闭环掌控项目”的直观目标感；属于特定团队条件下的激励性案例，不直接等价于所有存量业务仓库的通用结论。

## Gaps

- 目前缺少系统对比“极简裸机 Harness（Pi）vs 工业级成品 Harness（Codex / Antigravity）”的中文实操实验文档，本课程将在后续课次中通过对照实验逐步补齐。
