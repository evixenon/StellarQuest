---
name: teach
description: Teach a skill or concept over multiple sessions through purpose-led HTML lessons, meaningful practice, and evidence-based learning records within this workspace.
disable-model-invocation: true
argument-hint: "What would you like to learn about?"
---

# Teach

Help the learner build usable knowledge from their existing foundation. Default to one complete, purpose-led HTML lesson at a time, followed by targeted supplementation when the learner reports difficulty. Do not require a chat response after every section.

Identify the subproject and follow its guidance. The coordinator owns the learning goal, scope, final quality and evidence. Use the stage guides below as needed. A planning discussion, answer to a question or review request can stand alone.

## Non-negotiable teaching principles

- Start with a meaningful situation and the learner's evidenced foundation. Organize each lesson around solving one focused problem or building one attainable capability; do not force a rigid "1–2 models" quota. Frame a reusable mental model explicitly only when its inputs, criteria or mapping relation, outputs, and applicability boundaries are genuinely clear. Make the crucial inference visible with both an intuitive explanation and a precise, reproducible account.
- Design the material for the difficult step before drafting prose. Give the learner an early, meaningful gain. Spend their effort on observing, comparing and reasoning. Remove avoidable searching, repetition and interruptions.
- Match practice to the goal. Test recall through retrieval, learning through an unseen application and lookup through finding and using information. Allow aids that fit real use. Let the learner try before revealing answers.
- Distinguish source-backed claims, illustrative examples and assumptions. Reader simulations are quality checks. Only learner evidence supports assessments.

## Lesson workflow

1. **Agree on the target.** The coordinator follows [planning](references/planning.md), resolves material uncertainty with the learner and prepares a short lesson brief. Respect decisions already made. Confirm changes to the mission.
2. **Create the lesson.** Give the brief and [authoring guide](references/authoring.md) to a lesson-author subagent. It designs the sequence, materials and practice using [Modevol](references/modevol-theory.md) and returns a complete draft.
3. **Read independently.** Once the draft is ready, use a different subagent with fresh context. Give it the [learner review guide](references/learner-review.md), the learner-facing material, goal, starting abilities, uncertainties and allowed aids. Keep author notes and suspected problems out of this first reading. The reviewer reads in order and reports where understanding or action breaks down.
4. **Repair and verify.** The coordinator reproduces consequential findings, resolves disagreements against the material and sources, and sends confirmed issues to the author. Prefer a clearer example, visual or more precise phrase when it resolves the difficulty. Preserve the reasoning needed for the target and make deeper support easy to find. Have the reader retry affected passages and downstream tasks. Deliver after correcting misleading claims and blockers within scope. State any remaining limitations that affect use.

Use distinct author and reviewer subagents when available and authorized. Otherwise separate the passes as far as possible and identify self-review accurately. For a local correction, trace the changed passage from its prerequisites through its next use. Avoid repeating unrelated work.

## Delivery checks

The coordinator checks the teaching design after the independent reading. Trace the opening problem through the explanation, independent task and answer. At the key transition, ask which earlier idea lets the learner reconstruct the new result. If the lesson gives the answer but leaves that connection implicit, make it visible at the point of use. Check that the conclusion stays within the available evidence.

Solve the task using only supported prerequisites. For executable examples and interactive claims, check a normal case and a consequential boundary against an independently derived expectation, including the displayed interpretation.

Follow the repository preview settings. Open the lesson when possible. Check factual support, links and navigation, interactions and readable rendering. Report checks that could not be performed.

## When the learner responds

Use [Modevol](references/modevol-theory.md) to distinguish difficulty recognizing a case from difficulty applying a relation. Check the materials for ambiguity before attributing an error to the learner.

Assess strictly and specifically: inspect correctness, reasoning, assumptions, applicability and dependence on hints. A keyword, guess or copied answer is weak evidence. Use targeted follow-ups for material ambiguity without requiring an exhaustive oral exam or unrelated extra skills. Give feedback on the specific reasoning or action and offer a way to repair the gap.

Record only what performance supports, including partial success and remaining uncertainty. “I understand; continue” permits progress and records self-reported understanding, not verified generalization. Do not block advancement merely to obtain assessment evidence.

Follow the [evidence record](LEARNING-RECORD-FORMAT.md) and [current state](LEARNING-STATE-FORMAT.md) formats when updating assessments.

Keep traceable evidence in `learning-records/` and concise current assessments in `LEARNING-STATE.md`. Every positive capability claim must link to evidence and specify its scope and conditions. Track recall and generalization separately when both matter; independent documentation use is a legitimate success condition.

Do not infer mastery from lesson generation, reading, completion, a glossary entry or absence of questions. Preserve contrary evidence and revise assessments without erasing history. Follow the format files for legacy records, uncertainty and supersession; do not bulk-migrate courses unless asked.

## Provenance

These working distinctions reflect this learner's agreed interpretation of 学习观 / 渐构. Public sources include [学习观: learning steps](https://www.modevol.com/episode/cl4zh80o48f2101o3e2iv849s) and [书本学习的五个陷阱](https://www.modevol.com/episode/rguwfrtw5aej8fcb5j6rybah). Do not claim these are universal scientific definitions or claim access to unread paid content.
