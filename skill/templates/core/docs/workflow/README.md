# Agent workflow

{{PROJECT_NAME}} is built by Claude Code agents. One **orchestrator** (the main session, strongest model) plans work as GitHub issues and dispatches **implementers** (Haiku/Sonnet/Opus picked per task). Every change lands through a PR. A light **reviewer** looks at high-risk PRs, and an optional **researcher** handles open questions. The human owner approves risky steps.

## Big picture
```
 you ──/start──► ORCHESTRATOR (main session, Opus, high effort)
                   │  1. state research (GitHub = the only state)
                   │  2. merge / route PRs
                   │  3. plan: roadmap → issues (labels: model, effort, risk)
                   │  4. dispatch (≤ max_parallel, git worktrees)
        ┌──────────┼───────────────┬──────────────────┐
        ▼          ▼               ▼                  ▼
   IMPLEMENTER  IMPLEMENTER     REVIEWER          RESEARCHER
   haiku/sonnet/opus            risk:high only     on demand only
   issue → branch → PR          1 pass, comments   note → docs PR
        │                          │                  │
        └──────── PR + CI ─────────┴──────────────────┘
                   │
      green CI → merge per the merge policy in github.md
      anything the owner must decide → needs-human
 you ──/stop───► wrap up: WIP pushed, draft PRs, resume notes, summary
```

## Issue lifecycle
`proposed` → (orchestrator triage) → `ready` → `in-progress` → PR open → CI green → merged (issue auto-closed by `Closes #N`)
Side states: `paused` (after /stop), `blocked` (dependency or failed escalation), `needs-human` (gate).

## Files
| File | For |
|---|---|
| [orchestrator.md](orchestrator.md) | orchestrator's operating manual: `/start`, loop, `/stop` |
| [model-routing.md](model-routing.md) | choosing model + effort per task (token management) |
| [github.md](github.md) | labels, milestones, issue/PR format, merge policy, Definition of Done |
| [agents/implementer.md](agents/implementer.md) | implementer contract |
| [agents/reviewer.md](agents/reviewer.md) | reviewer contract + anti-loop rules |
| [agents/researcher.md](agents/researcher.md) | researcher contract |
| [human-gates.md](human-gates.md) | what always needs the owner + pre-launch checklist |
| [config.md](config.md) | toggles (review mode, parallelism, session budget...) |
| [setup.md](setup.md) | one-time setup by the owner |

## How to run
1. One-time: do [setup.md](setup.md).
2. Open Claude Code in the repo (model Opus, `/effort high`), type **`/start`**. Variants: `/start status`, `/start plan`, `/start M1`, `/start #12`, `/start research <topic>`.
3. To end a session cleanly: **`/stop`**.
4. Between sessions, check GitHub for `needs-human` issues/PRs. That's where agents wait for you.

Claude Code wiring: `.claude/skills/{start,stop}/SKILL.md`, `.claude/agents/{implementer,reviewer,researcher}.md`, `.claude/settings.json`. These files are thin and point back here, so the logic lives in these docs.
