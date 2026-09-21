# Resources

## Primary references

- [C++ Core Guidelines: Resource management](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines.html#S-resource) — owner、RAII 与资源管理原则。
- [cppreference: std::shared_ptr](https://en.cppreference.com/w/cpp/memory/shared_ptr) — 控制块、自定义 deleter 与所有权语义。
- [cppreference: std::vector](https://en.cppreference.com/w/cpp/container/vector) — 扩容、元素搬迁和指针失效规则。

## Reading rule

示例中的 `hb*` 名称代表任意 C 风格 SDK。学习重点是资源分层、所有权账本和地址稳定性，而非某个厂商 API。
