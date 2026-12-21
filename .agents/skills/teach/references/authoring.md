# Build a lesson from the blueprint

Work from the coordinator's Lesson Blueprint, agreed scope, course guidance and learner profile. Follow the course glossary and [resource format](../RESOURCES-FORMAT.md) when maintaining references. Read [the learner's Modevol framework](modevol-theory.md) to keep object–abstract links (下上结构), discrimination (判别), and relations (联结) grounded in the actual material—never leave them as abstract slogans or leak methodology labels into learner prose. Choose a concrete case, a close contrast and a fresh application that distinguish these abilities. For a recall or lookup goal, design for the actual retrieval conditions.

## Optional custom patterns (not the full menu—never force)

- [Guided animation](materials/guided-animation.md) — when step-by-step construction or turning a parameter reveals the decisive relation.
- [Formula anatomy](materials/formula-anatomy.md) — when a formula combines terms from distinct geometric/physical objects that readers would otherwise hunt for across the page.
- [Toggleable concept cards](materials/concept-cards.md) — when core terms recur across sections/lessons or 1–2 sentence prerequisite definitions would clutter prose.

These are only optional custom patterns, not the full set of material formats. Choose freely from everyday lightweight forms—aligned multi-line math derivations, worked examples, comparison tables, step traces, code diffs, static diagrams, or a crisp sentence—whenever they fit the content better. Never stuff multi-step mathematical derivations into prose paragraphs.

## Choose materials for the hard step

Before writing prose, pick the decision the learner should be able to make. Design the experience that makes it possible. For a confusing distinction, juxtapose two cases differing in the decisive feature. For a relationship, vary one condition and expose the consequence. For a process, show the steps and intermediate states. A recording, trace, physical example or experiment can give the learner evidence to interpret. Let them notice something useful early, then connect it to the general rule. Change incidental features in practice.

**Draw spatial relationships.** If a construction admits competing readings or takes more than two sentences to describe, supply a labeled visual at first use. Mark the decisive angle, contact, direction or reference. Let the picture carry layout and the words explain what follows and why. Cut narration that just inventories visible details. For sequential guidance or exploration use the [guided animation example](materials/guided-animation.md). For quantitative lessons apply the [mathematics checks](domains/mathematics.md).

## Show why it is worth learning

Begin by making a desirable capability tangible: a compelling result, original video, real user's case, interactive demonstration, before/after workflow or puzzling phenomenon. Choose media that lets this learner feel “I want to do that”; generic statements of importance are insufficient.

Inspect external material before representing it as evidence or a real outcome. Link the original and identify useful segments when verified. Distinguish illustrative simulations from real outcomes and motivating anecdotes from evidence for general claims. Disclose inaccessible material rather than inventing its contents.

The destination may span multiple lessons. Show it first, explain the current lesson's contribution, and provide a meaningful local gain. Appreciating the demonstration should not require understanding its implementation. Advanced previews must not become hidden prerequisites or promises to deliver the entire result in one lesson.

## Construct models with substantive content

Organize each complete lesson around solving one focused problem and the learner's foundation. Examples can precede explanations, follow them or alternate. Do not impose fixed section counts, example quotas, or forced "model" headers where they do not clarify inputs, criteria/mappings, outputs, and boundaries. Preserve necessary reasoning and remove padding. Keep the main narrative spine lean enough that the learner always sees what question each section is answering; when a learner wants deeper fluency and ample practice, put that weight into layered practice exercises rather than inflating the main prose with side topics.

For key knowledge, show why it is needed and how it arises from understood facts, goals and constraints. Expose where an intuitive approach fails and what the new idea makes possible. Distinguish logical consequences from empirical findings, conventions and design choices; never fabricate an inevitable derivation. Start at the learner's established foundation, not the beginning of the discipline.

### Carry the question forward

Make the previous gain and the reason for the next step apparent. A result, heading, unfinished question or visual can already do this work. Read across the boundary and remove repeated summaries or invitations. Predictions can precede a reveal when the learner knows the setup. Before asking for an explanation, make the phenomenon observable or describe it clearly.

Follow the same example across representations. Point each new symbol back to a visible object or computed value. When changing reference or quantity, show what changes and what still applies.

Choose depth by the task. Keep the decisive relation and conditions for correct use in view. Identify unfamiliar terms at first use. Put longer derivations and refreshers in a nearby, clearly titled disclosure or an inspected reference. A reader who needs support should be able to return to the exact step. Promote a derivation into the main example when deriving it is the goal.

When introducing a new concept or technical distinction, give a clear, self-contained formal definition grounded in the running example (with stated reference, direction, and units) so a reader can reproduce the action or inference directly. Add a supplementary plain-language or physical-analogy layer only when the definition itself is abstract and hard to grasp on its own—and when you do, align the analogy and definition item by item rather than writing two disconnected paragraphs.

Immediately after a tight cluster of new concepts or formulas, prefer a **small calculation/application check** (clean mental numbers, folded answer with real boundary reminders) over a redundant summary table that merely restates what the diagram and definitions already covered.

Keep prerequisite support proportional: handle 1–2 sentence refreshers with a lightweight definition-only [concept card](materials/concept-cards.md) when available; reserve `<details>` callouts for multi-step derivations, diagrams, or external pointers. Do not add native `title="..."` attributes or SVG `<title>` elements that trigger passive hover tooltips over content (use `aria-label` / `aria-describedby` for accessibility).

Try a plausible alternative that fits the same observations. A steady water level can mean zero flow or equal inflow and outflow. State what evidence would distinguish them. Keep secondary caveats and precision notes available on demand.

Use a demonstration when it reveals a relationship. Write in a clear, warm, teacher-like voice with natural transitions—avoid clipped QA-checklist imperative chains ("do X, write down Y, click Z, predict W") and software-manual disclaimers. For an exploration, invite a crisp prediction with one or two motivating questions before revealing the outcome, clarify what changes and what stays fixed, and give a visible check with an explanation. A static pair of examples can suffice. In a runnable example, give the learner a meaningful change to make and a way to interpret the result.

Later-course ideas must not silently carry the explanation. When the learner is confused, identify the missing relation or prerequisite and supplement it rather than repeating the same abstraction at greater length.

Write lesson objectives, body prose, exercise headings, and summaries directly in terms of the learner's real-world problems, domain phenomena, and target capabilities, keeping teaching methodology and assessment labels behind the scenes. Prefer short, plain, local titles right beside each formula or figure over decorative prefixes or combined "X and Y" headings. Close every complete lesson with a concise, high-signal **Takeaway** distilling the core judgments and real boundaries the learner can carry into real situations.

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
