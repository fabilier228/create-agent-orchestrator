# GitHub process

GitHub is the single source of truth for work state: issues = tasks, PRs = changes, labels = routing and status, milestones = phases.

## Labels
| Group | Values | Meaning |
|---|---|---|
| `type:` | `feature`, `bug`, `chore`, `docs`, `spike`, `epic` | kind of work (`epic` = tracking issue with a task list) |
| `area:` | <!-- GENERATE: backticked, comma-separated area slugs (5-10): one per feature/subsystem of this project, plus `infra` and `workflow` (and `db`, `i18n` when relevant) --> | what it touches (used to avoid parallel conflicts) |
| `size:` | `S`, `M`, `L` | S ≈ < 150 changed lines, M ≈ < 400, L = split if possible |
| `risk:` | `low`, `med`, `high` | `high` mandatory for <!-- GENERATE: comma-separated high-risk areas of this project (always include auth/permissions, migrations, secrets; add money, personal data, etc. when relevant) --> |
| `model:` | `haiku`, `sonnet`, `opus` | routing ([model-routing.md](model-routing.md)) |
| `effort:` | `low`, `medium`, `high`, `xhigh` | routing |
| `status:` | `ready`, `in-progress`, `paused`, `blocked`, `proposed` | lifecycle |
| (flags) | `needs-human`, `human-approved` | gate waiting for the owner / owner approved |

Milestones: {{MILESTONES}} ([roadmap](../product/roadmap.md)).

## Issue body
Template in `.github/ISSUE_TEMPLATE/task.md`. Required sections:
```md
## Context
Why this exists, link to epic / story (U#).
## Goal
One or two sentences.
## Acceptance criteria
- [ ] testable criterion (link U#/business rule)
## Docs to read
- docs/product/... (only what's needed)
## Out of scope
## Dependencies
Blocked by #.. / none
## Routing
model/effort + one-line rationale
```
An issue is `ready` only when all sections are filled and dependencies are merged.

## Branches, commits, PRs
- Branch `<issue>-<slug>` from the latest `origin/{{DEFAULT_BRANCH}}`. One issue = one branch = one PR.
- Conventional Commits ([conventions.md](../tech/conventions.md#git)).
- PR body (template `.github/pull_request_template.md`): `Closes #N`, summary, AC checklist (ticked), how it was tested (commands, test names, preview URL, screenshots for UI), risk notes, docs updated (y/n), doubts for the owner.
- Draft PR = work in progress (after `/stop` or an early-feedback request). Never merged.

## Merge policy
<!-- GENERATE: a table "| Condition | Who merges |" derived from the merge-policy decision ({{MERGE_POLICY_DECISION}}) and auto_merge_risk in config.md. Rows:
  - CI green + risk in auto_merge_risk (not high) + not draft + AC ticked → **orchestrator**, squash, delete branch
  - CI green + risk:high + not draft + AC ticked → **orchestrator** after one reviewer pass and at most one fix task for its `must` items, OR **owner** (label needs-human) if high is not in auto_merge_risk
  - CI red → nobody; goes back to an implementer
  - Changes to docs/product/decisions.md, docs/product/scope.md, docs/workflow/human-gates.md, CLAUDE.md → treated as risk:high, and only when the content was decided by the owner (in the session or on the issue) -->

Never force-push `{{DEFAULT_BRANCH}}`; never merge with failing required checks.

## Definition of Done
- [ ] CI green: {{CI_CHECKS}}.
- [ ] Every acceptance criterion covered by a test or by evidence in the PR.
- [ ] Docs updated if behaviour, schema, env vars or a convention changed.
<!-- GENERATE: optional stack-specific DoD items (e.g. "- [ ] Preview deploy loads (for app changes once hosting is linked)."). Delete this comment if none. -->
- [ ] No secrets, no debugging leftovers, no skipped tests.
- [ ] Follow-ups created as `status:proposed` issues, not left as TODOs in code.

## Bootstrap commands
Run once by the orchestrator in M0 (idempotent with `--force`):
```bash
L() { gh label create "$1" --color "$2" --description "$3" --force; }
for t in feature bug chore docs spike epic; do L "type:$t" 1D76DB "type"; done
for a in {{AREA_SLUGS_SPACE_SEPARATED}}; do L "area:$a" C5DEF5 "area"; done
for s in S M L; do L "size:$s" BFD4F2 "size"; done
L risk:low 0E8A16 "risk"; L risk:med FBCA04 "risk"; L risk:high B60205 "risk: reviewer pass before merge"
for m in haiku sonnet opus; do L "model:$m" D4C5F9 "routing"; done
for e in low medium high xhigh; do L "effort:$e" E6D5F9 "routing"; done
for st in ready in-progress paused blocked proposed; do L "status:$st" EDEDED "status"; done
L needs-human D93F0B "waiting for the owner"; L human-approved 0E8A16 "owner approved"
for m in {{MILESTONES_QUOTED_SPACE_SEPARATED}}; do gh api repos/{owner}/{repo}/milestones -f title="$m" >/dev/null || true; done
```
