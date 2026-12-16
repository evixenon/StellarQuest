# Build a lesson from the brief

Work from the agreed scope, course guidance and learner profile. Follow the course glossary and [resource format](../RESOURCES-FORMAT.md) when maintaining references. Read [the learner's Modevol framework](modevol-theory.md) for model construction. Identify what the learner must recognize in an instance (判别), then what they must infer or do with it (联结). Choose a concrete case, a close contrast and a fresh application that distinguish these abilities. For a recall or lookup goal, design for the actual retrieval conditions.

## Choose materials for the hard step

Imagine what the learner must notice that prose alone might hide. A pair of annotated diagrams can distinguish two plausible constructions. A sequence of stills can expose a change over time. A controllable simulation can separate coupled variables. A short passage, recording or worked trace may reveal evidence the learner should judge directly. Choose or create the clearest material for the decision and place it where first needed. Use the learner's domain for meaning and vary incidental features to support transfer.

## Show why it is worth learning

Begin by making a desirable capability tangible: a compelling result, original video, real user's case, interactive demonstration, before/after workflow or puzzling phenomenon. Choose media that lets this learner feel “I want to do that”; generic statements of importance are insufficient.

Inspect external material before representing it as evidence or a real outcome. Link the original and identify useful segments when verified. Distinguish illustrative simulations from real outcomes and motivating anecdotes from evidence for general claims. Disclose inaccessible material rather than inventing its contents.

The destination may span multiple lessons. Show it first, explain the current lesson's contribution, and provide a meaningful local gain. Appreciating the demonstration should not require understanding its implementation. Advanced previews must not become hidden prerequisites or promises to deliver the entire result in one lesson.

## Construct models with substantive content

Organize each complete lesson around its purpose and the learner's foundation. Examples can precede explanations, follow them or alternate. Do not impose fixed section counts, example quotas or very short duration. Preserve necessary reasoning and remove padding.

For key knowledge, show why it is needed and how it arises from understood facts, goals and constraints. Expose where an intuitive approach fails and what the new idea makes possible. Distinguish logical consequences from empirical findings, conventions and design choices; never fabricate an inevitable derivation. Start at the learner's established foundation, not the beginning of the discipline.

Make the crucial inference visible. Work through a concrete case from the learner's starting point to the new judgment. When switching representations (diagram, notation, code, prose), follow the same example across the switch. Identify where the important quantities come from, what can change and what stays fixed. When the reference changes, show how to locate it again before expecting transfer. If someone could repeat the rule yet still be unable to reconstruct that step, supply the missing reasoning. Keep history and cross-domain connections when they change a judgment or reveal a boundary.

“Non-trivial” is relative to the learner. Check the terms, symbols and conventions used inside each crucial step. When prior knowledge is uncertain, give the minimum definition at first use and identify its referent in the example. Put longer refreshers within reach of that step. Use analogies only when the source is familiar and identify consequential limits.

When introducing a new concept or technical distinction, pair two layers of explanation: a **plain-language layer** (e.g., **小白版** in Chinese lessons) that conveys the core idea in direct, everyday words (using concrete, familiar imagery and stating where any analogy stops holding), and a **precise technical layer** (e.g., **专业版** in Chinese lessons) that states the concept rigorously with standard domain terminology, semantics and boundaries. Apply both layers to the same example. The precise account should let someone reproduce the action or inference from the stated starting conditions, including the reference, direction and units where relevant.

When two plausible readings lead to different constructions or results, put a labeled comparison beside the ambiguous step. For a spatial relation, draw the objects and mark the decisive angle, direction or point of contact. Check whether the words alone specify which construction to draw and whether the labels, proportions and values agree with it.

Use contrasts that isolate the decisive feature. Where a conclusion depends on assumptions, try to construct a case with the same observations and a different explanation. If it works, narrow the conclusion, state the missing condition and show what evidence could distinguish the alternatives. Apply the same limit to scenario names and feedback. Distinguish what was simulated from what a learner could infer from the observations alone. For instance, a steady water level in a tank can mean no flow or equal inflow and outflow. Measuring the inlet distinguishes these cases.

Use a demonstration when it reveals a relationship. For an exploration, ask for a prediction before revealing the outcome, specify what to vary and hold fixed, and give a visible check with an explanation. A static pair of examples can suffice. In a runnable example, give the learner a meaningful change to make and a way to interpret the result.

Later-course ideas must not silently carry the explanation. When the learner is confused, identify the missing relation or prerequisite and supplement it rather than repeating the same abstraction at greater length.

Write lesson objectives, body prose, exercise headings, and summaries directly in terms of the learner's real-world problems, domain phenomena, and target capabilities, keeping teaching methodology and assessment labels behind the scenes. Close every complete lesson with a concise, high-signal **Takeaway** distilling the core models, judgments, and boundaries the learner can carry into real situations.

## Practice and feedback

For each exercise, identify its purpose: recall, model construction, discrimination, boundary testing, generalization, action or lookup. Choose the format that reveals the ability. Quizzes are an option, not a ritual.

Audit a valid solution against the learner's supported foundation and the lesson. Every necessary command, concept, notation and lookup operation must be taught, supported by prior evidence or supplied as explicit instructional support. Teaching command A does not license requiring untaught B. “You can look it up” does not repair a missing prerequisite unless discovering and using B is within supported lookup ability or explicitly taught here.

- Memory goals: test retrieval under relevant conditions.
- Learning goals: use unseen cases within the taught model's scope. Include an independent task where the learner must choose or adapt the model. Withhold the method from the title and prompt when choosing it is part of the task. Try a likely wrong method on the example. If it succeeds by coincidence, vary the relevant condition so its prediction diverges. Keep the decision open until the learner has attempted it, including in visible hint and solution labels. In the solution, identify the cue that justified the choice and address a plausible mistake. Comprehension checks may help construction but do not establish generalization.
- Lookup goals: exercise the retrieval-and-application process. Evaluate efficiency where relevant without inventing timing thresholds.
- Exploratory challenges introducing new knowledge: label them and supply the needed support. Failure on an unsupported challenge is not evidence of a learner deficit.

Let learners attempt before revealing solutions. Automated checks must not claim to evaluate reasoning they cannot observe. Hidden reference answers are self-check support, not proof of completion. Browser activity and scores unavailable to the agent remain unobserved until reported or shared. Avoid formatting clues in choices without forcing exactly equal word counts.

Return to the motivating purpose in the final application.

## Sources and HTML delivery

Ground factual teaching in inspected, high-trust sources, preferring primary documentation for technical claims. Reuse suitable `RESOURCES.md` entries and research gaps or changing facts. Put citations near supported claims without cluttering every sentence. Recommend a relevant primary source. Real-world practice and communities can add feedback when useful; respect preferences against joining.

Inspect and reuse course assets before authoring. Use readable typography and consistent shared styling. Put genuinely reusable components in `assets/`; do not create infrastructure merely to satisfy reuse. Link related lessons and lookup references and invite follow-up questions.

Write lesson HTML as standalone course material, not a conversation log or changelog. Do not leak chat-history callbacks, revision meta-commentary, or personal tool/setup references (e.g. "the tools you use" or "as we just saw in your earlier session") into lesson prose; present concrete tools and examples in a neutral, self-contained textbook voice.

Every lesson must load the subproject's `assets/course-nav.css` and `assets/course-nav.js` (normally `../assets/...`). Navigation must expand/collapse, mark the current lesson and link to every course lesson. Update the manifest after additions, removals, renames or reordering and verify every course link.

## Submit for a first reading

Return the complete learner-facing material and its entry point. Separately tell the coordinator what changed, which sources and examples were checked, how to reproduce any experiments, and remaining limits. Keep answers behind an optional reveal. When revising, repair the earliest missing support and check later uses of the same idea.
