# One-time setup (owner)

What the owner does once before the first `/start`.{{COST_SENTENCE}} Tip: run commands from inside Claude Code with the `!` prefix (e.g. `! gh auth login`) so the output lands in the session.

## 1. Local tools
- `git` and `gh` (GitHub CLI): `gh auth login` (scopes: repo, workflow).
<!-- GENERATE: one bullet per runtime/CLI the stack needs, with its login command (from the preset or interview). Mark optional ones as "Optional:". -->

## 2. Accounts
- **GitHub**: the repo is created by the orchestrator in M0 after your approval ({{REPO_VISIBILITY}} by default).
<!-- GENERATE: one bullet per external account (hosting, database, auth, payments, email...): which plan, which project name/region to create, and what NOT to do (e.g. never activate live mode). -->

## 3. Connect MCP servers to Claude Code
<!-- GENERATE: the MCP servers registered in the repo's .mcp.json (HTTP + OAuth, no secrets in the file), how to approve them ("/mcp → select → authenticate"), how to scope them to the dev project, and optional plugins. If the project has no MCP servers write "None needed. Agents use the CLIs above." -->

## 4. Claude Code settings
- Model for the orchestrator: `.claude/settings.json` already sets `opus`. Run `/effort high` once.
- Review `.claude/settings.json` permissions (allowlist for the tools agents use; deny rules for force-push, pushing to `{{DEFAULT_BRANCH}}`, production deploys, reading `.env` files).

## 5. Secrets for the dev/preview environment
Provide when the orchestrator asks (`needs-human`). Set them yourself in the hosting dashboard or `.env.local`, never paste them into issues:
<!-- GENERATE: bullets with the env var names (never values) the owner must supply, then one line listing the random secrets agents generate themselves for dev/preview. -->

## 6. Start
Open Claude Code in the repo folder → `/start`. The first session runs the M0 bootstrap: it asks to create the GitHub repo, pushes the docs, creates labels/milestones, and plans M0 issues.

## Later (human gates, not now)
<!-- GENERATE: one line listing what comes later behind human gates (domain, production environment, paid plans, live payments, legal documents), linking open decisions in ../product/decisions.md. --> See [human-gates.md](human-gates.md).
