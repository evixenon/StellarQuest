# Baseline Diagnostic: Calculus, Linear Algebra, and Optimization Prerequisites

## Evidence
- Context/source: Initial 5-question baseline diagnostic in conversation prior to Lesson 0001 authoring.
- Learner response/action:
  - Q1 (Derivatives & partial derivatives): "导数是什么?(开玩笑的) 但我真的一点都不记得怎么求解了, 也不记得偏导数是什么."
  - Q2 (Chain rule): "忘了"
  - Q3 (Dot product): "我知道 dot product, 大概还记得怎么算. 点积的物理含义大概是正交方向吧, 怎么个交法忘了"
  - Q4 (Matrix multiplication & `y = Ax`): "不行, 不过我知道投影这个东西, 我看过3B1B的视频. 矩阵乘法倒记得点"
  - Q5 (Inverse matrix, orthogonal/rotation matrix, eigenvalues/eigenvectors, SVD): "2" (selected option ②: remembers the names only, forgot meanings).
- Conditions: Independent self-report without external lookup or calculation prompts.

## Assessment
- Target: Generalizable mathematical models (calculus + linear algebra prerequisites for numerical optimization).
- Finding:
  - **Derivatives & partial derivatives**: Observed gap / self-reported forgotten (cannot currently compute simple quadratic derivatives or interpret partial derivatives).
  - **Chain rule**: Observed gap / self-reported forgotten.
  - **Dot product**: Self-reported partial recall of algebraic computation and English term `dot product`, plus vague association with orthogonality, but geometric model (angle, projection, orthogonality test) is forgotten/unverified.
  - **Matrix transformations (`y = Ax`) & projection**: Recognizes the term "projection" (exposed via 3B1B) and remembers basic matrix multiplication mechanics, but cannot interpret `y = Ax` geometrically (gap).
  - **Inverse, orthogonal/rotation matrices, eigenvalues/eigenvectors, SVD**: Self-reported term recognition only; functional and geometric models forgotten.
- Boundary: Self-report covers recall of core school concepts only; no worked calculation or novel judgment task has been observed yet.

## Teaching consequence
- Start Stage 1 from foundational math muscle recovery rather than jumping straight into Jacobians or Levenberg-Marquardt.
- Lesson 0001 (`0001-vectors-dot-product-projection.html`) must rebuild **Vectors, Dot Product, and Projection** from scratch with zero reliance on derivatives, matrices, or cross products, verifying both geometric intuition and algebraic computation.
- Linked state: [LEARNING-STATE.md](../LEARNING-STATE.md).
