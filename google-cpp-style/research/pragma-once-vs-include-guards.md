# `#pragma once` 与 include guards：Google 的规则过时了吗？

研究日期：2026-09-07

## 结论先行

`#pragma once` 不是“错误写法”，也很难简单称为“过时”或“不现代”。在只使用 GCC、Clang、MSVC 等主流工具链、文件系统布局受控的普通应用项目里，它通常是合理且更简洁的工程选择；微软甚至明确推荐新代码使用它。

但如果目标是**严格遵循当前 Google C++ Style Guide**，答案仍然是使用传统 `#ifndef` / `#define` include guard。Google 当前指南要求所有头文件使用 `#define` guard，并在 Windows 章节直接写明不要使用 `#pragma once`。这不是因为现代编译器不能优化传统 guard：GCC、Clang 和 MSVC 都有相应的 multiple-include optimization。Google 的选择主要是可移植性、语义确定性和大型代码库一致性，而不是编译速度。

因此，对本课程最准确的教学方式是：

- “Google 风格答案”继续使用 include guard；
- 同时注明 `#pragma once` 是主流编译器广泛支持的非标准扩展，在不要求 Google 风格或极致可移植性的项目中可以是更舒服的选择；
- 不把 include guard 描述成普遍意义上的“现代 C++ 最佳实践”，它是 Google 的保守工程规则之一。

## 1. Google 当前到底怎么规定？

