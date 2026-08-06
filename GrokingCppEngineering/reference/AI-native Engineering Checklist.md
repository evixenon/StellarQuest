# AI-Native 软件开发体系 Review Checklist

请以 Senior Software Architect + AI Agent Workflow Designer 的视角，审查当前项目体系。

目标：

* 判断当前 spec-driven + issue-driven + agent-driven 开发流程是否存在结构性问题。
* 找出未来项目规模扩大后可能出现的维护、知识丢失、agent 失控风险。
* 提出可执行的改进建议。

---

# 1. 项目知识管理（Project Knowledge）

## Context / Memory 结构

检查：

* [ ] 是否存在明确的长期知识目录？
* [ ] 是否区分：

  * 稳定知识（长期有效）
  * 临时信息（issue/debug/session）
* [ ] 是否避免所有信息都堆积到单一 context 文件？

建议关注：

长期知识应该包括：

* architecture decisions
* module responsibilities
* domain rules
* system invariants
* important constraints

临时知识应该包括：

* 当前 issue 状态
* debug log
* experiment results
* temporary workaround

风险：

如果长期 context 不断追加：

* 旧规则无法删除
* 新旧设计冲突
* agent 获取错误信息

会导致 context entropy。

---

# 2. Spec-driven Development

检查 spec.md：

* [ ] 是否定义明确目标？
* [ ] 是否定义非目标（明确不做什么）？
* [ ] 是否包含验收标准？
* [ ] 是否包含技术约束？
* [ ] 是否包含风险？

推荐结构：

```
Feature Spec

## Goal

## Background

## Requirements

## Non-goals

## Constraints

## Acceptance Criteria

## Technical Notes

## Risks
```

---

# 3. Issue 拆分质量

检查 issue：

* [ ] 一个 issue 是否代表一个可验证变化？
* [ ] 是否可以独立测试？
* [ ] 是否避免一个 issue 修改过多模块？
* [ ] 是否有明确完成条件？

推荐：

```
Issue

Goal:
...

Changes:
...

Acceptance:
...

Tests:
...

Affected Modules:
...
```

---

# 4. Agent 输出质量

检查 agent 完成任务后的报告。

不要只记录：

"implemented xxx"

建议固定格式：

```
## Change
修改了什么？

## Reason
为什么采用这个方案？

## Design Decision
是否产生新的设计决定？

## Invariants
哪些规则必须保持？

## Tests
增加/修改了什么测试？

## Risks
还有什么已知风险？

## Follow-up
未来可能需要什么？
```

重点：

其中：

* Design Decision
* Invariants

应该进入长期知识库。

---

# 5. Architecture Decision Record (ADR)

检查：

重要设计变化是否记录。

例如：

* 替换算法
* 修改通信模型
* 改变模块边界
* 引入新的状态管理方式

建议：

```
docs/adr/

ADR-001.md
ADR-002.md
...
```

格式：

```
# Decision

## Context

为什么需要变化？

## Decision

采用什么方案？

## Consequences

优点和缺点？

## Alternatives

考虑过哪些方案？
```

---

# 6. Domain Knowledge 沉淀

检查：

领域规则是否从代码中抽离。

例如：

不要只存在：

```python
size = diagonal / sqrt(2)
```

应该记录：

```
视觉检测规则：

bbox size 使用对角线计算。
角点半边长需要除以 sqrt(2)。

原因：
...
```

适合保存：

```
docs/domain/
```

尤其适用于：

* 机器人
* 控制系统
* 工业软件
* 算法系统

---

# 7. Test-driven Agent Workflow

检查：

Agent 是否遵守：

```
Issue
 ↓
Test Definition
 ↓
Implementation
 ↓
Test Execution
 ↓
Review
```

而不是：

```
写代码
 ↓
补测试
```

检查：

* [ ] 新功能是否有测试？
* [ ] Bug 修复是否增加 regression test？
* [ ] 测试是否覆盖失败模式？
* [ ] 是否有 hardware mock / simulation layer？

---

# 8. Review Agent

建议增加独立 Review 阶段：

当前：

```
Implementation Agent
        |
        v
Tests
```

推荐：

```
Implementation Agent
        |
        v
Tests
        |
        v
Review Agent
```

Review Agent 检查：

* architecture consistency
* security
* concurrency
* error handling
* maintainability
* spec compliance

---

# 9. Git Workflow

检查：

Git 是否成为事实来源。

建议：

Git 保存：

* spec
* issue
* code
* tests
* ADR
* documentation

每个重要变化：

应该可以通过 Git history 回溯：

```
为什么改？
谁决定？
影响什么？
测试是什么？
```

---

# 10. Agent 长期维护能力

检查：

项目增长后：

* 新 agent 是否能快速理解项目？
* 是否需要人工大量解释？
* 是否存在重复踩坑？

测试方法：

创建一个新的 agent：

给它：

* repository
* context
* spec

然后观察：

它是否可以：

* 正确理解架构
* 找到相关模块
* 遵守已有设计规则
* 避免历史错误

---

# 11. Context 自动维护建议

考虑增加：

Knowledge Maintainer Agent

输入：

* git diff
* issue
* agent summary
* test result

输出：

自动更新：

```
docs/
context/
ADR/
domain rules
```

目标：

把：

Session Intelligence

转换成：

Repository Intelligence。

---

# 12. 特别针对机器人/控制系统检查

对于机械臂等系统，额外检查：

## Safety Invariants

是否明确：

* emergency stop 优先级
* motion command 约束
* timeout 行为
* retry 行为
* state transition rules

## Hardware Boundary

是否隔离：

```
UI
 |
Application Logic
 |
Control Layer
 |
Hardware Communication
```

避免：

UI 直接控制硬件。

## Simulation/Test

是否有：

* mock server
* simulated robot
* offline test mode

避免每次测试依赖真实硬件。

---

# 最终评估输出

请输出：

## A. 当前体系评分

范围：

0-10

分别评价：

* Spec quality
* Issue quality
* Agent workflow
* Knowledge management
* Testing
* Documentation
* Scalability

## B. 最大风险 Top 5

格式：

```
Risk:
Impact:
Probability:
Recommendation:
```

## C. 最值得优先改进的 3 件事

要求：

* 不要泛泛建议
* 给出具体文件/流程级修改

## D. 判断当前体系是否适合长期 AI Agent 开发

回答：

* 当前规模
* 10 倍规模
* 100 倍规模

分别有什么问题。
