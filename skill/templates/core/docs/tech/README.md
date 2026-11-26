# Tech

How {{PROJECT_NAME}} is built. <!-- GENERATE: one sentence naming framework, hosting, database and key vendors (with region if data residency matters). -->

| File | Content |
|---|---|
| [stack.md](stack.md) | technologies, versions policy, what NOT to add |
| [architecture.md](architecture.md) | components, routes, end-to-end main flow, multi-tenancy, caching |
| [data-model.md](data-model.md) | tables, indexes, key queries, access control, migration rules |
<!-- GENERATE: rows for addon docs (e.g. "| [payments.md](payments.md) | payment provider interface, checkout, webhooks, refunds, reconciliation |"). Delete this comment if none. -->
| [security.md](security.md) | secrets, auth, public endpoints, threat table |
| [testing.md](testing.md) | what must be tested at which level, CI gates |
| [environments.md](environments.md) | envs, env vars, free-tier limits, CI/CD, secrets |
| [conventions.md](conventions.md) | folder layout, code style, naming, i18n, commits |
| [tooling.md](tooling.md) | MCP servers and CLIs, what agents may do with them |
| [runbook.md](runbook.md) | incidents and first steps |
