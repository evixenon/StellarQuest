# Material pattern: Toggleable concept cards (optional)

Use this pattern **only when** core terms recur across multiple sections/lessons, or when 1–2 sentence prerequisite definitions would otherwise clutter the prose or spawn needless `<details>` boxes. **Skip it** for one-off vocabulary or concepts that need a diagram/derivation (use a `<details>` callout instead).

Unlike banned passive `title="..."` / SVG `<title>` tooltips, concept cards are **explicitly marked, opt-in, and toggleable**.

## Design principles

- **Explicit triggers & persistent toggle.** Style links with a subtle dotted underline. Trigger hover preview after a short delay (`~220ms`) and expose a quiet `概念卡：开 / 关` toggle (persisted in `localStorage`). Even when hover is off, clicking a pure prerequisite card still opens it on demand.
- **Definition first, zero padding.** Always put **`定义`** (including formula) at the top of the card. Include `直觉` and `边界` only when they genuinely help—prerequisite refreshers should show **only `定义`**.
- **Unmistakable row alignment.** Wrap each label–content pair in its own row grid with `align-items: baseline` and subtle horizontal dividers between rows, so multi-line explanations never blur together.
- **Click-to-jump with return stack.** For concepts defined in the lesson, clicking the term (or `跳到定义 ↗`) scrolls smoothly to the definition row, pulses a brief highlight, pushes the previous scroll position and section label onto a stack, and shows a compact `← 返回 XX 节` button. Auto-collected section backlinks inside the card let the learner see where the concept is reused.
- **Smart positioning.** Open cards just above or below the trigger without covering it, clamp inside the viewport, close on `Escape` or scroll, and keep them open while the pointer moves onto the card.

## Verification

Test in a real browser (dark and light themes): hover opens without covering the term; click jumps cleanly and highlights the definition; `← 返回` restores the exact prior scroll position; turning `概念卡：关` suppresses hover popups while keeping click access; rows align on baseline with clear dividers.
