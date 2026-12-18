# Optimization Intuition Glossary

Core bilingual (Chinese / English) terminology for continuous optimization, linear algebra, and 3D motion modeling. All lessons and exercises follow these canonical terms.

## Vectors & Geometry (向量与几何)

**Vector (向量)**:
A quantity represented by components in a chosen basis. A displacement is the difference between two points in the same frame. Its components are unchanged by shifting the origin.
_Avoid_: Array of numbers without geometric meaning, arrow-only mental model

**Norm / L2 Norm / Magnitude (模长 / 欧几里得范数)**:
The Euclidean length of a vector, computed as the square root of the sum of squared components: $\|\mathbf{v}\| = \sqrt{\sum v_i^2}$.
_Avoid_: Size, absolute value (when referring to vectors)

**Unit Vector / Normalized Vector (单位向量 / 归一化向量)**:
A vector scaled by dividing by its norm so that its length equals $1$, preserving pure direction ($\hat{\mathbf{u}} = \mathbf{u} / \|\mathbf{u}\|$ for $\mathbf{u} \neq \mathbf{0}$).
_Avoid_: Standard vector

**Dot Product / Inner Product (点积 / 内积)**:
An operation taking two vectors of the same dimension and returning a scalar equal to $\sum a_i b_i$, which geometrically equals $\|\mathbf{a}\|\|\mathbf{b}\|\cos\theta$.
_Avoid_: Vector multiplication (ambiguous with element-wise or cross product)

**Orthogonality (正交)**:
The condition $\mathbf{a} \cdot \mathbf{b} = 0$. For two nonzero vectors this means a right angle. A zero vector has no direction or defined angle.
_Avoid_: Unrelated, independent (linear independence is a weaker condition)

**Scalar Projection (标量投影)**:
The signed length of the shadow cast by vector $\mathbf{v}$ onto the direction of a unit vector $\hat{\mathbf{u}}$, computed as $\mathbf{v} \cdot \hat{\mathbf{u}}$ (positive when same-side, negative when opposite).
_Avoid_: Component (ambiguous between scalar and vector projection)

**Vector Projection (向量投影)**:
The vector along $\mathbf{u}$ representing the component of $\mathbf{v}$ parallel to $\mathbf{u}$: $\operatorname{proj}_{\mathbf{u}}(\mathbf{v}) = (\mathbf{v} \cdot \hat{\mathbf{u}})\hat{\mathbf{u}} = \frac{\mathbf{v} \cdot \mathbf{u}}{\mathbf{u} \cdot \mathbf{u}}\mathbf{u}$.
_Avoid_: Shadow vector

**Orthogonal Decomposition (正交分解)**:
Splitting a vector $\mathbf{v}$ uniquely into a component parallel to a nonzero reference vector $\mathbf{u}$ and a residual component perpendicular to $\mathbf{u}$: $\mathbf{v} = \mathbf{v}_{\parallel} + \mathbf{v}_{\perp}$, where $\mathbf{v}_{\perp} \cdot \mathbf{u} = 0$.
_Avoid_: Splitting a vector (too vague)

## Matrices & Directional Measurements (矩阵与方向测量)

**Matrix (矩阵) / Matrix Shape (矩阵形状)**:
A rectangular array of numbers. Its shape $m \times n$ gives the number of rows (行) first and columns (列) second.

**Column Vector (列向量)**:
A vector written as a single column of entries, with shape $n \times 1$ for $n$ components.

**Matrix–Vector Product (矩阵向量乘法)**:
For an $m \times n$ matrix $A$ and an $n$-component input $x$, the output $y = Ax$ has $m$ components. Each is the dot product of one row with $x$; it is a scalar projection when that row is a unit vector.

**Linear Combination (线性组合)**:
A sum of vectors each multiplied by a scalar. In $Ax$, the input components weight the columns of $A$; column $j$ is the output change for a unit increase in input $j$ alone.

**Orthonormal Directions (正交单位方向)**:
Unit vectors that are pairwise orthogonal. Their scalar projections give the coefficients for reconstructing the part of a vector that these directions can express.

**Reconstruction Coefficients (合成系数)**:
The weights in a linear combination of chosen directions that reproduces the original vector. For two nonparallel unit directions in a plane, the two scalar projections give these weights for every planar vector only if the directions are orthogonal.
_Avoid_: Treating every pair of directional readings as reconstruction coefficients

## Fitting (拟合)

**Parameter (参数) / Degree of Freedom (自由度)**:
A parameter controls a model prediction. Degrees of freedom count independent choices allowed by the constraints. In a line model $t\mathbf{u}$ with fixed nonzero direction, $t$ is the only free parameter.

**Residual (残差)**:
The discrepancy between an observation and its prediction. Lesson 01 uses observation minus prediction. Reversing the convention preserves squared error but reverses the residual vector.
_Avoid_: Measurement noise (a wrong model can also contribute)

**Squared Error (平方误差)**:
The squared Euclidean norm of a residual, in squared observation units. The objective in Lesson 01 is to minimize this number over the line parameter.
_Avoid_: Distance (the square root has the original units)
