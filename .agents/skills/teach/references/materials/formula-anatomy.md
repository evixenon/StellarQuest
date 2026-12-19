# Material pattern: Formula anatomy (optional)

Use this pattern **only when** a formula combines multiple terms drawn from distinct geometric, physical, or code objects and readers would otherwise have to hunt across the page to map each symbol back to its source. **Skip it** for trivial single-step expressions or self-evident definitions.

## Design principles

- **Keep the formula whole and quiet.** Render the equation as one intact, naturally spaced string in uniform body text color (`var(--text)`). Never break terms apart into stretched tiles or paint individual symbols in competing rainbow colors.
- **Put color on the guides, not the glyphs.** Draw delicate underlines (`~2px`), small brackets, and thin elbow leader lines fanning cleanly above and below the equation. Match each guide's color to the corresponding stroke in the adjacent diagram so the link reads instantly.
- **Separate multiple formulas with local titles.** If two formulas share a card, place a short plain label (e.g., `位移公式`, `单位向量`) directly above each equation instead of a single decorative or combined title.
- **Keep annotations subordinate.** Use smaller, muted labels with brief emphasis on the concrete value or meaning (e.g., `水平步 3`, `蓝影 3×0.8 = 2.4`). Put secondary contrasts (like an unnormalized case) in a faint footer line separated by a hairline dashed divider.

## Verification

Open the rendered page in a real browser (dark and light themes). Check that:
- Every underline, bracket, and leader stem hugs its exact rendered symbol (measure actual text bounds if monospace fallback metrics shift).
- No leader lines cross, and no callout text collides with neighboring labels or panel dividers.
