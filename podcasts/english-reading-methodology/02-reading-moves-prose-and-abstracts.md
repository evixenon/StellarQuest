> **Topic:** Structural Reading Moves for Engineering Prose & Research Paper Abstracts  
> **Source:** `NativeEnglishReader/lessons/0003-engineering-prose-moves.html`, `NativeEnglishReader/reference/engineering-prose-moves.html`, `NativeEnglishReader/lessons/0004-paper-abstract-moves.html`, `NativeEnglishReader/reference/paper-abstract-moves.html`

# Reading Moves: Engineering Prose and Paper Abstracts

When technical English feels hard, the bottleneck is often **unfamiliar domain context** and **fading concentration**, not vocabulary. The fix is to stop obsessing over unknown terms on a first pass and instead track **what job each sentence does**—its structural *move*. Domain knowledge can come later; structure carries you through.

---

## 1. Four Moves in Engineering Prose (Level D: ADRs, Design Docs, RFCs)

Engineering prose (such as Architecture Decision Records, design docs, and engineering blogs—as described in Michael Nygard's *Documenting Architecture Decisions*) almost always follows a four-move arc. You do not need deep familiarity with the specific system to extract the argument:

| Move | Common Signal Words | Question It Answers |
| :--- | :--- | :--- |
| **1. Problem** | *While*, *once*, *becomes a bottleneck* | What breaks or limits the simple approach? |
| **2. Alternative** | *Sharding*, *instead*, *preserves … but* | What else could we do, and what does it cost? |
| **3. Decision** | *We therefore*, *adopt*, *choose* | What did the authors pick? |
| **4. Trade-off** | *trades*, *at the cost of*, *in exchange for* | What did they give up to get what? |

### Worked Example: Queue Architecture

Read these four sentences purely by tracking each sentence's job:

1. **Problem:** *"While a single global queue simplifies reasoning about ordering, it becomes a bottleneck once producers outpace consumers."*
2. **Alternative:** *"Sharding by partition key preserves per-key ordering but allows head-of-line blocking across unrelated keys."*
3. **Decision:** *"We therefore adopt a hybrid: a small set of lanes keyed by tenant, with best-effort fairness within each lane."*
4. **Trade-off:** *"This trades strict global FIFO for throughput that scales roughly linearly with lane count, at the cost of harder debugging when cross-tenant anomalies appear."*

### One-Sentence Summary Template

> **Template:** Because *[problem]*, we chose *[decision]* instead of *[alternative]*, accepting *[cost]*.

**Applied summary:** Because a single queue bottlenecks under load, they chose a multi-lane hybrid instead of simple key sharding, accepting harder cross-tenant debugging for better throughput scaling.

---

## 2. Three Moves in a Paper Abstract (Level E: ML & Systems Papers)

Academic abstracts pack dense terminology and math, which breaks concentration quickly if you try to decode every noun phrase. Instead, treat a typical ML or systems abstract as three short moves—ignore the math on pass one and tag each sentence's job:

| Move | Common Signal Words | Question It Answers |
| :--- | :--- | :--- |
| **1. Claim** | *We propose*, *present*, *introduce* | What is new? What did they build? |
| **2. Contrast** | *Unlike*, *Compared to*, *Prior work* | How does it differ from prior approaches? |
| **3. Evidence** | *On … benchmarks*, numbers, *×*, *within … points* | Does it work, and by how much? |

### Worked Example: Sparse Attention Abstract

1. **Claim:** *"We propose a sparse attention mechanism whose memory footprint grows sub-quadratically with sequence length by factorizing queries along block boundaries."*
2. **Contrast:** *"Unlike prior work that relies on hand-crafted patterns, our routing module is learned end-to-end and remains differentiable through the top-k selection via a straight-through estimator."*
3. **Evidence:** *"On long-context benchmarks, the method matches dense attention within one point of accuracy while reducing peak activation memory by 4.2× at 32k tokens."*

### One-Sentence Summary Template

> **Template:** They propose *[claim]*, unlike *[prior approach]*, and show *[result with numbers]*.

**Applied summary:** They propose learned sparse attention with sub-quadratic memory, unlike hand-crafted patterns, matching dense accuracy within one point while cutting peak memory 4.2× at 32k tokens.

---

## 3. Concentration and Fluency Habits

### Chunked Reading for Dense Text (D+ Prose & Papers)

When attention starts to drop on unfamiliar, dense passages, **stop every two sentences** and summarize mentally (or aloud): *"Move 1 was… Move 2 was…"* Only move forward after tagging those moves.

### Two-Pass Speed & Retrieval Practice (Level C Tutorials)

For procedural instructions packed with branch conditions (*If*, *Unless*, *If … do not*):

- **Example passage:** *"If you have not installed the CUDA toolkit, download the CPU-only wheel instead. Run `pip install -r requirements.txt`, then verify the install by importing the package in a Python REPL. Unless you set `HF_HOME`, weights will be cached under your user directory—on Linux this is usually `~/.cache/huggingface`. If the download fails midway, delete the partial folder and retry; do not resume in place."*
- **Pass 1 (Normal speed):** Spot branch points (`If`, `Unless`, `do not`).
- **Pass 2 (Fluency rep):** Re-read faster—aim for ~75% of the first-pass time.
- **Recall check:** Test yourself from memory right after (e.g., *"What do you do if the download fails midway?"* → delete the partial folder and retry; do not resume in place). Retrieval after a faster second read builds durable comprehension rather than an illusion of fluency.

---

## Key Takeaway

Whether reading an architecture design doc (`Problem -> Alternative -> Decision -> Trade-off`) or an arXiv abstract (`Claim -> Contrast -> Evidence`), structural move-labeling lets you extract the core message and produce a crisp one-sentence summary—even before you understand every technical term in the domain.
