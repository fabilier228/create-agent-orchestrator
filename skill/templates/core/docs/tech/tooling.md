# Tooling: MCP servers and CLIs

What agents use to touch external systems, and what they may **not** do. Prefer MCP when connected; fall back to the CLI. The orchestrator checks availability in preflight.

| System | MCP | CLI fallback | Allowed for agents | Forbidden without human gate |
|---|---|---|---|---|
| GitHub | GitHub MCP (optional) | **`gh`** (primary) | issues, labels, milestones, branches, PRs, comments, merging per merge policy, reading CI runs | repo deletion/visibility change, branch protection changes, force-push to `{{DEFAULT_BRANCH}}` |
<!-- GENERATE: one row per external system of the stack/addons (database, hosting, payments, email...). The "Allowed" column is limited to dev/test resources; the "Forbidden" column always includes production, billing/plan changes, deletions, live mode. -->
| Browser checks | e2e tool in the repo / built-in browser if available | - | verifying previews | logging into third-party dashboards on the owner's behalf |

## Rules
- **Never print or paste secret values** into issues, PRs, comments, commits or logs. Refer to them by env var name.
- Secrets the owner provides are set directly as env vars (hosting dashboard/`.env.local`), not written into files that get committed.
- If a needed tool isn't available (MCP not connected, CLI not logged in), stop that task and create a `needs-human` item with the exact command to run (e.g. `! gh auth login`).
- Costs: no action that could start billing. If unsure whether something is free, treat it as a human gate.