当前官方指南的 [The `#define` Guard](https://google.github.io/styleguide/cppguide.html#The__define_Guard) 仍写明：所有头文件应使用 `#define` guard，名字应采用 `<PROJECT>_<PATH>_<FILE>_H_`，并以项目内完整路径保证唯一性。

指南的 [Windows Code](https://google.github.io/styleguide/cppguide.html#Windows_Code) 还直接要求不要使用 `#pragma once`，而要使用标准 Google include guards。与之相呼应，[Nonstandard Extensions](https://google.github.io/styleguide/cppguide.html#Nonstandard_Extensions) 把 `#pragma` 列为非标准扩展，并说明这类扩展会降低跨编译器、跨架构的可移植性，且即使目标编译器都支持，也可能存在细微的行为差异。

这份指南并不是一份被冻结在旧 C++ 时代的网页。当前版本的 [C++ Version](https://google.github.io/styleguide/cppguide.html#C++_Version) 明确以 C++20 为目标，并称其目标版本会积极推进。换言之，“坚持 include guard”可以质疑，但不能仅凭这一条规则推断整份指南早已无人维护。

### Git 历史能说明什么？

Google 的公开仓库中，`cppguide.html` 可查询到的最早提交是 2014-09-08 的 [3ed10fb](https://github.com/google/styleguide/commit/3ed10fb207c1a50a93bd7d8bcd800d4f7b6f619d)。该版本的[原始文件](https://raw.githubusercontent.com/google/styleguide/3ed10fb207c1a50a93bd7d8bcd800d4f7b6f619d/cppguide.html) 已经同时包含 “The `#define` Guard” 和 “Do not use `#pragma once`”。当前公开文件仍保留这两项要求。官方 [commits API](https://api.github.com/repos/google/styleguide/commits?path=cppguide.html&per_page=100) 则显示此后该文件持续更新。

谨慎解读：公开历史证明这条规则至少从 2014 年延续至今，却不能证明 Google 在 2026 年重新独立评审过这条具体规则，也不能揭示 Google 内部的完整讨论。因此它是“长期保留的当前政策”，但公开资料不足以把它说成“刚刚重新论证的技术结论”。

## 2. `#pragma once` 是 C++ 标准的一部分吗？

不是。当前 C++ 工作草案的 [`[cpp.pragma]`](https://eel.is/c++draft/cpp.pragma) 只规定 `#pragma` 会触发 implementation-defined（由实现定义）的行为，未知 pragma 会被忽略；标准没有赋予 `#pragma once` 跨实现一致的语义。

WG21 曾收到 2016 年的 [P0538R0：A Qualified Replacement for `#pragma once`](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2017/p0538r0.html)。该提案没有简单标准化现有 `#pragma once`，而是建议引入带标识符的 `#once`，理由正包括文件复制、符号链接、多个挂载点等情况下“同一个文件”的身份难以可靠定义。当前工作草案仍无该机制；据此可以判断该 R0 提案并未成为现行 C++ 标准。

“非标准”不等于“不常用”或“不可靠”。它意味着项目需要把行为保证建立在所支持的具体工具链与环境上，而不是建立在 ISO C++ 本身上。

## 3. 三大编译器官方资料怎么说？

### GCC

GCC 的当前预处理器手册把 wrapper `#ifndef` 称为防止重复包含的 [standard way](https://gcc.gnu.org/onlinedocs/cpp/Once-Only-Headers.html)，并明确说明 GCC 会记住符合模式的 guard：再次包含且控制宏仍已定义时，连文件都不会重新扫描。

GCC 的 [Alternatives to Wrapper `#ifndef`](https://gcc.gnu.org/onlinedocs/cpp/Alternatives-to-Wrapper-_0023ifndef.html) 承认支持 `#pragma once`，但称其不如 wrapper `#ifndef` 可移植，并建议新程序不要使用。GCC 的 [Multiple-Include Optimization](https://gcc.gnu.org/onlinedocs/cppinternals/Guard-Macros.html) 还给出传统 guard 获得快路径的具体结构要求，例如外层 guard 之外不能有有效 token 或普通 directive，开头应采用 `#ifndef FOO` 或直接的 `#if !defined FOO`。

所以在 GCC 上，“传统 guard 必然每次重新打开并慢很多”并不成立；符合惯用结构的 guard 已有专门优化。

### Clang

Clang 的官方 clang-tidy 当前提供 [`portability-avoid-pragma-once`](https://clang.llvm.org/extra/clang-tidy/checks/portability/avoid-pragma-once.html)：它建议用标准 include guards 替代 `#pragma once`，理由是后者虽然被现代编译器广泛支持，仍属于非标准扩展；老旧/专用编译器以及某些网络驱动器、复杂符号链接配置可能产生可移植性问题。

另一方面，Clang 的源码文档也证明它确实原生实现了两类机制。`HeaderSearch::ShouldEnterIncludeFile` 的[官方源码视图](https://clang.llvm.org/doxygen/HeaderSearch_8cpp_source.html) 将 `#pragma once` 明确列为 include-once 控制方式；[`MultipleIncludeOpt`](https://clang.llvm.org/doxygen/classclang_1_1MultipleIncludeOpt.html) 则是识别传统宏 guard 并执行 multiple-include optimization 的状态机。

因此，Clang 的立场不是“不支持 `#pragma once`”，而是“支持它，同时给需要高可移植性的项目提供避免它的检查”。

### MSVC

微软官方 [`#pragma once`](https://learn.microsoft.com/en-us/cpp/preprocessor/once?view=msvc-170) 文档明确推荐新代码使用该指令，理由是代码更少、更不分散注意力、不占用预处理器宏名，也不会发生 guard 宏名冲突。

同一页也明确说明：

- `#pragma once` 不属于 C++ 标准；
- 需要支持未实现它的编译器、保持现有代码一致，或存在文件系统别名/别名 include path 时，推荐传统 include guard；
- MSVC 也能识别标准形态的 include guard，并像 `#pragma once` 一样执行 multiple-include optimization；
- 两种机制一起使用没有收益。

这是一份很有价值的反例：在现代主流工具链中，确实存在权威厂商把 `#pragma once` 作为默认推荐。因此“旧式 guard 在所有现代项目里都更好”不是事实。

## 4. 实际权衡

| 维度 | `#pragma once` | include guard |
| --- | --- | --- |
| ISO C++ 保证 | 无；属于实现定义的 pragma | 使用标准预处理指令，语义由标准覆盖 |
| 主流编译器支持 | GCC、Clang、MSVC 均支持 | 普遍支持 |
| 可读性/书写成本 | 一行，意图直接 | 三处样板代码，重命名/复制时需维护宏名 |
| 名称冲突 | 无 guard 宏冲突 | 宏不唯一时可能误跳过另一个头文件 |
| 文件身份问题 | 编译器必须判断两个路径是否为“同一文件”；特殊文件系统布局可能棘手 | 由显式 guard 标识符决定，不依赖物理文件身份 |
| 构建性能 | 编译器可直接跳过已见文件 | GCC、Clang、MSVC 都能优化惯用 guard；通常不应假定存在显著劣势 |
| Google 风格合规 | 不合规 | 合规 |

传统 guard 也不是没有风险：宏名写错、复制头文件后忘记改名、两个头文件 guard 碰撞，都可能造成难诊断问题。Google 通过把项目名和完整项目路径编码进宏名来压低碰撞概率；工具自动生成 guard 也能减少人工错误。

`#pragma once` 的核心风险则不是今天的 GCC/Clang/MSVC 会突然“不认识”它，而是其正确性依赖实现如何识别文件身份。对普通本地源码树，这通常不是实际问题；对跨平台基础库、特殊/旧式编译器、生成或复制头文件、网络文件系统、符号链接和多挂载点环境，传统 guard 的显式身份更容易推理。

## 5. 对学习者和本课程的建议

如果练习题问“改成 Google C++ Style”，应写：

```cpp
#ifndef STELLARQUEST_GOOGLE_CPP_STYLE_WIDGET_H_
#define STELLARQUEST_GOOGLE_CPP_STYLE_WIDGET_H_

#include <string>

class Widget {
 public:
  std::string Name() const;
};

#endif  // STELLARQUEST_GOOGLE_CPP_STYLE_WIDGET_H_
```

如果你在制定自己的项目规范，可以按环境选择：

- 仅面向已知的现代 GCC/Clang/MSVC，源码树与文件系统受控：`#pragma once` 是合理选择，简洁性的收益真实存在。
- 发布通用库、支持未知/专用工具链，或文件别名环境复杂：include guard 更稳妥。
- 参与现有项目：优先遵循项目已有约定。一致性通常比在两种成熟方案间反复切换更有价值。
- 不要同时使用两者；MSVC 官方文档明确称这样没有收益。

最终判断：**在 Google 代码风格语境里，include guard 的确是正确答案；在一般现代 C++ 语境里，二者是有不同风险边界的工程选项，不能把 `#pragma once` 判成落后或错误，也不能把传统 guard 简化成纯粹的历史包袱。**

## 一手来源索引

- [Google C++ Style Guide：The `#define` Guard](https://google.github.io/styleguide/cppguide.html#The__define_Guard)
- [Google C++ Style Guide：Nonstandard Extensions](https://google.github.io/styleguide/cppguide.html#Nonstandard_Extensions)
- [Google C++ Style Guide：Windows Code](https://google.github.io/styleguide/cppguide.html#Windows_Code)
- [Google styleguide Git history API](https://api.github.com/repos/google/styleguide/commits?path=cppguide.html&per_page=100)
- [Google styleguide 最早公开的 `cppguide.html` 提交](https://github.com/google/styleguide/commit/3ed10fb207c1a50a93bd7d8bcd800d4f7b6f619d)
- [当前 C++ 工作草案：`[cpp.pragma]`](https://eel.is/c++draft/cpp.pragma)
- [WG21 P0538R0](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2017/p0538r0.html)
- [GCC：Once-Only Headers](https://gcc.gnu.org/onlinedocs/cpp/Once-Only-Headers.html)
- [GCC：Alternatives to Wrapper `#ifndef`](https://gcc.gnu.org/onlinedocs/cpp/Alternatives-to-Wrapper-_0023ifndef.html)
- [GCC：The Multiple-Include Optimization](https://gcc.gnu.org/onlinedocs/cppinternals/Guard-Macros.html)
- [Clang：`portability-avoid-pragma-once`](https://clang.llvm.org/extra/clang-tidy/checks/portability/avoid-pragma-once.html)
- [Clang：HeaderSearch implementation](https://clang.llvm.org/doxygen/HeaderSearch_8cpp_source.html)
- [Clang：MultipleIncludeOpt](https://clang.llvm.org/doxygen/classclang_1_1MultipleIncludeOpt.html)
- [MSVC：`once` pragma](https://learn.microsoft.com/en-us/cpp/preprocessor/once?view=msvc-170)
