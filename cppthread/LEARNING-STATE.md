# C++ 线程生命周期与安全停机: Current Learning State

## Capabilities
| Capability and scope | Goal | Current assessment | Conditions / limits | Evidence |
| --- | --- | --- | --- | --- |
| 区分 `std::thread` 对象、执行流、`joinable()` 与 `join()` | learning | Unknown | 待学习与练习验证 | — |
| 辨析 `join()` 与 `detach()` 的生命周期及 UAF 风险 | learning | Unknown | 待学习与练习验证 | — |
| 设计协作式停止请求并区分“发出请求”与“线程已退出” | learning | Unknown | 待学习与练习验证 | — |
| 使用 `mutex`、RAII 锁与合适锁作用域防止数据竞争，并避免持锁 `join()` | learning | Unknown | 待学习与练习验证 | — |
| 结合 `unique_lock`、谓词与通知实现安全唤醒与停止退出 | learning | Unknown | 待学习与练习验证 | — |
| 组合完整 `std::thread` 启停/析构幂等协议 | learning | Unknown | 待学习与练习验证 | — |
| 正确使用 `std::jthread` 与 `std::stop_token` 并识别 `detach()` / 析构顺序陷阱 | learning | Unknown | 待学习与练习验证 | — |
| 在适当场景使用 `std::condition_variable_any` stop-aware `wait` 并判断其能力边界 | learning | Unknown | 待学习与练习验证 | — |
| 审计陌生 C++ 线程类并补齐完整安全停机协议 | learning | Unknown | 待实际代码审计练习验证 | — |

## Current gaps and next useful steps
- 本课程刚按新教学规范重写并重置记录；学习者可从第 1 课开始阅读并在完成练习后向教师反馈真实思路。
