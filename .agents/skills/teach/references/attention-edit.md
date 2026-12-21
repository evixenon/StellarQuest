# Attention & Craft Edit

Run this pass on the **rendered lesson** (live preview on port `8848`, dark and light themes) *after* comprehension and math checks pass. Your only job is subtraction, visual hierarchy, and removing friction—do not add new teaching scope.

Ask four questions from top to bottom and fix what fails directly:

1. **What is repeating itself?**
   - Delete summary tables, bullet recaps, or `<figcaption>` lines that merely restate what the diagram, formula, or adjacent paragraph already shows.
   - Cut "scope" paragraphs that belabor obvious common sense already stated in the setup (e.g., repeating that a 1D problem is 1D). Keep boundaries only where intuition fails or an omission causes real errors.
   - Prefer a crisp 2-line calculation check (with real boundary reminders inside the folded answer) over a redundant table restating finished definitions.

2. **What is stealing focus from the main subject?**
   - Keep formulas visually intact as one naturally spaced equation—let annotations sit quietly around it rather than stretching symbols into disconnected tiles or rainbow-colored text.
   - Give each formula or panel its own plain, nearby label instead of decorative prefixes or bundled "X and Y" headings.
   - When a paired explanation or multi-step derivation is used, align corresponding items or equals signs row by row so the reader never hunts across prose.

3. **What adds UI friction or passive obstruction?**
   - Simplify heavy widgets when a single question + reveal suffices; remove unnecessary choice buttons or manual toggle checkboxes for trivial predictions.
   - Remove native `title="..."` attributes and SVG `<title>` elements that pop up passive tooltips over content (preserve accessibility with `aria-label` / `aria-describedby`). Keep hover popups strictly for opt-in, toggleable [concept cards](materials/concept-cards.md).
   - Check every SVG and interactive readout for text overlaps, divider crossings, clipped labels, and baseline misalignment across both dark and light themes.

4. **What prerequisite can be lighter?**
   - Replace 1–2 sentence prerequisite `<details>` callouts with a minimal definition-only [concept card](materials/concept-cards.md) when no diagram or derivation is needed. Keep `<details>` callouts for multi-step derivations, diagrams, or external pointers.

## 真实反例对照

1. **交互实验导语写成界面说明书 / 凑元话语**
   - 改前：`这个实验验证一件事：保持运动向量 v 不变，只改变参考方向 u（取反或拉长），哪些数值会跟着变、哪些几何量纹丝不动？画布里金色箭头是 u，白色箭头是 v，右侧实时更新读数……`
   - 改后：`保持向量 v 不变，改变参考方向 u（取反或拉长），观察各数值与分解箭头的变化。`（直接说清控制什么、变什么、看什么；图上和界面一眼能看清的东西，不再用文字复述。）

2. **给一眼就懂的式子画大号公式解剖 / 塞多余展开式**
   - 改前：给 `v∥ = s û` 配 46 行公式解剖 SVG，并在定义与附录里反复塞入 `= [(v · u) / (u · u)] u`。
   - 改后：一句话说明是「带方向的标量投影：`v∥ = s û`」，配一个数值例子（`4.8 × (0.8, 0.6) = (3.84, 2.88) m/s`）；定义行只写 `v∥ = s û`。

3. **硬凑双栏「直觉 → 定义」**
   - 改前：为每个概念强行配两栏，左栏只是把右栏定义换种口语再复述一遍（如「直觉：把原箭头唯一拆成两段」→「定义：将任意向量唯一拆分为平行分量与正交分量之和」）。
   - 改后：只有确实存在生活或物理映射时才写直觉（如位移的球场起点、做功 `W = F · d`）；其余直接给干净、对齐的正式定义。

4. **定义只写边界不写本体**
   - 改前：`正交：仅当两向量都非零时等价于夹角 90°。`
   - 改后：`若两个同维向量 v, u 满足点积 v · u = 0，则称它们正交（记作 v ⊥ u）。当两向量均非零时，正交等价于夹角为 90°（彼此沿对方方向无投影分量）。`

## Return to the coordinator

Report concisely what was cut or tightened, any rendered overlap/alignment fixed, and any remaining viewport limitation (e.g., narrow-width sidebar overlap or mobile table scrolling).
