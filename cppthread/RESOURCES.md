# C++ 线程生命周期与安全停机 Resources

## Knowledge

- [C++ Working Draft: Multi-threaded executions and data races](https://eel.is/c++draft/basic.exec#intro.multithread)
  C++ 对“执行线程”的规范定义。用于区分线程对象与实际执行流。
- [C++ Working Draft: Data races](https://eel.is/c++draft/intro.races)
  数据竞争与未定义行为（UB）的规范定义。用于理解 `mutex` 为何是正确性底线。
- [C++ Working Draft: Class `std::thread`](https://eel.is/c++draft/thread.thread.class)
  `std::thread` 的构造、关联状态、`joinable()`、`join()` 与 `detach()` 语义。课程核心参考。
- [C++ Working Draft: `std::thread` destructor](https://eel.is/c++draft/thread.thread.destr)
  明确仍处于 `joinable` 状态的 `std::thread` 析构时会调用 `std::terminate()`。
- [C++ Working Draft: Mutex requirements and classes](https://eel.is/c++draft/thread.mutex)
  `std::mutex`、`std::lock_guard` 与 `std::unique_lock` 的规范语义。
- [C++ Working Draft: Condition variables](https://eel.is/c++draft/thread.condition)
  `wait`、谓词、`notify_one`、`notify_all` 与超时等待的规范语义。
- [C++ Working Draft: Class `std::jthread`](https://eel.is/c++draft/thread.jthread.class)
  `std::jthread` 的析构、`stop_source`、`stop_token`、`request_stop()` 与 `join()` 规范语义。
- [WG21 P0660R10: Stop Token and Joining Thread](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2019/p0660r10.pdf)
  `std::jthread` 与 `std::stop_token` 的标准提案设计背景。
- [C++ Working Draft: Noninterruptible `condition_variable_any` waits](https://eel.is/c++draft/thread.condvarany.wait)
  原有的 `wait(lock, pred)` 重载，用于对照 stop-aware 重载。
- [C++ Working Draft: Stop-aware `condition_variable_any` waits](https://eel.is/c++draft/thread.condvarany.intwait)
  C++20 接收 `std::stop_token` 的等待重载、停止唤醒注册及返回值语义。
