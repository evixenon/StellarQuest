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
   - Align paired explanations (e.g., intuition ↔ definition) row by row so the reader never hunts between two separate paragraphs.

3. **What adds UI friction or passive obstruction?**
   - Simplify heavy widgets when a single question + reveal suffices; remove unnecessary choice buttons or manual toggle checkboxes for trivial predictions.
   - Remove native `title="..."` attributes and SVG `<title>` elements that pop up passive tooltips over content (preserve accessibility with `aria-label` / `aria-describedby`). Keep hover popups strictly for opt-in, toggleable [concept cards](materials/concept-cards.md).
   - Check every SVG and interactive readout for text overlaps, divider crossings, clipped labels, and baseline misalignment across both dark and light themes.

4. **What prerequisite can be lighter?**
   - Replace 1–2 sentence prerequisite `<details>` callouts with a minimal definition-only [concept card](materials/concept-cards.md) when no diagram or derivation is needed. Keep `<details>` callouts for multi-step derivations, diagrams, or external pointers.

## Return to the coordinator

Report concisely what was cut or tightened, any rendered overlap/alignment fixed, and any remaining viewport limitation (e.g., narrow-width sidebar overlap or mobile table scrolling).
