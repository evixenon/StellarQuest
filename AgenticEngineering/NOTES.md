# Working Notes: AgenticEngineering

## 学习者偏好与工具栈
- **目标场景**：从模糊的 User Story 出发，以最小的人类注意力代价获得最大化的项目掌控力，稳定交付准确、可用、可维护的代码。
- **学习方式**：工作流范式 + 动手自建 Harness 双线并进（先搭清晰框架定位问题发生在哪个环节，再结合真实场景迭代工作流）。
- **日常成品 IDE**：Codex、Antigravity（课程中作为成品 Harness 对照案例）。
- **实验与自建框架**：Pi (`pi-coding-agent`)——4 核心工具（`read` / `write` / `edit` / `bash`）、极短系统提示词、扩展优先。

## 暂定 7 课路线图（随学习反馈动态调整）
1. **0001**：Vibe Coding vs Agentic Engineering — 意图、边界与验收契约（已生成）
2. **0002**：Agent = Model + Harness — 把黑盒拆开看（已生成，附带 `labs/0002-harness-anatomy/`）
3. **0003**：拆解 Agent Loop — 为什么会越聊越蠢（已生成，附带 `labs/0003-context-rot/`）
4. **0004**：Context Engineering — 把注意力窗口当稀缺内存管（隔离 + 交接 Handoff）
5. **0005**：Memory 分层与仓库可读性基建 — 写好 `AGENTS.md` 与 Skills
6. **0006**：自动化验证闭环 — 最小注意力代价换最大掌控力
7. **0007**：编排与多 Agent 取舍 — 单 Agent、流水线与隔离并行（完成个人 v1 Harness）

## 练习与实验设计约束（来自学习者反馈）
- **练习必须附完整可读上下文**：涉及具体模块改造的练习，题面必须直接给出小段可读源码与真实数据结构，不让学习者对着未展示源码的模块名词凭空猜业务细节。
- **Pi 实验自带微型沙箱**：后续课次的 Pi 动手实验由课程直接提供开箱即用的小型练习目录（如 `labs/`），不要求学习者自己找小项目凑环境。
- **Pi 对照实验必须隔离到 `/tmp/` 目录**：涉及“无规则/空白环境”对照的 Pi 实验，指令必须引导学习者只把业务代码与单测拷贝到 `/tmp/` 独立目录并 `git init` 后再运行 `pi`，防止读取同目录 `AGENTS.sample.md`/`README.md` 或向上继承 `StellarQuest` 父目录的 `AGENTS.md` 造成上下文泄漏。
