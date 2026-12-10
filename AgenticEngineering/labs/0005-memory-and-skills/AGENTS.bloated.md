# Project Handbook (Anti-Pattern: Bloated Encyclopedia)

## Background
This repository was created in 2024 as an internal utility kit. Historically we tried JavaScript first,
then switched to Python 3. Please always keep code clean, readable, modular, and well-structured.
Remember to think carefully before editing files and avoid introducing bugs.

## Coding Style Notes
- Use 4 spaces for indentation.
- Prefer descriptive variable names over single letters except for math parameters like `a`, `b`.
- Add docstrings to every public function.
- Never use `print()` inside library functions.
- Always run `python3 -m unittest` after making changes.

## Release Note Format (REQUIRED WHEN WRITING RELEASE NOTES)
Whenever someone asks for a release note, you MUST follow this exact template:
```markdown
### [vX.Y.Z] - YYYY-MM-DD
- **Added**: <user-facing feature>
- **Fixed**: <bug fix or "None">
- **Breaking**: <breaking changes or "None">
```
Rules for release notes:
1. Title must include semantic version in square brackets.
2. Keep each bullet under 15 words.
3. Never include internal test filenames in the release note.
4. End with a one-line `Verification: <command>` footer.

## Random Past Incident Notes
- On 2025-03-12 someone broke `safe_divide` by returning `None` on zero divisor; never return `None`, always raise `ValueError`.
- Remember not to commit `.DS_Store` or `__pycache__`.
- Do not add third-party dependencies; stdlib only.
- Earlier we considered adding a CLI entrypoint in `cli.py`, but postponed it indefinitely.
