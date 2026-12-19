# Plan one attainable gain

## Workspace and scope

Identify the teaching subproject and read its applicable guidance before editing. Paths below are relative to that subproject, not the repository root. Keep preferences and ability claims scoped to the learner and subject.

- `MISSION.md`: purpose and desired capabilities. Follow [MISSION-FORMAT.md](../MISSION-FORMAT.md); confirm mission changes with the learner.
- `LEARNING-STATE.md`: current, scoped assessments linked to evidence. Read [LEARNING-STATE-FORMAT.md](../LEARNING-STATE-FORMAT.md) when planning or updating state.
- `learning-records/*.md`: evidence and reasoning behind assessments. Read [LEARNING-RECORD-FORMAT.md](../LEARNING-RECORD-FORMAT.md) when assessing or recording learning.
- `NOTES.md`: preferences and working notes, not ability evidence.
- `RESOURCES.md`: trusted sources and motivating demonstrations. Follow [RESOURCES-FORMAT.md](../RESOURCES-FORMAT.md).
- `lessons/NNNN-slug.html`: complete lessons, incrementing the highest existing number.
- `reference/*.html`: concise, reusable lookup material. Create when useful, not automatically for every lesson.
- `assets/`: shared course styles and interactions.
- `GLOSSARY.md`, when present: consistent terminology; follow [GLOSSARY-FORMAT.md](../GLOSSARY-FORMAT.md).

## Different purposes: memory and learning

Use these working distinctions agreed with this learner:

- **Memory / information:** retain and retrieve particular information. Accurate recall can complete this goal.
- **Learning / knowledge:** construct a model that handles unseen instances of the same kind. Repeating a definition or reproducing a worked example alone does not demonstrate generalization.
- **Learning materials:** examples, descriptions, analogies and demonstrations used to construct a model. Understanding their wording is not proof that the model was built.
- **Discrimination model (判别模型):** connect particular situations to the concepts they instantiate.
- **Relational model (联结模型):** connect concepts in ways that support inference about situations.

For the full agreed 渐构 (Modevol) terminology and diagnostic concepts (such as 内涵/外延, 下上结构/对象层/共象层, 判联分析, 知识坍缩/对象层丢失/共象层丢失/只记描述/类别固有观, 学习三步, and 组块), read [references/modevol-theory.md](modevol-theory.md) before drafting a Lesson Blueprint, diagnosing learning gaps, or aligning terminology with the learner.

A lesson may mix purposes; assess each by its own standard. Retrieval and spacing may support retention, but remembering descriptions does not substitute for constructing and validating models.

Allow lookup by default when it matches real use. Identifying missing information, finding a source, locating and interpreting details, applying them and checking the result is itself a capability to teach and assess. Independent use of documentation counts as success when appropriate; memorizing syntax is not an additional graduation requirement. Set memory goals only when they serve the learner's purpose.

## Plan from the existing foundation

Read the mission, preferences, any existing course outline, current state and relevant evidence. Check historical claims against underlying evidence and current context; past assertions do not automatically upgrade into mastery.

Identify the intended capability: what situations or inputs should the learner handle, and what judgments, outputs or actions should become possible? Compare new material with existing models and prerequisites:

- **New model:** construct it from concepts and experiences already available to the learner.
- **Supplement:** present a new case or boundary for the learner to judge, then provide optional explanation targeted to the gap. Permit skipping when they can handle it. This can happen within the complete lesson rather than through a mandatory chat turn.
- **Already supported capability:** omit redundant teaching unless review serves the goal.
- **Unknown state / missing prerequisites:** absent records do not imply inability. Ask a focused question only when uncertainty materially changes teaching, or provide clearly optional prerequisite support and label the assumption.

A new example can improve an existing model without introducing a new topic. Recognizing a term does not establish the prerequisite model. Identify the prerequisites of both the explanations and exercises before authoring.

When a learner's goal spans multiple unfamiliar concepts, break the prerequisite path across a sequence of lessons and organize each lesson around solving one focused problem and achieving one attainable gain, clearly stating which step this lesson builds toward the larger destination. Surface reusable Modevol models (discrimination criteria or relational mappings) only when their inputs, outputs, and boundaries are explicitly useful—never force a "1–2 models" quota or paste model labels onto narrative subheadings. For a recurring case, identify what the learner can now decide that was previously out of reach. Revisit it when a later concept changes the answer or removes an earlier assumption. Let demonstrated gaps guide any split or supplement.

## Hand off a short brief

Use existing agreements first. If the purpose is unclear, ask what the learner wants to do differently. If a prerequisite changes the starting point, offer a small representative judgment or action and distinguish what was demonstrated from what the learner reports. Avoid a new diagnostic when the record already settles the decision.

Give the author the real situation and desired outcome, supported starting points with limits, unresolved prerequisites and how to support them, the focused problem to solve (along with any reusable model whose inputs, mapping or criteria, outputs, and boundary should become explicit), and what independent performance would count. Include language, allowed aids, relevant sources, project conventions and write scope. Leave the choice of examples and media open unless the learner specified them. Keep the brief in the working conversation. Keep the blueprint under 15 lines and focused on learning decisions—leave HTML/CSS/SVG/JS details to the author and visual polish to the attention editor.

For the reader, extract only the learner profile, purpose, permitted aids and relevant constraints. Omit the intended solution, the author's model analysis and anticipated stumbling blocks.
