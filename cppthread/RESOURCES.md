# C++ 线程生命周期 Resources

## Knowledge

- [C++ Working Draft: Multi-threaded executions and data races](https://eel.is/c++draft/basic.exec#intro.multithread)
  C++ 对“执行线程”的规范定义。用于区分线程对象与控制流。
- [C++ Working Draft: Class `std::thread`](https://eel.is/c++draft/thread.thread.class)
  `std::thread` 的构造、关联状态、`joinable()`、`join()`、`detach()` 与析构规则。课程的首要规范来源。
- [C++ Working Draft: `std::thread` destructor](https://eel.is/c++draft/thread.thread.destr)
  明确 joinable 的 `std::thread` 析构会调用 `std::terminate()`。用于析构安全课程。
- [C++ Working Draft: Class `std::jthread`](https://eel.is/c++draft/thread.jthread.class)
  `jthread` 析构、停止状态、`request_stop()`、`join()` 与 `detach()` 的规范语义。
- [WG21 P0660R10: Stop Token and Joining Thread](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2019/p0660r10.pdf)
  `std::jthread`、`stop_source` 和 `stop_token` 的标准提案。用于协作式停止课程。
- [ROS 2 Design: Managed nodes](https://design.ros2.org/articles/node_lifecycle.html)
  ROS 2 lifecycle 的状态和 transition 语义。用于把线程停止协议放回 activate/deactivate/cleanup/destruction 边界。

- [C++ Working Draft: Mutex requirements and classes](https://eel.is/c++draft/thread.mutex)
  mutex、lock_guard 与 unique_lock 的标准语义。用于共享状态与锁作用域课程。
- [C++ Working Draft: Noninterruptible `condition_variable_any` waits](https://eel.is/c++draft/thread.condvarany.wait)
  原有 wait(lock, pred) 的签名、返回类型和等待语义；用于对照新增的 stop_token 重载。
- [C++ Working Draft: Stop-aware `condition_variable_any` waits](https://eel.is/c++draft/thread.condvarany.intwait)
  C++20 的 stop_token 等待重载、注册停止唤醒、谓词返回值与锁后置条件。
- [C++ Working Draft: Condition variables](https://eel.is/c++draft/thread.condition)
  wait、predicate、notify_one、notify_all 与超时等待的标准语义。用于阻塞与唤醒课程。
- [C++ Working Draft: Data races](https://eel.is/c++draft/intro.races)
  数据竞争与未定义行为的规范定义。用于解释 mutex 为什么是正确性边界，而不只是性能工具。
## Optional case references

以下材料只用于把通用 C++ 线程规则映射到真实代码形态，不属于课程前置知识或必修目标。

## Project context

- [`pose_synth_node.cpp`](../../../src/pose_synth/src/pose_synth_node.cpp)
  当前 PoseSynth 的 jthread、stop_process_thread()、param_cv_ 定时等待与 node_reset() 路径。
- [`pose_synth.h`](../../../src/pose_synth/include/pose_synth/pose_synth.h)
  当前线程对象、condition variable、mutex 和共享数据的成员关系。
- [`ball_synth_node.cpp`](../../../src/ball_synth/src/ball_synth_node.cpp)
  当前 BallSynthNode 的 jthread、stop_process_thread() 与 param_cv_ 定时等待。
- [`ball_synth_node.hpp`](../../../src/ball_synth/include/ball_synth/ball_synth_node.hpp)
  当前线程 owner 与同步成员定义。

## Optional ecosystem context

ROS 2 材料只作为案例背景；课程不讲 ROS 2 lifecycle 状态机。

## Wisdom (Communities)

- [ROS Discourse](https://discourse.ros.org/)
  ROS 2 实践社区。用于验证 lifecycle 节点在真实部署中的关闭、重启和 executor 交互经验。

## Historical note
第 1–7 课引用的旧版 `PoseSynth`/`BallptSynth` 代码已与现有工作树不同；项目案例需按课次写作时点阅读，第 8 课按当前文件核对。

## Gaps

- 项目真实运行环境中的线程退出时延、阻塞点和 OOM 因果链尚无观测证据；课程只会把它们标为待验证假设。









