# {{PROJECT_NAME}} docs

Single source of truth for building {{PROJECT_NAME}} with agents. Three areas, each with its own index.

| Area | What it answers | Index |
|---|---|---|
| **product/** | What are we building and why? Scope, rules, features, decisions, roadmap | [product/README.md](product/README.md) |
| **tech/** | How is it built? Stack, architecture, data model, security, tests, environments, conventions | [tech/README.md](tech/README.md) |
| **workflow/** | How do agents work? Orchestrator, model routing, GitHub process, agent contracts, human gates | [workflow/README.md](workflow/README.md) |

`_archive/` = original notes kept for history. Not authoritative.

## Reading order per role
| Role | Always | Then |
|---|---|---|
| Orchestrator | `/CLAUDE.md`, [workflow/orchestrator.md](workflow/orchestrator.md), [workflow/config.md](workflow/config.md) | [model-routing](workflow/model-routing.md), [github](workflow/github.md), [roadmap](product/roadmap.md), [human-gates](workflow/human-gates.md) |
| Implementer | `/CLAUDE.md`, [workflow/agents/implementer.md](workflow/agents/implementer.md) | the "Docs to read" in its issue + [tech/conventions.md](tech/conventions.md) |
| Reviewer | `/CLAUDE.md`, [workflow/agents/reviewer.md](workflow/agents/reviewer.md) | docs linked from the PR's issue |
| Researcher | `/CLAUDE.md`, [workflow/agents/researcher.md](workflow/agents/researcher.md) | docs relevant to the question |
| Human owner | this file, [workflow/setup.md](workflow/setup.md), [workflow/human-gates.md](workflow/human-gates.md) | [product/overview.md](product/overview.md) |

## Writing rules for docs
- {{DOCS_LANGUAGE}}. Each file opens with a 1-3 line summary. Aim for under ~200 lines per file.
- Link, don't duplicate. One fact lives in one place.
- `[to verify]` marks a legal/financial/vendor fact a human must confirm. Agents never treat it as settled.
- Changing a decision → [product/decisions.md](product/decisions.md) via human gate.
