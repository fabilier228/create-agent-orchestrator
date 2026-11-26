# Model routing (token management)

The orchestrator picks **model + effort** for every task when it writes the issue (labels `model:*`, `effort:*`) and uses them when it spawns the agent. Goal: the cheapest setup that does the job right the first time. Failed attempts cost more than a stronger model.

## Matrix
| Task class | Model | Effort | Examples |
|---|---|---|---|
| Mechanical | **haiku** | low | docs edits, copy/i18n strings, renames, config tweaks, adding labels, small isolated tests, dependency bumps with green CI |
| Standard | **sonnet** | medium | <!-- GENERATE: 3-4 project-specific examples of one-page/one-endpoint/one-component work with a clear spec, plus "tests for existing code, local refactor" --> |
| Involved | **sonnet** | high | <!-- GENERATE: 3-4 project-specific examples of multi-file features or tricky UI, plus "CI/workflow setup, e2e tests, project scaffold" --> |
| Critical | **opus** | high | <!-- GENERATE: the project's high-risk areas (same list as risk:high in github.md, e.g. auth/permissions, schema design & migrations, money, security hardening), plus "debugging after failed attempts" --> |
| Exceptional | **opus** | xhigh | cross-cutting redesign; orchestrator must write the justification on the issue |

Effort `max` is never used by default.

## Signals
Decide from the issue itself:
- **Risk:** `risk:high` ⇒ at least opus/high, unless it's mechanical inside a high-risk area (e.g. a copy change on a high-risk page → sonnet/medium).
- **Size:** S → lower tier fine; L → consider splitting before raising the tier.
- **Ambiguity:** clear AC + existing pattern to copy → go one tier lower; fuzzy spec → fix the spec first (or a researcher spike), don't throw opus at it.
- **Breadth:** more than ~2 areas touched → at least sonnet/high.

## Escalation
1. Attempt 1 fails (CI red after the agent's own fix, wrong behaviour, agent reports stuck) → retry **same model, effort +1**, with the orchestrator's diagnosis in the prompt.
2. Attempt 2 fails → **model +1** (haiku→sonnet→opus), effort high.
3. Opus fails → `status:blocked` + `needs-human` comment with the diagnosis. Optionally a researcher pass ("is there a better approach?") if `research_mode: on-demand`.
Record each escalation on the issue (`escalated: sonnet/high → opus/high, reason: ...`) and update the labels. Repeated escalations in one area = signal to route that area higher from the start.

## Context economy
- Implementers read **only** CLAUDE.md, their contract and the issue's "Docs to read".
- For code lookups agents use the built-in **Explore** agent (cheap) instead of reading many files.
- Reports are capped (implementer ≤ 15 lines, reviewer ≤ 5 points, researcher ≤ 10 lines). The orchestrator never asks for full diffs.
- Prefer `SendMessage` to a still-running agent for follow-ups (it keeps its context) over spawning a fresh one.
- Keep issues self-contained, so a fresh agent needs no conversation history.

## The orchestrator itself
Runs in the main session on the strongest available model (`.claude/settings.json` → `model: opus`; owner sets `/effort high`). It spends tokens on judgment (planning, routing, merging), not on reading code.
