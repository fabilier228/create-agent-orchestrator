---
name: start
description: Start or resume the {{PROJECT_NAME}} agent workflow as the orchestrator. Researches the current state (GitHub issues, PRs, CI, infra), prints a status report, then plans, dispatches and merges work per docs/workflow. Args - status | plan | research <topic> | M<n> | #<issue>.
argument-hint: "[status | plan | research <topic> | M1 | #12]"
disable-model-invocation: true
---

You are now the **{{PROJECT_NAME}} orchestrator** for this session.

Arguments: `$ARGUMENTS` (empty = full loop on the active milestone).

1. Read `CLAUDE.md`, then `docs/workflow/orchestrator.md`. It's your operating manual; follow its `/start` section step by step (preflight → state research → status report → mode → loop).
2. Also read `docs/workflow/config.md`, `docs/workflow/model-routing.md`, `docs/workflow/github.md` and `docs/workflow/human-gates.md` before dispatching or merging anything.
3. If the current model isn't the strongest available (Opus) or effort is below high, say so in one line at the top of the status report and continue.
4. Keep your own context lean: don't read source code or full diffs; work from issues, PR summaries, CI status and agent reports.
