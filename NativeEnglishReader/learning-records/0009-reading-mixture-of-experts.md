# Lesson 0009 — MoE timer + write-backs

**Timer:** 277 words, 3:43 (~74 WPM) → **Steady** band. Soft reference: careful L2 technical pace on an unfamiliar topic — good signal.

**Write-back 1:** Correct — sparse activation; adding experts grows parameters, not necessarily per-token FLOPs.

**Write-back 2:** Partially correct. Slowdown comes from **routing + uneven load + cross-device communication**, not mainly the auxiliary “load-balancing loss” (that’s a training term to spread tokens). Clarify if they conflated “load-balancing loss” with runtime cost.

**Gap:** Learner finished checks but still unclear on **what MoE is for / why we need it** — explain purpose (scale capacity without matching dense compute) before Lesson 10.

**Vocab asked:** outrageous, stampeding, residual, collapses onto a handful of favorites.

**UI:** Copy button failed on `file://` — fixed with `execCommand` fallback.
