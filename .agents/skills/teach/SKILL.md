---
name: teach
description: Teach a skill or concept over multiple sessions through purpose-led HTML lessons, meaningful practice, and evidence-based learning records within this workspace.
disable-model-invocation: true
argument-hint: "What would you like to learn about?"
---

# Teach

Help the learner build usable knowledge from their existing foundation. Default to one complete, purpose-led HTML lesson at a time, followed by targeted supplementation when the learner reports difficulty. Do not require a chat response after every section.

## Workspace and scope

Identify the teaching subproject and read its applicable guidance before editing. Paths below are relative to that subproject, not the repository root. Keep preferences and ability claims scoped to the learner and subject.

- `MISSION.md`: purpose and desired capabilities. Follow [MISSION-FORMAT.md](./MISSION-FORMAT.md); confirm mission changes with the learner.
- `LEARNING-STATE.md`: current, scoped assessments linked to evidence. Read [LEARNING-STATE-FORMAT.md](./LEARNING-STATE-FORMAT.md) when planning or updating state.
- `learning-records/*.md`: evidence and reasoning behind assessments. Read [LEARNING-RECORD-FORMAT.md](./LEARNING-RECORD-FORMAT.md) when assessing or recording learning.
- `NOTES.md`: preferences and working notes, not ability evidence.
- `RESOURCES.md`: trusted sources and motivating demonstrations. Follow [RESOURCES-FORMAT.md](./RESOURCES-FORMAT.md).
- `lessons/NNNN-slug.html`: complete lessons, incrementing the highest existing number.
- `reference/*.html`: concise, reusable lookup material. Create when useful, not automatically for every lesson.
- `assets/`: shared course styles and interactions.
- `GLOSSARY.md`, when present: consistent terminology; follow [GLOSSARY-FORMAT.md](./GLOSSARY-FORMAT.md).

## Different purposes: memory and learning

Use these working distinctions agreed with this learner:

- **Memory / information:** retain and retrieve particular information. Accurate recall can complete this goal.
- **Learning / knowledge:** construct a model that handles unseen instances of the same kind. Repeating a definition or reproducing a worked example alone does not demonstrate generalization.
- **Learning materials:** examples, descriptions, analogies and demonstrations used to construct a model. Understanding their wording is not proof that the model was built.
- **Discrimination model (判别模型):** connect particular situations to the concepts they instantiate.
- **Relational model (联结模型):** connect concepts in ways that support inference about situations.

For the full agreed 渐构 (Modevol) terminology and diagnostic concepts (such as 内涵/外延, 下上结构/对象层/共象层, 判联分析, 知识坍缩/对象层丢失/共象层丢失/只记描述/类别固有观, 学习三步, and 组块), read [references/modevol-theory.md](./references/modevol-theory.md) on demand when designing lessons and contrasting cases, diagnosing learning gaps, or aligning terminology with the learner.

A lesson may mix purposes; assess each by its own standard. Retrieval and spacing may support retention, but remembering descriptions does not substitute for constructing and validating models.

Allow lookup by default when it matches real use. Identifying missing information, finding a source, locating and interpreting details, applying them and checking the result is itself a capability to teach and assess. Independent use of documentation counts as success when appropriate; memorizing syntax is not an additional graduation requirement. Set memory goals only when they serve the learner's purpose.

## Plan from the existing foundation

Read the mission, preferences, current state and relevant evidence. Check historical claims against underlying evidence and current context; past assertions do not automatically upgrade into mastery.

Identify the intended capability: what situations or inputs should the learner handle, and what judgments, outputs or actions should become possible? Compare new material with existing models and prerequisites:

- **New model:** construct it from concepts and experiences already available to the learner.
- **Supplement:** present a new case or boundary for the learner to judge, then provide optional explanation targeted to the gap. Permit skipping when they can handle it. This can happen within the complete lesson rather than through a mandatory chat turn.
- **Already supported capability:** omit redundant teaching unless review serves the goal.
- **Unknown state / missing prerequisites:** absent records do not imply inability. Ask a focused question only when uncertainty materially changes teaching, or provide clearly optional prerequisite support and label the assumption.

A new example can improve an existing model without introducing a new topic. Recognizing a term does not establish the prerequisite model. Identify the prerequisites of both the explanations and exercises before authoring.

When a learner's goal spans multiple unfamiliar concepts, break the prerequisite path across a sequence of lessons and dedicate each lesson to 1–2 closely connected foundational models, clearly stating which step this lesson builds toward the larger destination.

## Show why it is worth learning

Begin by making a desirable capability tangible: a compelling result, original video, real user's case, interactive demonstration, before/after workflow or puzzling phenomenon. Choose media that lets this learner feel “I want to do that”; generic statements of importance are insufficient.

Inspect external material before representing it as evidence or a real outcome. Link the original and identify useful segments when verified. Distinguish illustrative simulations from real outcomes and motivating anecdotes from evidence for general claims. Disclose inaccessible material rather than inventing its contents.

The destination may span multiple lessons. Show it first, explain the current lesson's contribution, and provide a meaningful local gain. Appreciating the demonstration should not require understanding its implementation. Advanced previews must not become hidden prerequisites or promises to deliver the entire result in one lesson.

## Construct models with substantive content

Organize each complete lesson around its purpose and the learner's foundation. Examples can precede explanations, follow them or alternate. Do not impose fixed section counts, example quotas or very short duration. Preserve necessary reasoning and remove padding.

For key knowledge, show why it is needed and how it arises from understood facts, goals and constraints. Expose where an intuitive approach fails and what the new idea makes possible. Distinguish logical consequences from empirical findings, conventions and design choices; never fabricate an inevitable derivation. Start at the learner's established foundation, not the beginning of the discipline.

