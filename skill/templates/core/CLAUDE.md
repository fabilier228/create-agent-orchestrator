# {{PROJECT_NAME}}

{{ONE_LINER}} Current stage: **{{STAGE}}**.<!-- GENERATE: optionally one bold sentence with the single most important product invariant (e.g. "**Users' payments go straight to the merchant; we never hold money.**"). Delete this comment if there is none. -->

The project is built end-to-end by Claude Code agents. A human (the owner) approves risky steps.

## Where things are
| Need | Read |
|---|---|
| What the app does, rules, scope | [docs/product/](docs/product/README.md) |
| How it is built (stack, data, security, tests, envs) | [docs/tech/](docs/tech/README.md) |
| How agents work (orchestrator, routing, GitHub, gates) | [docs/workflow/](docs/workflow/README.md) |
| Decisions already made | [docs/product/decisions.md](docs/product/decisions.md) |

`docs/_archive/` holds the original human-written notes. **They are not authoritative**: never implement from them. If something seems missing from the new docs, raise it on the issue instead.

## Hard rules for every agent
1. **Read only what your task needs.** An issue lists its "Docs to read". Start there, not with the whole `docs/` tree.
2. **Every change goes through a GitHub issue and a PR.** Nothing is pushed straight to `{{DEFAULT_BRANCH}}`.
3. **Don't change product decisions or scope.** If you disagree or something is unclear, write it on the issue/PR and label it `needs-human`. See [human-gates.md](docs/workflow/human-gates.md).
4. **Secrets:** never commit keys or `.env*` files, never log secrets, never use production resources or live keys unless a human gate approved it.
<!-- GENERATE: 1-3 numbered project-specific hard rules from the interview (e.g. "**Money safety:** a payment counts only after a verified webhook. Never trust the client.", "**Free tiers only** (<services>). Never create paid resources or upgrade plans.", "**Personal data:** ..."). Insert them as rules 5, 6, ... and renumber the two rules below. -->
5. **Language:** code, docs, issues, PRs and commits in {{DOCS_LANGUAGE}}. The app UI is {{UI_LANGUAGES}}.
6. Keep docs truthful: if your change alters behaviour described in `docs/`, update that doc in the same PR.

## Commands (valid after M0 bootstrap)
{{COMMANDS}}
