---
name: implement
description: "Implement a piece of work based on a spec or set of tickets."
disable-model-invocation: true
---

Implement the work described by the user in the spec or tickets.

Use /tdd where possible, at pre-agreed seams.

Run typechecking regularly, single test files regularly, and the full test suite once at the end.

Once done, use /code-review to review the work.

Before committing, run the repo's knowledge closeout checklist in
`docs/agents/implement-closeout.md` (if that file exists). Promote any new
glossary terms, ADRs, facts/invariants, or module-boundary updates it requires.
If the file does not exist, skip silently.

Commit your work to the current branch.
