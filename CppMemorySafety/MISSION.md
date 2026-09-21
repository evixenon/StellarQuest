# Mission: 审计 C++ 与 C 风格 API 交界处的资源生命周期

## Why
能独立读懂并修正 C++ 调用 C 风格资源 API 时的生命周期问题，避免 leak、double-free 与 use-after-free。

## Success looks like
- 能区分 C++ 对象、资源描述符与描述符指向的底层资源
- 能沿调用链标出 owner、borrower、acquire、最后使用与 release
- 能判断浅拷贝之后清理责任是否真的完成交接
- 能识别 `shared_ptr` 真正共享所有权与“借用包装”的区别

## Constraints
- 代码均为独立教学案例，不依赖原项目源文件
- 按原对话中已经讲授且未被跳过的“课”组织
- 从具体案例抽取可迁移到其他 C API、句柄与异步调用的通用方法
- 不把基础 API 配对题单独扩成课程