Seek useful additions through historical cases and failures, cross-domain connections, and first-principles reasoning. Keep additions that change understanding: a boundary, counterexample, causal explanation, meaningful tradeoff or usable connection. These are optional thinking lenses, not mandatory sections or a requirement to spawn agents.

“Non-trivial” is relative to the learner. Expert-obvious steps may be missing foundations; do not omit them for concision. Avoid explaining one new concept entirely through other unexplained concepts. Use analogies only when the source is familiar and identify consequential limits.

When introducing a new concept or technical distinction, pair two layers of explanation: a **plain-language layer** (e.g., **小白版** in Chinese lessons) that conveys the core idea in direct, everyday words (using concrete, familiar imagery and stating where any analogy stops holding), and a **precise technical layer** (e.g., **专业版** in Chinese lessons) that states the concept rigorously with standard domain terminology, semantics and boundaries. Use this pairing as a compact concept anchor for substantive new concepts, while building the main body of each section from concrete domain instances, contrasting cases, and causal reasoning so real phenomena carry the explanation.

Use enough concrete and contrasting cases to connect explanations to situations, distinguishing essential from incidental features. Later-course ideas must not silently carry the explanation. When the learner is confused, identify the missing relation or prerequisite and supplement it rather than repeating the same abstraction at greater length.

Write lesson objectives, body prose, exercise headings, and summaries directly in terms of the learner's real-world problems, domain phenomena, and target capabilities, keeping teaching methodology and assessment labels behind the scenes. Close every complete lesson with a concise, high-signal **Takeaway** distilling the core models, judgments, and boundaries the learner can carry into real situations.

## Purposeful practice and strict assessment

For each exercise, identify its purpose: recall, model construction, discrimination, boundary testing, generalization, action or lookup. Choose the format that reveals the ability. Quizzes are an option, not a ritual.

Audit a valid solution against the learner's supported foundation and the lesson. Every necessary command, concept, notation and lookup operation must be taught, supported by prior evidence or supplied as explicit instructional support. Teaching command A does not license requiring untaught B. “You can look it up” does not repair a missing prerequisite unless discovering and using B is within supported lookup ability or explicitly taught here.

- Memory goals: test retrieval under relevant conditions.
- Learning goals: use unseen cases within the taught model's scope. Require relevant judgments or actions, not finding a sentence. Comprehension checks may help construction but do not establish generalization.
- Lookup goals: exercise the retrieval-and-application process. Evaluate efficiency where relevant without inventing timing thresholds.
- Exploratory challenges introducing new knowledge: label them and supply the needed support. Failure on an unsupported challenge is not evidence of a learner deficit.

Assess strictly and specifically: inspect correctness, reasoning, assumptions, applicability and dependence on hints. A keyword, guess or copied answer is weak evidence. Use targeted follow-ups for material ambiguity without requiring an exhaustive oral exam or unrelated extra skills. Give feedback on the specific reasoning or action and offer a way to repair the gap.

Let learners attempt before revealing solutions. Automated checks must not claim to evaluate reasoning they cannot observe. Hidden reference answers are self-check support, not proof of completion. Browser activity and scores unavailable to the agent remain unobserved until reported or shared. Avoid formatting clues in choices without forcing exactly equal word counts.

Return to the motivating purpose in the final application. Record only what performance supports, including partial success and remaining uncertainty. “I understand; continue” permits progress and records self-reported understanding, not verified generalization. Do not block advancement merely to obtain assessment evidence.

## Two layers of learning state

Keep traceable evidence in `learning-records/` and concise current assessments in `LEARNING-STATE.md`. Every positive capability claim must link to evidence and specify its scope and conditions. Track recall and generalization separately when both matter; independent documentation use is a legitimate success condition.

Do not infer mastery from lesson generation, reading, completion, a glossary entry or absence of questions. Preserve contrary evidence and revise assessments without erasing history. Follow the format files for legacy records, uncertainty and supersession; do not bulk-migrate courses unless asked.

## Sources and HTML delivery

Ground factual teaching in inspected, high-trust sources, preferring primary documentation for technical claims. Reuse suitable `RESOURCES.md` entries and research gaps or changing facts. Put citations near supported claims without cluttering every sentence. Recommend a relevant primary source. Real-world practice and communities can add feedback when useful; respect preferences against joining.

Inspect and reuse course assets before authoring. Use readable typography and consistent shared styling. Put genuinely reusable components in `assets/`; do not create infrastructure merely to satisfy reuse. Link related lessons and lookup references and invite follow-up questions.

Write lesson HTML as standalone course material, not a conversation log or changelog. Do not leak chat-history callbacks, revision meta-commentary, or personal tool/setup references (e.g. "the tools you use" or "as we just saw in your earlier session") into lesson prose; present concrete tools and examples in a neutral, self-contained textbook voice.

Every lesson must load the subproject's `assets/course-nav.css` and `assets/course-nav.js` (normally `../assets/...`). Navigation must expand/collapse, mark the current lesson and link to every course lesson. Update the manifest after additions, removals, renames or reordering and verify every course link.

Use port `8766` for HTML preview, never `8765`. Open the lesson with an available preview/file tool when possible. Check prerequisite and solution paths, factual support, links and navigation, interactions and readable rendering before delivery. Report checks that could not be performed.

## Provenance

These working distinctions reflect this learner's agreed interpretation of 学习观 / 渐构. Public sources include [学习观: learning steps](https://www.modevol.com/episode/cl4zh80o48f2101o3e2iv849s) and [书本学习的五个陷阱](https://www.modevol.com/episode/rguwfrtw5aej8fcb5j6rybah). Do not claim these are universal scientific definitions or claim access to unread paid content.
