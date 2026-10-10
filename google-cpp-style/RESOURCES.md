# Google C++ 代码风格资源

## Knowledge

- [Google C++ Style Guide](https://google.github.io/styleguide/cppguide.html)
  Google 官方公开指南，也是本课程每条规则和例外的主要事实来源。Use for: 逐条核对规则、理由、示例与例外。
- [google/styleguide repository](https://github.com/google/styleguide)
  官方样式指南源码仓库，可查看 C++ 指南原文与变更历史。Use for: 追踪公开指南更新和核对原始文件。
- [Google Style Guides index](https://google.github.io/styleguide/)
  Google 官方风格指南入口，并说明 style 覆盖的不只是排版。Use for: 理解指南适用范围与来源。
- [cpplint](https://github.com/cpplint/cpplint)
  Google 官方索引推荐的社区维护检查器；只能覆盖部分规则，不能替代人工 review。Use for: 练习后进行自动化风格检查。
- [Clang-Format Style Options](https://clang.llvm.org/docs/ClangFormatStyleOptions.html)
  LLVM 官方 clang-format 配置参考。Use for: 了解 Google preset 能自动处理哪些格式问题。

## Wisdom (Communities)

- [C++ Questions on Stack Overflow](https://stackoverflow.com/questions/tagged/c%2b%2b)
  可检索实际项目中的 C++ 可读性与工具问题。Use for: 携带最小示例讨论具体规则应用。
- [r/cpp_questions](https://www.reddit.com/r/cpp_questions/)
  面向 C++ 学习者的问答社区。Use for: 比较不同项目风格及其工程取舍。

## Gaps

- 第 31–39 课主源：官方指南的 Namespaces、Internal Linkage、Self-contained Headers、Forward Declarations、Defining Functions in Header Files；2026-10-10 核对当前公开内容。前置声明区分自有与第三方实体；头文件函数定义区分可读性与单一定义规则，不把 inline 等同于性能保证。

- 尚未知道用户主要使用的 C++ 标准、编译器、IDE 和项目类型；工具配置课留待真实环境明确后扩展。
