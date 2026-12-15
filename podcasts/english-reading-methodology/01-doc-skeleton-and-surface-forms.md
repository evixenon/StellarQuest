> **Topic:** Document Skeleton & Surface Forms in Technical English  
> **Source:** `NativeEnglishReader/lessons/0001-doc-skeleton.html`, `NativeEnglishReader/reference/surface-forms-algo.html`

# Document Skeleton and Surface Forms

Before reading every word of an English technical document, learn to see its bones. Most algorithm and engineering docs—whether PyTorch, NumPy, Kubernetes, gRPC, or internal wikis—share a predictable layout and vocabulary pattern. Recognizing the skeleton and recurring surface forms cuts lookup fatigue before you even hit unfamiliar domain terms.

---

## 1. The Five-Section Skeleton of Technical Docs

Skimming the skeleton tells you where to spend deep-reading time and what to skip on a first pass. Inside English tutorials, each section often repeats this same mini-structure (`Overview -> Steps -> Notes`).

1. **Overview / Introduction** — *What is this?* Usually one paragraph. Read this first.
2. **Prerequisites / Before you begin** — *What do you need installed or already know?* Scan quickly for blockers.
3. **Quick start / Getting started** — *Shortest path to a working example.* Tutorials live here. Read this when your immediate goal is runnable code.
4. **Reference / API / Parameters** — *Every field, type, and default.* Treat this as a dictionary: look things up later when you hit an unknown symbol, not on your first read.
5. **Notes / Limitations / See also** — *Edge cases, deprecation warnings, and external links.*

### First-Pass Reading Strategy

Follow this path instead of reading top-to-bottom:

`Overview` → `Prerequisites` (30 seconds) → `Quick start` (if you need to run code) → `Reference` (only when you hit an unknown symbol).

Primary companion concept: **MDN Page Types** (how documentation deliberately separates tutorials from reference pages).

---

## 2. Signal Words: Modal Verbs and Callout Boxes

English technical writing uses **modal verbs** (drawn from conventions such as the Google Developer Documentation Style Guide) to encode obligation, recommendation, permission, and risk:

| Signal Word | Meaning in Technical Docs | Example |
| :--- | :--- | :--- |
| **must** | Required — skip this and something breaks | "You *must* set `batch_size` before training." |
| **should** | Recommended — works without it, but not ideal | "You *should* normalize inputs for stability." |
| **may** | Optional — your choice | "You *may* pass a custom `seed`." |
| **must not** | Forbidden — causes an error or undefined behavior | "You *must not* call this from multiple threads." |

Callout boxes add urgency signals:

- **Note** — Extra context; usually safe to skim.
- **Warning** — Read carefully; indicates data loss, corruption, or security risk.
- **Deprecated** — Still works today, will be removed in a future version; look for the replacement.

---

## 3. Algorithm & ML Surface Forms (Four Recognition Types)

Instead of translating word-by-word, train yourself to recognize recurring **surface forms**—words and phrases that carry fixed technical meanings in algorithm and ML docs. They fall into four types:

| Recognition Type | Pattern | Examples |
| :--- | :--- | :--- |
| **Repurposed word** | Everyday English word with a specialized technical meaning | `memory` (= RAM/VRAM), `attention` (= neural mechanism) |
| **Fixed collocation** | Words that naturally stick together as one unit | `learning rate`, `fine-tune`, `warm up` |
| **Process phrase** | Describes a pipeline stage or execution bottleneck | `data loader bottleneck`, `forward pass` |
| **Doc formula** | Standard boilerplate found across APIs and specs | `deprecated in favor of`, `defaults to` |

### Training Surface-Form Cluster

| English Surface Form | Technical Concept |
| :--- | :--- |
| `epoch` | One full pass over the training dataset |
| `batch size` | Number of samples per gradient update step |
| `learning rate` / `lr` | Step size for weight updates |
| `fine-tune` | Train a pretrained model on a new task or dataset |
| `checkpoint` | Saved model weights at a specific point in training |
| `warmup steps` | Learning-rate ramp-up period at the start of training |
| `converge` | Loss stops improving meaningfully |
| `overfit` | Model memorizes the training set and fails to generalize |

### Inference & Performance Surface-Form Cluster

| English Surface Form | Technical Concept |
| :--- | :--- |
| `inference` / `eval mode` | Running a trained model for prediction rather than training |
| `forward pass` | Input → output through the network (no backward pass) |
| `throughput` | Examples processed per unit time |
| `latency` / `p99` | Delay; 99th-percentile worst-case delay |
| `bottleneck` | Slowest stage limiting overall pipeline speed |
| `OOM` / `out of memory` | GPU VRAM or host RAM exhausted |

### Standard Doc Formulas

| Formula Phrase | Meaning |
| :--- | :--- |
| `X is deprecated in favor of Y` | Stop using X; use Y instead (X will be removed later) |
| `defaults to` | The value used automatically when you pass nothing |
| `must be` / `should be` | Hard requirement vs. strong recommendation |
| `is undefined behavior` | Do not do this — results are not guaranteed or specified |

---

## Key Takeaway

You can open any unfamiliar English technical doc, identify its five sections in under a minute, spot obligation/risk signals (`must`, `should`, `may`, `must not`), and recognize domain surface forms as whole units rather than translating word by word.
