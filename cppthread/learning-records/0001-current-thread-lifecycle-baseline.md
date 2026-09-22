# Current C++ thread-lifecycle baseline

At the start of the course, the learner explicitly reported that `joinable` and the reason for `join()` were not understood. After Lessons 1–3 were rebuilt from the single-thread execution model upward, the learner reported no remaining questions and chose to continue; this supports progressing to mutex and condition-variable material, but does not yet prove durable recall because no exercise answer has been captured.

## Evidence

- Lesson 1 required a rewrite before the learner reported no questions.
- The learner then reported no questions after Lessons 2 and 3 and requested the next lesson.
- The learner requested deeper treatment of mutex, condition variables, and the concrete stop/destruction protocol.

## Implications

Future lessons may build on provisional fluency with thread objects, `joinable`, `join`, `detach`, and cooperative stop, but should use retrieval questions before treating those concepts as mastered. Mutex, condition-variable mechanics, and object-lifetime invariants remain the active zone of proximal development.
