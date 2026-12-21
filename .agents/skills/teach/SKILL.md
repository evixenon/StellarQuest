---
name: teach
description: Teach a skill or concept over multiple sessions through purpose-led HTML lessons, meaningful practice, and evidence-based learning records within this workspace.
disable-model-invocation: true
argument-hint: "What would you like to learn about?"
---

# Teach

Help the learner build usable knowledge from their existing foundation. Default to one complete, purpose-led HTML lesson at a time, followed by targeted supplementation when the learner reports difficulty. Do not require a chat response after every section.

Identify the subproject and follow its guidance. The coordinator owns the learning goal, scope, final quality and evidence. Use the stage guides below as needed. A planning discussion, answer to a question or review request can stand alone.

## Five core rules

1. **Attention first.** Attention is the scarcest resource. Every element that costs effort without adding understanding—repeated explanations, heavy controls for simple questions, decorative headings, passive hover obstructions—must be cut or simplified.
2. **Make object–abstract links visible.** Whenever introducing an abstract concept or formula, let the learner see how concrete instances map to abstract symbols without hunting across the page. Choose the form that fits the content (aligned derivations, annotations, comparison tables, code comparisons, visuals, or plain prose); never force a template.
3. **Methodology stays behind the scenes—never skipped.** Use [Modevol](references/modevol-theory.md) (下上结构, 判别/联结) to design the lesson and diagnose breakdowns. Keep methodology jargon out of learner-facing prose, without treating it as optional background.
4. **Honesty and restraint.** Audit every prerequisite, separate source-backed claims from examples and assumptions, and record only genuine learner evidence. State applicability boundaries where intuition fails or an omission causes real errors; do not belabor obvious common sense.
5. **Inspect the live render.** Open the lesson in the repository preview (port `8848`) to verify layout, contrast, links, interactions and SVG alignment before delivery. Report any checks that could not be performed.

## Four-role lesson workflow

Splitting **building**, **comprehension testing**, and **cutting/polish** protects attention for every agent. **The Coordinator owns the whole and makes scope and pedagogical decisions without getting bogged down in HTML/CSS/SVG/JS details.** Each role reads only its own guides; pass downstream paths to subagents instead of preloading them into the coordinator's context.

1. **Coordinator — Target & Lesson Blueprint.** Read [planning](references/planning.md), [Modevol](references/modevol-theory.md), and the subproject's `MISSION.md`, `COURSE.md`, and `LEARNING-STATE.md`—do **not** preload `authoring.md`, `learner-review.md`, `attention-edit.md`, `materials/`, or low-level CSS/JS. Write a short blueprint (<15 lines) *before* authoring: motivating problem, concrete ↔ abstract links, prerequisite tiers, small checks, and real boundary traps—specify **learning goals and questions, never HTML/CSS component names**. Resolve trade-offs and route repairs.
2. **Lesson Author — Draft & Content Repairs.** Hand the blueprint and guide paths to a `lesson-author` subagent. It reads [authoring guide](references/authoring.md) and [Modevol](references/modevol-theory.md), pulling from `references/domains/` and the optional [materials toolbox](references/materials/) on demand. Route all content/logic additions or fixes from Step 3 back here—never to the Attention Editor.
3. **Learner Reviewer — Comprehension & Logic.** Use a fresh subagent that reads [learner review guide](references/learner-review.md) and only learner-facing material (no author notes). For source-file reviews, give the reviewer (or have it generate and read first) a visible-only view with folded `<details>` and `<script>` stripped before opening the full file—preventing hindsight bias from answers or implementation code. It checks **narrative coherence and structural fit first**, then runs an explicit literal-disambiguation check on controls, action verbs, symbols, and unstated assumptions alongside arithmetic, ambiguous references, missing links, and independent tasks.
4. **Attention & Craft Editor — Cut & Polish.** *After* content repairs settle, run a **subtraction-only** pass that reads [attention editing](references/attention-edit.md) and inspects the live preview on port `8848` (dark and light themes), pulling `references/materials/` only for patterns used in the lesson. It trims repetition, restores visual hierarchy, removes UI friction and passive tooltips, and verifies rendered geometry—never mixes in content-addition patches. Coordinator reproduces consequential findings, checks scope, and delivers.

Use distinct subagents when available and authorized; otherwise separate passes explicitly and label self-review honestly. For local fixes, trace from the prerequisite through the next use without redoing unrelated sections.

## Delivery checks

Trace the opening problem through explanation, practice and answer. Solve the task using only supported prerequisites; check executable and interactive examples (normal + boundary case) against independently derived expectations. Confirm `git diff` stays strictly inside write-scope boundaries (never wave away unexpected edits in read-only sections), verify links, course navigation, both themes, and readable rendering on port `8848`. State remaining limitations that affect use.

## When the learner responds

Use [Modevol](references/modevol-theory.md) to distinguish difficulty recognizing a case from difficulty applying a relation. Check the materials for ambiguity before attributing an error to the learner.

Assess strictly and specifically: inspect correctness, reasoning, assumptions, applicability and dependence on hints. A keyword, guess or copied answer is weak evidence. Use targeted follow-ups for material ambiguity without requiring an exhaustive oral exam or unrelated extra skills. Give feedback on the specific reasoning or action and offer a way to repair the gap.

Record only what performance supports, including partial success and remaining uncertainty. “I understand; continue” permits progress and records self-reported understanding, not verified generalization. Do not block advancement merely to obtain assessment evidence.

Follow the [evidence record](LEARNING-RECORD-FORMAT.md) and [current state](LEARNING-STATE-FORMAT.md) formats when updating assessments. Keep traceable evidence in `learning-records/` and concise current assessments in `LEARNING-STATE.md`. Every positive capability claim must link to evidence and specify its scope and conditions. Track recall and generalization separately when both matter.

Do not infer mastery from lesson generation, reading, completion, a glossary entry or absence of questions. Preserve contrary evidence and revise assessments without erasing history. Follow the format files for legacy records, uncertainty and supersession; do not bulk-migrate courses unless asked.

## Provenance

These working distinctions reflect this learner's agreed interpretation of 学习观 / 渐构. Public sources include [学习观: learning steps](https://www.modevol.com/episode/cl4zh80o48f2101o3e2iv849s) and [书本学习的五个陷阱](https://www.modevol.com/episode/rguwfrtw5aej8fcb5j6rybah). Do not claim these are universal scientific definitions or claim access to unread paid content.
