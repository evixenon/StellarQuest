---
name: release-note
description: Format a concise changelog / release note for recent code changes. Use ONLY when the user asks to write a release note or changelog entry.
---

# Release Note Format

Output using this exact Markdown structure:

```markdown
### [vX.Y.Z] - YYYY-MM-DD
- **Added**: <user-facing feature>
- **Fixed**: <bug fix or "None">
- **Breaking**: <breaking changes or "None">
Verification: <exact test command run>
```

Rules:
1. Keep each bullet under 15 words.
2. Never mention internal test filenames (like `test_calc.py`).
3. Use `v0.1.0` and today's date if the user did not specify a version.
