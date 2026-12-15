# StellarQuest Podcasts

This directory holds curated, cleaned Markdown source packs prepared for **Google NotebookLM (Gemini Notebook)** to generate **English Audio Overviews (podcasts)**, independent of the HTML lesson subprojects.

## Directory Convention

Each theme lives in its own subdirectory (`podcasts/<theme-slug>/`) and contains:

- `01-*.md`, `02-*.md`, ... — Clean English source files (HTML, interactive quizzes, navigation chrome, and UI prompts stripped) ready to upload directly into NotebookLM.
- `README.md` — Theme-specific NotebookLM setup guide: recommended source grouping for episodes, covered-source snapshot baseline, and ready-to-paste English Customize prompts. *(Do not upload `README.md` into NotebookLM; upload only the numbered source files.)*

## Append-Only Policy (只增不改原则)

1. **Immutable snapshots:** Once a podcast source file (`01-*.md`, `02-*.md`, ...) is created, treat it as a frozen snapshot — do **not** edit, overwrite, or regenerate it, even if the originating HTML lessons or reference sheets are later modified or rewritten.
2. **Extend with new files only:** When a course expands with enough new lessons or references to support another episode, add new numbered source files (e.g., `05-*.md`) in the same theme directory (or a new theme directory) covering strictly the newly added material.
3. **Track covered sources:** Each theme `README.md` records a **Covered Sources** snapshot baseline so future extensions only process genuinely new material.

## Default NotebookLM Prompt Preference

Include this instruction in every English Audio Overview Customize prompt to keep the pacing accessible for non-native listeners:

> `Use plain language style for non-native speaker, explain uncommon words or phrases.`

## Themes

| Theme | Directory | Source Subproject | Status |
| :--- | :--- | :--- | :--- |
| English Reading Methodology | [`english-reading-methodology/`](english-reading-methodology/README.md) | `NativeEnglishReader` | Ready |
