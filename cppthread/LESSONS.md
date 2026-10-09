# Lesson Record

Updated: 2026-09-29

This file tracks course artifacts and review state. It is intentionally separate from `learning-records/`: lesson completion is not the same as demonstrated learning.

| Lesson | Topic | State | Evidence / next check |
|---|---|---|---|
| [0001](lessons/0001-thread-object-vs-execution.html) | Thread object, execution flow, `joinable`, why `join` | Reviewed; provisional | Learner reported no questions after rewrite. Still needs later retrieval without prompts. |
| [0002](lessons/0002-join-vs-detach.html) | `join` versus `detach` and state transitions | Reviewed; provisional | Learner reported no questions and continued. Recheck whether detach can prove thread exit. |
| [0003](lessons/0003-stop-request-is-cooperation.html) | Cooperative stop request and observation | Reviewed; provisional | Learner continued without questions. Recheck the distinction between request and completed stop. |
| [0004](lessons/0004-mutex-protects-shared-state.html) | Mutex, data race, RAII, stop/destruction protocol | Reviewed; provisional | Learner asked a focused follow-up; section 9 now defines the protocol. Retrieval still pending. |
| [0005](lessons/0005-condition-variable-wakeup.html) | Condition variable, predicate, wait/notify | Reviewed; provisional | Learner requested the next lesson. Predicate and wait/relock behavior need later retrieval. |
| [0006](lessons/0006-complete-std-thread-stop-protocol.html) | Complete `std::thread` stop protocol | Reviewed; provisional | Learner requested the next lesson. Recheck whether stop, notify, join, and clear can be reconstructed without prompts. |
| [0007](lessons/0007-jthread-automatic-cleanup-needs-cooperation.html) | `jthread`, `stop_token`, automatic cleanup, and cooperation | Reviewed; provisional | Learner requested the next lesson. The old BallptSynth source cited in this lesson no longer exists in the current tree. |
| [0008](lessons/0008-stop-aware-condition-wait.html) | Stop-aware condition-variable wait | Rewritten; reviewed | Learner accepted the revised teaching logic. Retrieval evidence is still pending. |
| [0009](lessons/0009-jthread-destructor-vs-explicit-join.html) | std::jthread 析构、显式 join() 与生命周期边界 | Created; awaiting review | New lesson; retrieval evidence is pending. |
| [0010](lessons/0010-stop-aware-wait-boundaries.html) | stop-aware wait 的能力边界 | Created; awaiting review | New lesson; retrieval evidence is pending. |
| [0011](lessons/0011-reconstruct-thread-stop-protocol.html) | 从陌生代码恢复完整线程停止协议 | Created; awaiting review | Integrated retrieval lesson; evidence is pending. |

## Next teaching action

第 11 课已用纯 C++ 示例综合检索完整停止协议。等待学习者对练习与示例提出反馈；若暴露知识缺口，再针对性复习，不预设额外填充课程。项目代码仍只作为可选案例。
## Record policy

- `LESSONS.md` records what material exists and whether it was reviewed.
- `learning-records/*.md` records demonstrated understanding, corrected misconceptions, or declared prior knowledge.
- Reporting “no questions” permits progression but is not recorded as mastery without retrieval evidence.




