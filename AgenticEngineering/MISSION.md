# Mission: 掌握 Agentic Engineering 工作范式并用 Pi 搭建个人 Harness

## Why
平时从一句模糊的 User Story（“我想要一个什么功能”）出发让 AI 写代码，很容易遇到意图理解偏差、改动范围失控、越聊越蠢、最后靠人肉逐行审 Diff 反而更累的问题。我希望掌握一套跨模型、跨工具的 Agentic Engineering 工作范式，并用极简的 `pi-coding-agent`（Pi）动手拆解和组装自己的个人 Harness，实现**以最小的人类注意力代价，获得最大化的项目掌控力与交付确定性**。

## Inspiring destination
- **7 课终局**：面对一条真实功能需求，能先用结构化契约锁定意图与修改边界、把仓库文档建成 Agent 可读的索引地图、用干净隔离的上下文推进任务、靠自动化测试与静态门禁替代逐行肉眼审查，并在 Pi 上运行一套属于自己的 v1 个人 Harness。
- **第 1 课局部收获**：先解决“一开口让 Agent 干活就跑偏、顺手乱改无关文件”的痛点，建立 Vibe Coding 与 Agentic Engineering 的边界判别，并用 `Goal / Context / Constraints / Done-When` 四件套契约跑通第一组对照实验。

## Success looks like
- 接到需求时能先判断该用 Vibe Coding 还是 Agentic Engineering，并在开工前写出无歧义的任务契约与明确的非目标（Non-goals）。
- 当 Agent 输出跑偏时，优先排查 Harness（规则、上下文、工具、验证门禁），而非盲目换模型。
- 能主动管理上下文预算（单任务单会话、调研与实现分离、上下文压缩与交接），识别 Context Rot 信号。
- 能把仓库约定与踩坑经验分层沉淀进 `AGENTS.md`、Skills 与自动化验证闭环（Test / Lint / Typecheck）。
- 能借助 Pi（`read / write / edit / bash`）亲手验证核心机制，并按自身工作流拼装可扩展的最小 Harness。

## Constraints
- 日常主力工具为 **Codex** 与 **Antigravity**（课程中用作工业级成品 Harness 对照实例）。
- 动手实验与自建底座使用 **Pi (`pi-coding-agent`)**（极简透明的裸机 Harness）。
- 采用“工作流范式 + Pi 自建 Harness”双线并进；不设僵化进度，根据上一课遇到的真实卡点动态微调下一课。

## Out of scope
- 绑定单一厂商界面操作或追逐最新模型跑分
- 脱离工程约束的“万能 Prompt 话术”收集
- 大规模多租户企业级 Agent 平台运维
