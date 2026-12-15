# 播客主题一：英语技术阅读与 AI 英文协作方法论（English Reading Methodology）

本目录整理自 `NativeEnglishReader` 的方法论课程与参考卡片，已剥离 HTML 标签、侧边栏脚本、交互测验与练习按钮文案，清洗为适合 **NotebookLM** 生成纯正英文播客的 Markdown 材料。

---

## 一、材料清单（上传 NotebookLM 时只传这 4 个文件）

| 文件 | 对应主题 | 来源 |
| :--- | :--- | :--- |
| [`01-doc-skeleton-and-surface-forms.md`](01-doc-skeleton-and-surface-forms.md) | 英文技术文档的五段骨架、信号词（`must/should/may`）与算法文档常见表层词块 | `0001-doc-skeleton`, `surface-forms-algo` |
| [`02-reading-moves-prose-and-abstracts.md`](02-reading-moves-prose-and-abstracts.md) | 脱离逐词翻译：工程长文四步结构（D）与论文摘要三步结构（E）、防走神复述法 | `0003-engineering-prose-moves`, `0004-paper-abstract-moves` 等 |
| [`03-ai-collaboration-cgcq-and-reply-skim.md`](03-ai-collaboration-cgcq-and-reply-skim.md) | 英文向 AI 提问框架（CGCQ / CGCQ+A）、二轮纠偏三行式与 RSC 速读回复法 | `0005-ai-prompt-frame`, `0006-cgcq-artifacts-followups` 等 |
| [`04-tech-environment-and-reading-calibration.md`](04-tech-environment-and-reading-calibration.md) | 构建个人英文技术环境（C++/CV/Tennis/AI Harness）、难度分级（A–F）与配速校准 | `0007-english-tech-environment`, `reading-levels`, `reading-timer-bands` 等 |

> **注意**：不要把本 `README.md` 上传进 NotebookLM，只上传上面的 `01`～`04` 四个 `.md` 文件即可。

---

## 二、NotebookLM 建本与分集建议

1. 在 NotebookLM 新建一个笔记本，命名建议：`English Reading Methodology`。
2. 点击 **Add sources**，将 `01`～`04` 这四个 `.md` 文件全部导入。
3. 在右侧 **Studio -> Audio Overview** 点击 **Customize（铅笔/设置图标）**，将输出语言设为 **English**。

### 推荐分集方案

#### 方案 A：拆成 2 期深聊（推荐，节奏最好、信息不稀释）

- **第 1 期：How to Read English Tech Docs & Papers Without Translating**
  - **勾选来源**：只勾选 `01` 和 `02`
  - **格式 / 长度**：`Deep Dive` / `Default`
  - **Customize 提示词（可直接复制粘贴）**：
    > Focus on practical reading mental models for non-native software and ML engineers: skimming the 5-part doc skeleton, reading modal verbs as risk signals, recognizing phrase clusters instead of translating word-by-word, and tracking structural moves in ADRs (Problem-Alternative-Decision-Tradeoff) and paper abstracts (Claim-Contrast-Evidence). Keep the discussion conversational with concrete examples, and avoid reciting reference tables verbatim. Use plain language style for non-native speaker, explain uncommon words or phrases.

- **第 2 期：Working in English with AI & Building Your Tech Environment**
  - **勾选来源**：只勾选 `03` 和 `04`
  - **格式 / 长度**：`Deep Dive` / `Default`
  - **Customize 提示词（可直接复制粘贴）**：
    > Focus on two themes: (1) symmetrical AI collaboration in English—structuring prompts with CGCQ+A, steering turn two with I-tried/Instead-I-got/Narrow, and skimming AI replies using RSC without triple re-reading; (2) building a personal English technical environment across domains (C++, computer vision, sports analytics, AI harnessing) and calibrating reading expectations (comprehension over raw WPM speed). Keep the tone insightful, practical, and natural, avoiding reading markdown tables line by line. Use plain language style for non-native speaker, explain uncommon words or phrases.

#### 方案 B：合为 1 期完整总览（想快速听完一遍全貌时用）

- **勾选来源**：全选 `01`、`02`、`03`、`04`
- **格式 / 长度**：`Deep Dive` / `Longer`
- **Customize 提示词（可直接复制粘贴）**：
  > Synthesize these four notes into a cohesive podcast episode for a non-native software/ML engineer who wants technical English to feel ordinary. Connect the three pillars: structural reading (doc skeleton, engineering prose moves, paper abstract moves), AI collaboration (CGCQ+A prompts and RSC reply skimming), and building a domain-specific English environment while valuing comprehension over speed. Use concrete examples from the text, keep the dialogue lively, and skip reciting tables verbatim. Use plain language style for non-native speaker, explain uncommon words or phrases.

---

## 三、已收录来源快照（只增不改基线）

`01`～`04` 为以下 15 份 `NativeEnglishReader` 原文在整理当时的**冻结快照**。即使原课程后续改动或重写，**也不要修改 `01`～`04`**；未来如新增足够内容制作下一期，请从 `05-*.md` 起只增不改地往后扩展：

- **Lessons**：`0001-doc-skeleton.html`、`0003-engineering-prose-moves.html`、`0004-paper-abstract-moves.html`、`0005-ai-prompt-frame.html`、`0006-cgcq-artifacts-followups.html`、`0007-english-tech-environment.html`
- **Reference**：`surface-forms-algo.html`、`engineering-prose-moves.html`、`paper-abstract-moves.html`、`ai-prompt-frame.html`、`cgcq-plus.html`、`reply-skim-shapes.html`、`tech-environment-landscapes.html`、`reading-levels.html`、`reading-timer-bands.html`
