# 将模糊需求改写为四件套任务契约（Lesson 0001 练习 B）

## Evidence
- Context/source: Lesson 0001 练习 B（2026-11-30 对话），学习者在已提供 [reference/hidden-decisions-checklist.html](../reference/hidden-decisions-checklist.html) 脚手架后提交作答。
- Learner response/action:
  > 练习B(其实我不知道你说的环境变量覆盖功能是指"用环境变量覆盖配置"还是"用配置覆盖环境变量", 但我就当成是前者来写)
  > ## Goal
  > 为配置加载器加上环境变量覆盖功能, 对指定的值使用环境变量
  > ## Context
  > src/config/load.ts
  > ## Constraints
  > - 用户环境变量与系统环境变量不同时, 优先使用用户环境变量
  > - 若指定了空值, 报错并提示正确用法
  > - 禁止明文打印或保存敏感信息
  > ## Done-When
  > - 现有的 npm test 命令全部通过
  > - 新增覆盖到 constraints 的功能测试和异常路径测试通过
- Conditions: 练习 B 虚构场景；已提供 6 维隐含决策速查表作为检索脚手架（未确认是否展开页面内核对清单）；未在真实仓库运行 Agent。

## Assessment
- Target: generalizable learning（将模糊需求转化为无歧义、可控修改边界的任务契约）
- Finding:
  - **已展现能力**：
    1. 能主动发现原始需求中的方向歧义（“环境变量覆盖配置” vs “配置覆盖环境变量”）并显性声明前提假设；
    2. 能完整使用 `Goal / Context / Constraints / Done-When` 四件套结构，并在 `Constraints` 中覆盖优先级、空值异常语义、敏感信息保护多个维度；
    3. 能在 `Done-When` 中绑定可执行测试命令（`npm test`）并明确要求功能测试与异常路径测试。
  - **观察到的 3 处缺口**：
    1. `Goal` 中“对指定的值使用环境变量”未钉死**允许覆盖的字段范围或命名映射规则**（例如前缀、嵌套字段映射），模型仍需自行发明环境变量名；
    2. `Constraints` 第一条写成“用户环境变量与系统环境变量不同时，优先使用用户环境变量”，混淆了操作系统层面在进程启动前已合并好的 `process.env`（应用代码无法区分来源）与应用层真正需要裁决的优先级冲突（**环境变量 vs 配置文件**）；
    3. `Constraints` 全部为功能行为约束，**缺少修改边界与非目标（Non-goals）**（如不改 `loadConfig()` 原签名、不新增第三方依赖、限制改动文件范围），无法阻断 Agent 顺手重构或越界改文件。
- Boundary: 仅基于一次虚构配置加载器书面练习；尚未观察到学习者在真实仓库中配合 Pi / Codex 实跑后的契约与 `git diff --stat`，也未评估练习 A（Vibe Coding vs Agentic Engineering 判别）。

## Teaching consequence
- 在 [LEARNING-STATE.md](../LEARNING-STATE.md) 中将“将模糊 User Story 改写为四件套任务契约”的能力更新为 `Demonstrated with support`，明确记录上述 3 处缺口。
- 对学习者提供具体反馈与针对性修补方向，邀请其任选：补全这 3 处缺口、带着这些注意点直接在 Pi 完成练习 C（真实任务对照），或推进到第 2 课。
