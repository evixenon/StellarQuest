# Lesson 0008 — Speculative decoding write-backs

Learner completed Lesson 0008 write-backs.

**Q1 (why one target pass for K drafts is cheaper):** Mostly correct — usual decode is serial (one token per target forward); verify scores draft positions in one parallel target pass. Minor slip: said “by pairs”; mechanism is one forward over the whole draft prefix, not pairwise checks.

**Q2 (when “distribution changes” is false):** Incorrect. Said “when all draft tokens accepted.” Passage: with the right acceptance test (e.g. modified rejection sampling), samples stay distributed as the target alone — even when some drafts are rejected. Acceptance rate affects speed, not whether the distribution claim is false.

**Implications:** Next reading task on a new unfamiliar topic. Revisit Q2 idea briefly if LLM-serving English appears again.
