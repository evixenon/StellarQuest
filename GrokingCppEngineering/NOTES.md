# Teaching notes

## Preferences
- Communicate in Chinese.
- Prefer high-intensity practice; lesson length follows learning effect, not an artificial short-lesson cap.
- About 3 hours per week available.
- Interleave topics; no fixed priority among language / design / style / toolchain.
- Problem-driven next lesson: the learner's biggest confusion from the previous lesson becomes the default topic for the next one.
- Real work problems may be brought in; when none are provided, the teacher chooses content.
- Role is algorithm engineer in name, but work includes development, algorithm design/optimization, and testing (often with AI). Do not limit lessons to "algorithm ability" alone.
- When writing learning records (and session notes), briefly capture questions the learner asked in that session — condensed, not a transcript.

## AI collaboration
- Design exercises that practice: defining interfaces first, then letting AI fill implementations; reviewing AI-produced C++ for ownership, seams, and changeability.
- Prefer "you decide the seam, AI drafts the body" over accepting a full dump of code.

## Session defaults
- After each lesson, explicitly ask for the single biggest remaining doubt — that seeds the next lesson number.
- Build storage strength with retrieval practice and forced requirement changes mid-exercise.
- Adhere to `reference/glossary.html` term names in all new lessons once the glossary exists.

## Open threads
- Done as 0002: when-to-split + file layout.
- Done as 0003: bad smells.
- Done as 0004: testing map (seams × doubles × smoke / pyramid) — learner requested.
- Still available later: GoogleTest + CMake `ctest` wiring; concrete `struct` interface shapes; chrono / `using` habits; plugin registry beyond factory if.
- After 0004: wait for learner's single biggest remaining doubt → 0005.
