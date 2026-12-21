# Read the lesson as a learner

Work read-only from the learner's goal, supported starting abilities, uncertainties, permitted aids and the material they will see. Keep author notes, explanations and proposed fixes out of the first reading. Report what you actually inspected. A simulated reading identifies risks and cannot establish how a particular person will respond.

## First reading in order

Open the rendered material when available. Read sentence by sentence, including captions, graphs, code comments, controls and instructions in the order a learner meets them. Keep optional answers closed. When reading HTML source directly, do **not** read the raw file straight through—first read a stripped visible-only view (with `<details>` and `<script>` removed) for the entire first pass before opening the full source, because seeing folded answers or implementation code in the same context causes hindsight bias and masks literal ambiguities. Flag any limits on judging layout or interaction.

Read the main path with optional help closed **for narrative coherence and structural fit first** (before exhaustive arithmetic/code checking—do not reduce the review to a calculator pass). At each change of topic, can you tell what you gained and why the next question matters? Flag any abrupt, unmotivated question, any formula or card format forced onto content that doesn't fit (e.g., stuffing a check into a definition row), or the first place you have to guess, search, hold several disconnected details, decipher an ambiguous pronoun (e.g., "this step"), or reread a repeated transition. Note where an abstract formula or analogy leaves the concrete-to-abstract link implicit, or where a general concept is introduced only through a special case. Leave purely visual trimming, tooltip removal, and hierarchy polish to the [attention edit](attention-edit.md) pass.

## Probe the consequential steps

- At a key inference, cover the result. Name the last supported fact, attempt the next step and point to the sentence, example or diagram that licenses it. Record the first missing link. A later answer cannot supply it retroactively. Limit this close check to decisions needed downstream or likely to produce a false rule.
- Run an explicit **literal-disambiguation check** before relying on later text, answers, or code: list and test each visible **UI control/button label, action verb (e.g., “flip” / `翻转`—horizontal, vertical, or `u → −u`?), bare symbol or subscript (e.g., `arg min` without variable, “dot product” without operands), and unstated premise (origin, units, `Δt > 0`, vector vs length)**. If more than one valid literal reading exists using only what is visible up to that point, flag it as a required fix instead of charitably inferring the author's intent.
- Try a second plausible reading or a counterexample. Draw both constructions or calculate both outcomes. For quantitative material use the [mathematics checks](domains/mathematics.md).
- Revisit uncertain prerequisites with help open. Can the reader find it at the point of need, resolve the question and resume? A deeper derivation can stay optional when the main path supports the intended action.
- Follow a visual at normal speed. Identify where your eyes start, which change to follow and what remains for comparison. Check the [guided animation example](materials/guided-animation.md) for playback tests when relevant. Distinguish observed flashing or missing labels from predicted fatigue. Give actual learner feedback priority over simulated ease.

## Try the task, then verify

Attempt the independent task with the permitted aids. Note the first unsupported step, any giveaway and the result you obtained. Then compare with hints, solutions and feedback. Try a plausible shortcut or wrong rule. If it also produces the expected answer, propose a case that separates it from the intended reasoning. When multiple interpretations are defensible, show how the results differ and what criterion would settle the choice. Check whether the answer claims more than the inputs justify.

For an interactive claim, compare a boundary case with a nearby case. Apply the rule as taught using only what is visible. Check whether rounding, units, inaccessible labels or a change in scale could make the two cases appear identical or contradict the feedback. Compare the displayed conclusion with an independent calculation or observation.

## Return findings to the coordinator

Lead with issues that block progress, teach a false rule, or bury the main spine under avoidable prose. For each, give the location, the reader's plausible interpretation or attempted action, its consequence, and the smallest repair with a way to verify it—preferring **tightening/cutting, drawing a diagram, folding into `<details>`, or linking a trusted source** over patching more caveat prose into the main narrative. Separate observed errors from predicted confusion. A useful finding might read “At step 2, both dials are labeled gain. Turning the left one changes the input level while the answer assumes the right one. Name the output dial and mark it on the drawing.”

Summarize coverage, the independent result and unresolved limits. If nothing consequential surfaced, report that with the checks performed. On a revision, repeat the affected path through its next use, checking that the fix works before later hints appear. Keep the report concise even when the reading was exhaustive.
