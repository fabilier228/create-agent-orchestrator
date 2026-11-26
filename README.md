<div align="center">

# 🤖 create-agent-orchestrator

**Turn a one-page app idea into a project that Claude Code agents build end to end.**

[![npm](https://img.shields.io/npm/v/@fabilier228/create-agent-orchestrator?color=cb3837&logo=npm)](https://www.npmjs.com/package/@fabilier228/create-agent-orchestrator)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
![Node](https://img.shields.io/badge/node-%E2%89%A518-339933?logo=node.js&logoColor=white)
![Claude Code](https://img.shields.io/badge/Claude%20Code-skill-d97757)
![Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen)

```bash
npx @fabilier228/create-agent-orchestrator
```

</div>

---

You write a short markdown file about the app you want. The `/new-project` skill **interviews you in plan mode** and fills the gaps: personas, scope, business rules, stack, risks, workflow. Once you approve the plan, it generates everything an **orchestrator agent** needs to plan, dispatch, review and merge the work on GitHub. You stay in charge of the risky decisions.

## ✨ What you get

| | Generated | Purpose |
|---|---|---|
| 📜 | `CLAUDE.md` | hard rules for every agent + a map of the docs |
| 🎯 | `docs/product/` | overview & hypotheses, MUST / SHOULD / WON'T, user stories with acceptance criteria, business rules, one page per feature, decision log, roadmap (M0 → M2) |
| 🛠️ | `docs/tech/` | stack, architecture, data model, security, testing, environments, conventions, tooling, runbook |
| 🔁 | `docs/workflow/` | the orchestrator's operating manual, model routing (Haiku / Sonnet / Opus per task), GitHub process, human gates, agent contracts |
| ⚙️ | `.claude/` | `/start` & `/stop` skills, `implementer` · `reviewer` · `researcher` agents, permission allow/deny lists |
| 🐙 | `.github/` | issue & PR templates, CI workflow |

The **workflow is fixed and battle-tested**. The **product and tech docs are written for your app**, so they're specific and testable, not lorem ipsum.

## 🧭 How the generated project runs

```
 you ──/start──► ORCHESTRATOR  (main session, Opus, high effort)
                   │ 1. reads state from GitHub (the only source of truth)
                   │ 2. merges green PRs / routes red ones back
                   │ 3. turns the roadmap into issues (model · effort · risk labels)
                   │ 4. dispatches implementers in parallel git worktrees
        ┌──────────┼───────────────┬──────────────────┐
        ▼          ▼               ▼                  ▼
   IMPLEMENTER  IMPLEMENTER     REVIEWER          RESEARCHER
   haiku/sonnet/opus            risk:high only     on demand
   issue → branch → PR          one pass, ≤ 5 pts  dated note → docs PR
        └──────── PR + CI ─────────┴──────────────────┘
                   │
      green CI → merged per your merge policy
      anything only you can decide → label `needs-human`
 you ──/stop───► WIP pushed as draft PRs + resume notes + session summary
```

- **Cheap by design:** each task gets the cheapest model that can do it right, with escalation rules when it fails.
- **Small contexts:** agents read only the docs their issue lists. The orchestrator never reads big diffs.
- **Safe:** no pushes to `main`, no force-push, no production / live keys / paid plans without a human gate.
- **Resumable:** `/stop` leaves draft PRs and resume notes, and the next `/start` picks up from GitHub.

## 🚀 Quick start

**1. Install the skill** in your new, empty project folder:
```bash
npx @fabilier228/create-agent-orchestrator            # → ./.claude/skills/new-project/
```
Or install it once for every project on your machine:
```bash
npx @fabilier228/create-agent-orchestrator --global   # → ~/.claude/skills/new-project/
```

**2. Describe your app** in `app-idea.md`, in any language: what it does, for whom, a usage scenario, and how it makes money (if it does). Half a page is enough.

**3. Run the skill** in Claude Code (Opus with `/effort high` recommended):
```
/new-project ./app-idea.md
```

**4. Answer the interview.** Claude summarizes your idea, lists the gaps and asks about them in five short rounds:

| Round | Topics |
|---|---|
| R1 Product | name, one-liner, the one hypothesis to test, personas, stage |
| R2 Scope & rules | MUST/SHOULD/WON'T, business rules, edge cases, multi-tenancy |
| R3 Stack & infra | preset or custom stack, cost limits, region, payments, integrations |
| R4 Risk & compliance | high-risk areas, human gates, personal data, languages |
| R5 Workflow | merge policy, parallelism, repo visibility, milestones |

**5. Approve the plan.** The files are generated and validated (no leftover placeholders, every link and anchor resolves, valid JSON, required files present).

**6. Go:** follow `docs/workflow/setup.md`, then type **`/start`**. The first session asks for your approval to create the GitHub repo, then creates the labels and milestones and plans M0.

## 🧩 Presets & addons

| Type | Name | What it brings |
|---|---|---|
| Stack preset | `nextjs-supabase-vercel` | Next.js App Router + TypeScript, Supabase (Postgres, Auth, pg_cron), Vercel, pnpm, Vitest, Playwright, GitHub Actions, free-tier rules, MCP servers, permissions |
| Addon | `payments-stripe` | money-safety rules (paid only after a verified webhook, idempotency, one-way statuses), test-mode gates, `docs/tech/payments.md` skeleton |

No preset fits? Pick **custom** in the interview, and Claude writes the tech docs, CI and permissions for your stack.

## 🗂️ Repository layout

```
bin/cli.mjs                  npx installer (zero dependencies)
skill/
├── SKILL.md                 the procedure Claude follows
├── references/
│   ├── interview.md         question bank, and which file each answer fills
│   └── generation.md        variables, generation rules, quality bar, examples
├── scripts/check.mjs        validator for a generated project
└── templates/
    ├── core/                stack- and domain-agnostic templates
    ├── presets/             stack presets
    └── addons/              optional modules
```

Templates use two kinds of slots: `{{VARIABLE}}` for simple values, and `<!-- GENERATE: instruction -->` for sections Claude writes from the interview.

## 🔧 Extending

- **New stack preset:** add `skill/templates/presets/<name>/preset.md` with a one-line summary, the files it ships, values for the variables, fragments for GENERATE blocks and tech-doc defaults (see `nextjs-supabase-vercel`). Ship `ci.yml`, `settings.fragment.json` and `mcp.json` as needed.
- **New addon:** add `skill/templates/addons/<name>/addon.md` with a "target file → addition" table and skeletons for any new docs.
- Keep `templates/core` free of product and vendor specifics: those belong in presets, addons or the interview.

Test local changes without publishing:
```bash
cd /tmp/some-empty-dir && npx /path/to/create-agent-orchestrator
node /path/to/create-agent-orchestrator/skill/scripts/check.mjs .   # validate a generated project
```

## 📄 License

[MIT](LICENSE) © Jakub Kunikowski
