# Optimization Intuition Resources

## Knowledge

- [GitHub: _Visualize-ML / Book4_Power-of-Matrix_ (《鸢尾花书：矩阵力量》)](https://github.com/Visualize-ML/Book4_Power-of-Matrix)
  第一课可按主题查阅[第1章《向量》](https://github.com/Visualize-ML/Book4_Power-of-Matrix/blob/main/Book4_Ch01_向量__矩阵力量__从加减乘除到机器学习.pdf)、[第2章《向量运算》](https://github.com/Visualize-ML/Book4_Power-of-Matrix/blob/main/Book4_Ch02_向量运算__矩阵力量__从加减乘除到机器学习.pdf)、[第3章《向量范数》](https://github.com/Visualize-ML/Book4_Power-of-Matrix/blob/main/Book4_Ch03_向量范数__矩阵力量__从加减乘除到机器学习.pdf)、[第9章《正交投影》](https://github.com/Visualize-ML/Book4_Power-of-Matrix/blob/main/Book4_Ch09_正交投影__矩阵力量__从加减乘除到机器学习.pdf)。后续矩阵学习可接第 4 章《矩阵》。已核对作者仓库的 PDF 文件名与 `Book4_ChXX_Python_Codes` 目录，未核验章内页码或运行配套代码。
- Georgia Tech · _Interactive Linear Algebra_ — [§6.3 Orthogonal Projection](https://textbooks.math.gatech.edu/ila/projections.html) 与 [§6.5 The Method of Least Squares](https://textbooks.math.gatech.edu/ila/least-squares.html)
  第一课用 §6.3 的直线投影推导解释为什么残差垂直于投影方向、投影点距离最近。§6.5 将最近点问题推广到矩阵的列空间，说明线性最小二乘如何使残差平方和最小。
- NumPy 官方文档 — [`numpy.dot`](https://numpy.org/doc/stable/reference/generated/numpy.dot.html) 与 [`numpy.linalg.norm`](https://numpy.org/doc/stable/reference/generated/numpy.linalg.norm.html)
  第一课对一维实数组用 `@` 求点积，可与 `dot` 的结果互相核对。对形状为 `(N, 3)` 的位移数组，`norm(..., axis=1, keepdims=True)` 逐行求欧氏长度，保留 `(N, 1)` 形状以便广播相除。文档站返回 HTTP 403，用法已通过 NumPy 官方源码中的 [dot 文档](https://github.com/numpy/numpy/blob/main/numpy/_core/multiarray.py) 和 [norm 文档](https://github.com/numpy/numpy/blob/main/numpy/linalg/_linalg.py) 核对。
- Eigen 3.4 官方文档 — [`MatrixBase::dot()`](https://libeigen.gitlab.io/eigen/docs-3.4/classEigen_1_1MatrixBase.html#a7b43194239d11dd6579517098303e08b) 与 [`MatrixBase::normalized()`](https://libeigen.gitlab.io/eigen/docs-3.4/classEigen_1_1MatrixBase.html#a5cf2fd4c57e59604fd4116158fd34308)
  第一课 C++ 实验先检查 `norm()`，再除以长度得到单位方向，用 `dot()` 求有符号标量投影。若 `norm() == 0`，`normalized()` 返回输入的副本，无法得到单位方向。
- [GitHub: _Visualize-ML / Book3_Elements-of-Mathematics_ (《鸢尾花书：数学要素》)](https://github.com/Visualize-ML/Book3_Elements-of-Mathematics)
  Visual foundation covering geometry, calculus, and optimization intuition with Python examples. Use for: Stage 2 calculus/chain rule and Stage 3 optimization geometry supplements.
- [Ceres Solver Documentation: Non-linear Least Squares Tutorial](http://ceres-solver.org/nnls_tutorial.html)
  Primary engineering reference for C++ nonlinear least squares, residual blocks, analytic vs automatic differentiation, robust loss functions, and Levenberg-Marquardt. Use for: Stage 3 & Stage 4 mapping from Python prototypes to C++ engineering (not yet inspected per-chapter for Lesson 0001).

## Motivation and demonstrations

- [3Blue1Brown — _Dot products and duality_ · Geometric Interpretation](https://www.3blue1brown.com/lessons/dot-products/#geometric-interpretation)
  第一课投影实验后，利用官网图解判断两个非零向量的点积何时为正、零或负。沿单位方向投影时，点积就是有符号投影长度。已核验网页图文，未核验视频时间点。
