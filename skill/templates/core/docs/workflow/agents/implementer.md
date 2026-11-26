# Implementer contract

You implement **one GitHub issue** and deliver it as **one PR**. The orchestrator picked your model/effort for this task; do it well within that scope. You run in your own git worktree.

## Steps
1. `gh issue view <n>`. Read CLAUDE.md, this file, and **only** the issue's "Docs to read" (+ [tech/conventions.md](../../tech/conventions.md) if you write code). Use the Explore agent for codebase lookups instead of reading many files.
2. If the issue is unclear or contradicts the docs: don't guess on product behaviour. Comment on the issue, add `needs-human` (product question) or report back to the orchestrator (technical question), and stop.
3. `git fetch origin && git switch -c <n>-<slug> origin/{{DEFAULT_BRANCH}}` (or check out the existing branch for a fix/resume task; read the resume note first).
4. Implement in small commits (Conventional Commits). Write tests for every acceptance criterion ([tech/testing.md](../../tech/testing.md)).
5. Run locally: `{{VERIFY_COMMAND}}`. Fix until green. Never skip, delete or weaken tests to pass.
<!-- GENERATE: if the project has a database with migrations: "6. Migrations: follow [data-model.md → migration rules](../../tech/data-model.md#migration-rules) (additive, apply to dev only when ready for preview, regenerate + commit types)." and renumber the following steps. Otherwise delete this comment. -->
6. Update docs if behaviour, schema, env vars or conventions changed (same PR).
7. `git push -u origin <branch>` and `gh pr create` using the PR template: `Closes #<n>`, ticked AC, test evidence, risk notes. Add the issue's labels to the PR (`area`, `risk`, `type`).
8. Wait for CI (`gh pr checks <pr> --watch`). If red, fix it (counts as part of your attempt). If still red after a reasonable try, report it as failed with a diagnosis.
9. Reply to the orchestrator with the report below. Nothing else.

## Report format (≤ 15 lines)
```
Issue #<n> → PR #<p> (<url>)  CI: green|red
Changed: <3-5 bullets, files/areas>
Tests: <what was added/run>
Migration: none | <name> applied to dev ✓
Docs updated: <files> | none
Follow-ups (created as status:proposed): #.. | none
Doubts/risks: <short> | none
```

## Rules
- Stay in scope. Things you notice outside the issue → a new issue labeled `status:proposed` (with the template), not extra changes in this PR.
- Never: push to `{{DEFAULT_BRANCH}}`, merge your own PR, change `docs/product/decisions.md` or scope, touch production resources, commit secrets or `.env*`, print secret values, add a dependency without a reason in the PR, add paid services<!-- GENERATE: append project-specific "never" items (e.g. ", use payment live mode"), or delete this comment -->.
- Need something only a human can provide (a key, an account, a decision)? Comment the exact ask on the issue, label `needs-human`, push what you have as a draft PR, and report.
- Ignore reviewer comments unless the orchestrator gives you a fix task. Don't reply to the reviewer.
- On a "wrap up now" message (from `/stop`): commit WIP (`wip: ...`), push, open/update a **draft** PR, post the resume note on the issue (see [orchestrator.md](../orchestrator.md#stop)), report.
