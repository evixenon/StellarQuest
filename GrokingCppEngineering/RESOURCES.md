# C++ Engineering Resources

## Knowledge

- [C++ Core Guidelines — isocpp](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines.html)
  Living guidelines led by Stroustrup/Sutter. Use for: interfaces (`I.*`), resource safety, modern style decisions before inventing house rules.
- [Core Guidelines — Source files (SF)](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines.html#S-source)
  Header vs `.cpp` responsibilities (SF.1–SF.5 especially). Use for: where declarations/definitions live, include self-containment (lesson 0002).
- [CMake Tutorial — Kitware](https://cmake.org/cmake/help/latest/guide/tutorial/)
  Official step-by-step build-system tutorial. Use for: targets, libraries, testing, packaging; anything that belongs in `CMakeLists.txt`.
- [C++ Standard Library — cppreference](https://en.cppreference.com/w/cpp/standard_library)
  Authoritative library reference. Use for: STL container/algorithm choice, exact signatures, standard version notes.
- Book: _Effective Modern C++_ — Scott Meyers
  Item-driven C++11/14 idioms (auto, smart pointers, move, concurrency basics). Use for: “why this modern feature exists” after a lesson surfaces a gap.
- [Seams (excerpt) — Michael Feathers, InformIT](https://www.informit.com/articles/article.aspx?p=359417&seqNum=2)
  Defines a seam as a place to alter behavior without editing that place. Use for: design-before-code, testability, change isolation (lesson 0001).
- [Legacy Seam — Martin Fowler](https://martinfowler.com/bliki/LegacySeam.html)
  Short restatement of Feathers’ seam idea plus migration uses. Use for: quick refresh of why seams matter beyond greenfield design.
- [Code Smell — Martin Fowler](https://martinfowler.com/bliki/CodeSmell.html)
  Defines a smell as a quick-to-spot surface signal that often (not always) maps to a deeper design problem. Use for: lesson 0003 framing before any refactor catalog.
- [Catalog of Refactorings — refactoring.com](https://refactoring.com/catalog/)
  Online catalog supporting *Refactoring* (2nd ed.). Use for: naming a move after a smell is confirmed (e.g. Replace Conditional with Polymorphism).
- Book: _Refactoring_ — Martin Fowler (esp. “Bad Smells in Code”)
  Origin of the smell catalog (with Kent Beck). Use for: deeper reading after the sniffable-signal idea lands; not required before practicing the mission-tied subset.
- [Test Double — Martin Fowler](https://martinfowler.com/bliki/TestDouble.html)
  Meszaros vocabulary: Dummy / Fake / Stub / Spy / Mock. Use for: lesson 0004; stop using “mock” as a catch-all.
- [Mocks Aren't Stubs — Martin Fowler](https://martinfowler.com/articles/mocksArentStubs.html)
  State vs behavior verification; why mocks ≠ stubs. Use for: deepening after the five doubles are clear.
- [The Practical Test Pyramid — Ham Vocke (martinfowler.com)](https://martinfowler.com/articles/practical-test-pyramid.html)
  Cohn’s pyramid restated: many fast unit tests, fewer broader tests, very few end-to-end. Use for: choosing test granularity (lesson 0004).
- [Smoke test — ISTQB Glossary](https://istqb-glossary.page/smoke-test/)
  Official short definition: suite covering main functionality before planned finer testing. Use for: “冒烟” vs unit/integration naming.
- [GoogleTest Primer](https://google.github.io/googletest/primer.html)
  De-facto C++ unit-test framework primer. Use for: next hands-on lesson after the vocabulary map (not required to finish 0004).
- [spdlog — gabime/spdlog](https://github.com/gabime/spdlog)
  Widely used C++ logging library with levels, sinks, async mode. Use for: concrete logging habits once a lesson covers observability (not a substitute for deciding *what* to log).

## Wisdom (Communities)

- [r/cpp](https://www.reddit.com/r/cpp/)
  Large C++ subreddit; signal varies — prefer posts that cite the standard, Core Guidelines, or conference talks. Use for: “is this approach still current?” sanity checks.
- [Cpplang Slack](https://cpplang.slack.com/) (invite via [cpplang.now.sh](https://cpplang.now.sh/) or community docs)
  Real-time discussion with experienced practitioners. Use for: narrow “why does this compile / which guideline applies?” questions after you’ve tried a minimal example.

## Gaps

- Hands-on concurrency curriculum tied to this mission (threads, atomics, data races) — not yet curated beyond Core Guidelines concurrency sections.
- Company-internal coding standards / review checklists — learner must supply if they exist.
- Structured logging / observability practice notes beyond library choice (what fields, correlation IDs, failure paths).
- Hands-on GoogleTest + CMake/`ctest` lesson still pending (vocabulary covered in 0004).
