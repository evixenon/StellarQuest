# Lesson Record

Updated: 2026-11-25

本文件记录课程页面与修订状态。它与 `learning-records/` 分开维护：页面存在或读过一遍，不代表已形成可迁移的能力。

| Lesson | Topic | State | Next check |
|---|---|---|---|
| [0001](lessons/0001-thread-object-vs-execution.html) | 线程对象、执行流、`joinable()` 与 `join()` | Rewritten; awaiting study | 区分“线程函数已返回”与 `joinable()` 状态 |
| [0002](lessons/0002-join-vs-detach.html) | `join()` vs `detach()` 与状态转换 | Rewritten; awaiting study | 判断 `detach()` 后清理成员数据的 UAF 风险 |
| [0003](lessons/0003-stop-request-is-cooperation.html) | 协作式停止请求与观察点 | Rewritten; awaiting study | 区分“发出停止请求”与“线程已退出” |
| [0004](lessons/0004-mutex-protects-shared-state.html) | `mutex`、数据竞争、RAII、析构协议与持锁风险 | Rewritten; awaiting study | 识别未加锁路径与持锁 `join()` 死锁 |
| [0005](lessons/0005-condition-variable-wakeup.html) | `condition_variable`、`unique_lock`、谓词与唤醒 | Rewritten; awaiting study | 解释 `wait` 解锁-睡眠-重锁机制及虚假唤醒 |
| [0006](lessons/0006-complete-std-thread-stop-protocol.html) | 组合完整的 `std::thread` 幂等停机协议 | Rewritten; awaiting study | 独立重排启停与清理顺序 |
| [0007](lessons/0007-jthread-automatic-cleanup-needs-cooperation.html) | `std::jthread`、`stop_token` 与协作前提 | Rewritten; awaiting study | 判断不查 token 与误调 `detach()` 的后果 |
| [0008](lessons/0008-stop-aware-condition-wait.html) | `condition_variable_any` stop-aware `wait` | Rewritten; awaiting study | 区分返回值 `bool` 与停止状态检查 |
| [0009](lessons/0009-jthread-destructor-vs-explicit-join.html) | `jthread` 析构、成员声明顺序与显式 `join()` | Rewritten; awaiting study | 识别成员声明顺序反转导致的析构期 UAF |
| [0010](lessons/0010-stop-aware-wait-boundaries.html) | stop-aware wait 的能力边界与停止响应时间 | Rewritten; awaiting study | 区分可被 token 唤醒的等待与 `sleep_for` / 阻塞 I/O |
| [0011](lessons/0011-reconstruct-thread-stop-protocol.html) | 综合实战：审计陌生 C++ 线程类的停机协议 | Rewritten; awaiting study | 沿 6 步审计法定位陌生代码漏洞并补齐协议 |

## Next teaching action

课程已按新版 `teach` 理念与“小白版 + 专业版”两层表述法完成重写并重置进度。等待学习者从第 1 课开始学习并在完成练习后给出反馈。

## Record policy

- `LESSONS.md` 只记录课程内容清单与审校状态。
- `learning-records/*.md` 只在学习者实际作答、解释推理、暴露误解或确认已有知识时创建。
- “看懂了 / 继续下一课”允许继续推进，但不会把未验证的理解记作已掌握。
