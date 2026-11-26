# Interview guide

How to turn a loose app spec into decisions. Runs in plan mode, with AskUserQuestion.

## Ground rules
- **Speak the user's language** (the language of the spec or of their messages). Docs are written in the docs language decided in R4.
- **Ask only what the spec doesn't answer.** Before each round, list what the spec already settles and skip those questions. Never ask something you could decide with a sensible default; state the default instead ("I'll assume X unless you say otherwise").
- **≤ 4 questions per AskUserQuestion call**, 2-4 options each, your recommendation first with "(Recommended)". Each question must stand on its own (the user may only see the dialog).
- Prefer concrete options over open questions. Use `preview` for comparing scope lists, schemas or layouts.
- Free-text follow-ups are fine when options don't fit (names, numbers, thresholds).
- Stop when nothing **blocking** is left. Non-blocking unknowns become decisions with status **open** (with your recommendation) or facts marked `[to verify]`.
- Typical total: 3-6 AskUserQuestion calls. More only if the spec is very thin.

## Before R1: spec analysis (show it to the user as text)
1. 5-line summary of the app in your own words.
2. Detected: personas, features, business rules, integrations, money flows, personal data.
3. Gaps and contradictions, ranked by impact on scope/architecture.
4. Your proposed MUST/SHOULD/WON'T split (to be confirmed in R2).

## R1 Product
| Ask about | Feeds |
|---|---|
| Project name + slug (repo name, kebab-case) | `{{PROJECT_NAME}}`, `{{PROJECT_SLUG}}`, glossary |
| One-liner (what for whom) | `{{ONE_LINER}}`, CLAUDE.md, overview |
| The one question this stage must answer (hypothesis) + how success is measured | overview hypotheses, analytics, scope header, launch checklist (business) |
| Personas (2-4) and what must work for each | overview personas, user stories, features |
| Stage: PoC / MVP / production | `{{STAGE}}`, scope boundaries, roadmap |

## R2 Scope and rules
| Ask about | Feeds |
|---|---|
| Confirm/adjust the proposed MUST / SHOULD / WON'T (use a preview with the lists) | scope.md, features/*, roadmap epics |
| Ambiguous business rules: limits, defaults, ordering, statuses, time windows, validation, who can do what | business-rules.md, user-story AC, decisions |
| Edge cases you found (duplicates, concurrency, time zones, retries, abuse) | user-stories edge cases, testing must-haves |
| Multi-tenancy: one deployment for many customers/organizations? | architecture, data model, security |
| Analytics events needed to answer the hypotheses | overview analytics, data model |

## R3 Stack and infra
| Ask about | Feeds |
|---|---|
| Preset or custom stack (list presets from `templates/presets/*/preset.md` with their one-line summary; recommend one when it fits) | everything in docs/tech, settings.json, .mcp.json, CI |
| Custom only: language/framework, hosting, database, auth, test tools, package manager, CI | stack.md, environments, conventions, commands, verify command |
| Cost stance: free tiers only? budget? | CLAUDE.md hard rule, human gates (money & cost), environments limits |
| Data residency / region | stack, compliance, setup |
| Addons (list `templates/addons/*/addon.md`): payments? → then: payment model (who receives money, fees), what counts as paid, refunds policy | addon files, decisions, business rules |
| Other integrations (email, maps, AI APIs, ...) | stack, tooling, setup, human gates |
| Auth method and roles | security, features, data model |

## R4 Risk, gates, compliance, language
| Ask about | Feeds |
|---|---|
| High-risk areas (propose: auth/permissions, migrations, secrets + money/personal data when present) | github.md risk:high, model-routing Critical, reviewer bug classes, security |
| Anything that must always wait for the owner beyond the defaults | human-gates.md |
| Personal data, age limits, consents, legal pages, retention | compliance.md, features, launch checklist (legal) |
| Docs language (default English) and UI languages | `{{DOCS_LANGUAGE}}`, `{{UI_LANGUAGES}}`, i18n conventions, decisions |

## R5 Workflow
| Ask about | Default | Feeds |
|---|---|---|
| Merge policy | orchestrator merges every PR on green CI; `risk:high` after one reviewer pass | `{{AUTO_MERGE_RISK}}` (`[low, med, high]`), `{{MERGE_POLICY_DECISION}}`, github.md merge policy, human-gates Merging row |
| Alternative | owner merges `risk:high` | `{{AUTO_MERGE_RISK}}` = `[low, med]` |
| review_mode | `risk-high` | `{{REVIEW_MODE}}` |
| research_mode | `on-demand` | `{{RESEARCH_MODE}}` |
| max_parallel implementers | `2` | `{{MAX_PARALLEL}}` |
| max issues per session | `10` | `{{MAX_ISSUES_PER_SESSION}}` |
| GitHub repo visibility | `private` | `{{REPO_VISIBILITY}}` |
| Default branch | `main` | `{{DEFAULT_BRANCH}}` |
| Milestones | `M0 Bootstrap`, `M1 Core <STAGE>`, `M2 Launch-ready` | `{{MILESTONES}}`, roadmap, `{{CORE_MILESTONE}}`, `{{LAUNCH_MILESTONE}}` |

Workflow questions usually fit in one call: ask merge policy + parallelism + visibility, and state the other defaults.
