# Optimization Intuition Resources

## Knowledge

- [GitHub: _Visualize-ML / Book4_Power-of-Matrix_ (《鸢尾花书：矩阵力量》)](https://github.com/Visualize-ML/Book4_Power-of-Matrix)
  第一课可按主题查阅[第1章《向量》](https://github.com/Visualize-ML/Book4_Power-of-Matrix/blob/main/Book4_Ch01_向量__矩阵力量__从加减乘除到机器学习.pdf)、[第2章《向量运算》](https://github.com/Visualize-ML/Book4_Power-of-Matrix/blob/main/Book4_Ch02_向量运算__矩阵力量__从加减乘除到机器学习.pdf)、[第3章《向量范数》](https://github.com/Visualize-ML/Book4_Power-of-Matrix/blob/main/Book4_Ch03_向量范数__矩阵力量__从加减乘除到机器学习.pdf)、[第9章《正交投影》](https://github.com/Visualize-ML/Book4_Power-of-Matrix/blob/main/Book4_Ch09_正交投影__矩阵力量__从加减乘除到机器学习.pdf)。后续矩阵学习可接第 4 章《矩阵》。已核对作者仓库的 PDF 文件名与 `Book4_ChXX_Python_Codes` 目录，未核验章内页码或运行配套代码。
  - 第二课直接读[第 5 章《矩阵乘法》§5.4 矩阵乘向量：线性方程组](https://raw.githubusercontent.com/Visualize-ML/Book4_Power-of-Matrix/main/Book4_Ch05_矩阵乘法__矩阵力量__从加减乘除到机器学习.pdf#page=13)。已核验作者草稿 PDF 第 13–15 页：先看第 14 页图 13 的输入输出形状，再看第 15 页图 14 和式 (38)–(40) 的列加权展开。把书中的 `b` 当作本课输出 `y`，给定 `x` 做正向计算。跳过第 14 页“解的个数”：一般长方阵不能从某个方程有唯一解推出矩阵可逆。纸书页码未核验。
- Georgia Tech · _Interactive Linear Algebra_ — [§6.3 Orthogonal Projection](https://textbooks.math.gatech.edu/ila/projections.html) 与 [§6.5 The Method of Least Squares](https://textbooks.math.gatech.edu/ila/least-squares.html)
  第一课用 §6.3 的直线投影推导解释为什么残差垂直于投影方向、投影点距离最近。§6.5 将最近点问题推广到矩阵的列空间，说明线性最小二乘如何使残差平方和最小。
  - 第二课先看 §2.3.1 的[逐行乘法](https://textbooks.math.gatech.edu/ila/matrix-equations.html#matrixeq-row-column)，再对照[按列定义](https://textbooks.math.gatech.edu/ila/matrix-equations.html#matrixeq-defn-Ax1)和 [§3.3 的单位步](https://textbooks.math.gatech.edu/ila/linear-transformations.html#linear-trans-pick-columns)。`m × n` 矩阵的每行与输入点积得到一个输出，只有单位行才直接给出有符号投影长度。第 `j` 列是只让第 `j` 个输入走一步时的整组输出 `Aeⱼ`；用 `xⱼ` 加权各列合成的是 `Ax`，不是原位移 `x`。
  - 判断读数能否还原位移，查 §6.4.1 的[投影公式](https://textbooks.math.gatech.edu/ila/orthogonal-sets.html#projection-formula)与[坐标公式](https://textbooks.math.gatech.edu/ila/orthogonal-sets.html#bluebox-93)。沿互相垂直的单位方向，用读数乘回各方向再相加，得到的是投影；只有原位移能由这些方向合成时才还原它。
  - 本课推论（非教材原例）：对平面内两条单位方向，若 `x = a u + b v`，则 `u·x = a + b(u·v)`。两轴一起倾斜不妨碍读数当坐标，关键是彼此垂直；不垂直时另一方向也会贡献读数。若两行都是 `u`，给 `x` 加上任意垂直于 `u` 的位移，两次读数都不变。用这组对照即可，不必提前讲逆矩阵或秩。
- NumPy 官方文档 — [`numpy.dot`](https://numpy.org/doc/stable/reference/generated/numpy.dot.html) 与 [`numpy.linalg.norm`](https://numpy.org/doc/stable/reference/generated/numpy.linalg.norm.html)
  第一课对一维实数组用 `@` 求点积，可与 `dot` 的结果互相核对。对形状为 `(N, 3)` 的位移数组，`norm(..., axis=1, keepdims=True)` 逐行求欧氏长度，保留 `(N, 1)` 形状以便广播相除。文档站返回 HTTP 403，用法已通过 NumPy 官方源码中的 [dot 文档](https://github.com/numpy/numpy/blob/main/numpy/_core/multiarray.py) 和 [norm 文档](https://github.com/numpy/numpy/blob/main/numpy/linalg/_linalg.py) 核对。
  - 第二课已直接核验 [`numpy.matmul` · Notes / Examples](https://numpy.org/doc/stable/reference/generated/numpy.matmul.html)。对 `ndarray`，`A @ x` 等价于 `np.matmul(A, x)`。右侧 `(n,)` 临时按 `(n, 1)` 相乘，随后去掉补上的轴，故 `(m, n) @ (n,) → (m,)`；显式传 `(n, 1)` 则保留 `(m, 1)`。用非方阵对照输出长度与行数。
- Eigen 3.4 官方文档 — [`MatrixBase::dot()`](https://libeigen.gitlab.io/eigen/docs-3.4/classEigen_1_1MatrixBase.html#a7b43194239d11dd6579517098303e08b) 与 [`MatrixBase::normalized()`](https://libeigen.gitlab.io/eigen/docs-3.4/classEigen_1_1MatrixBase.html#a5cf2fd4c57e59604fd4116158fd34308)
  第一课 C++ 实验先检查 `norm()`，再除以长度得到单位方向，用 `dot()` 求有符号标量投影。若 `norm() == 0`，`normalized()` 返回输入的副本，无法得到单位方向。
  - 第二课 C++ 对照：[矩阵向量乘法](https://libeigen.gitlab.io/eigen/docs-3.4/group__TutorialMatrixArithmetic.html#TutorialArithmeticMatrixMul)与[列和行](https://libeigen.gitlab.io/eigen/docs-3.4/group__TutorialBlockOperations.html#TutorialBlockOperationsSyntaxColumnRows)。Eigen 的 `Matrix` 乘列向量用 `A * x`；`A.col(j)` 是从 0 编号的列块表达式。两列时可与 `x(0) * A.col(0) + x(1) * A.col(1)` 对照，不要把 `col(0)` 当成第一行传感器的方向。
- [GitHub: _Visualize-ML / Book3_Elements-of-Mathematics_ (《鸢尾花书：数学要素》)](https://github.com/Visualize-ML/Book3_Elements-of-Mathematics)
  Visual foundation covering geometry, calculus, and optimization intuition with Python examples. Use for: Stage 2 calculus/chain rule and Stage 3 optimization geometry supplements.
- [Ceres Solver Documentation: Non-linear Least Squares Tutorial](http://ceres-solver.org/nnls_tutorial.html)
  Primary engineering reference for C++ nonlinear least squares, residual blocks, analytic vs automatic differentiation, robust loss functions, and Levenberg-Marquardt. Use for: Stage 3 & Stage 4 mapping from Python prototypes to C++ engineering (not yet inspected per-chapter for Lesson 0001).

## Motivation and demonstrations

- [3Blue1Brown — _Dot products and duality_ · Geometric Interpretation](https://www.3blue1brown.com/lessons/dot-products/#geometric-interpretation)
  第一课投影实验后，利用官网图解判断两个非零向量的点积何时为正、零或负。沿单位方向投影时，点积就是有符号投影长度。已核验网页图文，未核验视频时间点。
  - 第二课开场接同页 [Unit Vector](https://www.3blue1brown.com/lessons/dot-products/#unit-vector)。斜数轴上的输出是一个数，不是平面中的投影向量。观察两个输入单位步分别读出单位方向的两个分量，得到 `1 × 2` 的一行；把多把尺的行叠起来是本课的下一步。
- [3Blue1Brown — _Linear transformations and matrices_ · Matrices](https://www.3blue1brown.com/lessons/linear-transformations/#matrices)
  第二课按列合成后的首选图解。跟踪输入 `(-1, 2)`，看两个单位步各自落在哪里，再用 `-1` 和 `2` 合成落点；接着做页面的预测题。只看这一节：它演示如何从输入得到输出，不说明输出读数能否直接还原输入。已核验官网图文和题面，未核验视频时间点。
