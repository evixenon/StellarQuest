# 能识别头文件的直接标准库依赖

用户在第 1 课改写中主动为 std::string 加入 string 头，证明已经理解 self-contained header 的核心：头文件应自己声明直接依赖。答案同时使用了 pragma once；后续应继续练习 Google 明确要求的基于完整路径的 define guard，并帮助区分“看起来更现代”与“当前 Google 风格要求”。

## Evidence

第 1 课提交的改写为 Widget 声明直接加入了 string 头。
