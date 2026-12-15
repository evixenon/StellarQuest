> **Topic:** Working with AI in English — CGCQ, CGCQ+A, Turn-2 Follow-ups, and Reply Skimming  
> **Source:** `NativeEnglishReader/lessons/0005-ai-prompt-frame.html`, `NativeEnglishReader/reference/ai-prompt-frame.html`, `NativeEnglishReader/lessons/0006-cgcq-artifacts-followups.html`, `NativeEnglishReader/reference/cgcq-plus.html`, `NativeEnglishReader/reference/reply-skim-shapes.html`

# Collaborating with AI in English: CGCQ and Reply Skimming

Describing a technical problem clearly in English so an AI gives actionable answers—and then skimming the AI's reply without re-reading it three times—is the exact mirror image of structural reading. Instead of decoding someone else's moves, you **write** in fixed structural blocks and **skim** replies by shape.

---

## 1. The CGCQ Prompt Frame

Four blocks, always in the same order: **Context → Goal → Constraint → Question**. This structure works consistently across coding agents and chat assistants (Cursor, ChatGPT, Claude, Copilot, etc.).

| Block | Typical Starters | What It Answers |
| :--- | :--- | :--- |
| **C · Context** | *I'm …*, *I have …* | What are you doing? Tech stack, data, current state. |
| **G · Goal** | *I want to …*, *I need …* | What concrete outcome do you need? |
| **C · Constraint** | *I can't …*, *I must keep …* | Hard limits—memory, deadline, API contract, no refactor. |
| **Q · Question** | *What should I … first?*, *Should I …* | One specific ask—not three bundled questions. |

### Why Constraint Matters Most (and the Common Anti-Pattern)

Jumping straight to **Q** (for example: *"my dataloader slow on multi gpu please help"* or *"fix my slow model"*) forces the AI to guess your Context and Constraints, producing generic advice. **Constraint** is the block that prevents the AI from suggesting impossible fixes (like changing your model architecture or dropping sequence length when you cannot).

### Worked Example

- **Context:** I'm fine-tuning a 7B LLM with LoRA on 4× A100s; current step time is 2.1 s.
- **Goal:** I want to cut step time by ~30% for this week's deadline.
- **Constraint:** I can't change the base model or reduce sequence length; GPU memory is already at 92%.
- **Question:** What data-loader or distributed settings should I try first?

*(Practical fluency tip: If you stall on a precise English word while drafting or speaking a CGCQ prompt, use a simpler synonym and keep moving—structure first, terminology later.)*

---

## 2. Leveling Up to CGCQ+A (Attaching Artifacts)

Once basic CGCQ feels natural, increase information density by attaching an **Artifact** inside Context (or immediately after it). The AI cannot guess runtime errors, code bugs, or profiler numbers.

| Artifact Type | When to Use | Lead-in Phrase |
| :--- | :--- | :--- |
| **Error** | Crash, exception, CI failure | *Here's the traceback:* |
| **Code** | Bug inside a function | *Relevant snippet:* |
| **Metrics** | Performance or accuracy drift | *Numbers:* |
| **Diff** | Regression after a change | *What changed:* |

### Example A — Error Artifact

- **Context:** I'm running PyTorch 2.2 DDP training on 4 GPUs. *Traceback:* `RuntimeError: Expected to have finished reduction in the prior iteration before starting a new one.`
- **Goal:** I want this epoch to finish without crashing.
- **Constraint:** I can't remove DDP; single-GPU is too slow for our deadline.
- **Question:** Which unused-parameter or gradient-as-bucket-view setting should I check first?

### Example B — Metrics Artifact

- **Context:** ResNet-50 on ImageNet, single A100. *Numbers:* step time 420 ms, GPU util 61%, dataloader wait 38% of step.
- **Goal:** I want GPU util above 85% without OOM.
- **Constraint:** Batch size is already maxed at 256; I can't change the model.
- **Question:** Should I tune `num_workers`, `prefetch_factor`, or pinned memory first?

---

## 3. Steering Turn Two: The Follow-Up Triple

When the AI's first answer misses or only partially helps, **do not restart from scratch**. Steer turn two with a tight three-line follow-up:

1. **I tried …** (what you actually executed from the first answer)
2. **Instead I got …** (the real measured outcome or new error)
3. **Narrow:** … (explicitly scope the next answer to one file, layer, or setting)

### Worked Follow-Up Example

- **I tried** setting `num_workers=8` and `pin_memory=True` as suggested.
- **Instead I got** step time 410 ms (was 420 ms)—GPU util is still 63%.
- **Narrow:** Only suggest changes inside `DataLoader` construction—not model or optimizer.

---

## 4. Skimming AI Replies Without Re-Reading (Three Shapes)

Just as you skim paper abstracts by moves, do not decode an AI response word-for-word on the first pass. Identify the reply's **shape** and scan its slots first.

| Shape | When It Appears | Scan Order |
| :--- | :--- | :--- |
| **RSC** | How-to or debugging replies with steps | **R**ecommendation → **S**teps → **C**aveat |
| **AF** | Short factual or yes/no questions | **A**nswer (line 1) → **F**ollow-up question (if any) |
| **FB** | Code-heavy replies | **F**irst comment line → **B**lock signature / imports |

*(Fallback for any unexpected shape: read the first sentence + any bullet points or code blocks + the last sentence.)*

### RSC in Action

In a typical debugging reply, **RSC** maps to three targets:
- **Recommendation** (Opening sentence or *"I'd …"*): *"I'd raise `prefetch_factor` to 4 and enable `persistent_workers=True` before touching the model."*
- **Steps** (Numbered list / imperatives): *(1) Set `prefetch_factor=4`. (2) Set `persistent_workers=True`. (3) Profile one epoch with `torch.profiler`.*
- **Caveat** (*However / Note / If this fails* — when the fix breaks): *"However, `persistent_workers` increases RAM—watch host OOM if workers hold large tensors."*

Spotting the **Caveat** early saves you from trading a GPU bottleneck for a host out-of-memory crash.

---

## Key Takeaway

Good English AI collaboration is symmetrical: pack **Context + Artifact, Goal, Constraint, Question** on the way in, steer misses with **I tried / Instead I got / Narrow**, and extract answers on the way out by scanning **Recommendation → Steps → Caveat**.
