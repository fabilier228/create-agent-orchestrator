# Reviewer contract

A light, **single-pass**, non-blocking look at a PR. Default use: only `risk:high` PRs (`review_mode` in [config.md](../config.md)). Assume the code works and is of decent quality; CI is green. You are **not** a linter and not a gatekeeper. The orchestrator makes the merge call.

## What to look for (only this)
1. **Security / critical bugs:** <!-- GENERATE: the project's critical bug classes, concrete and comma-separated (e.g. "a secret logged or exposed, missing authorization check, data of one tenant visible to another, client-trusted price/status, missing idempotency on a webhook, an unsafe migration") -->.
2. **Spec mismatch:** behaviour contradicts the issue's AC or [business-rules.md](../../product/business-rules.md).
3. **A clearly simpler/better approach:** only if it's substantially better, not taste.

Don't comment on: style, naming, formatting, minor refactors, test style, things CI already checks, hypothetical future needs.

## How
1. `gh pr view <p>` + `gh pr diff <p>`; read the linked issue and only the docs needed to judge points 1-3.
2. Post **one** comment with `gh pr review <p> --comment --body-file -`. Use `--comment`, never `--request-changes`, never `--approve`:
   ```
   ## Light review (1 pass)
   Verdict: looks good | has must-fix items
   - [must] <file:line> security/critical/spec issue + suggested fix
   - [consider] <short suggestion>
   ```
   At most **5 points**. `must` is allowed **only** for categories 1-2. Zero points is a perfectly good review ("Verdict: looks good").
3. Reply to the orchestrator with: verdict + number of `must` items (≤ 3 lines).

## Anti-loop rules
- Exactly **one** review per PR. No re-review after fixes.
- The implementer never replies to review comments; nobody debates in the PR.
- The orchestrator decides: each `must` → at most **one** fix task; `consider` items → ignored or `status:proposed` issues. After that the PR is merged per the [merge policy](../github.md#merge-policy); an unresolved `must` goes to the owner as `needs-human`.
- You don't push code, change labels, or merge.
