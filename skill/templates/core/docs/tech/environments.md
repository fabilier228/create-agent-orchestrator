# Environments, CI/CD and free-tier limits

<!-- GENERATE: one line: cost stance (e.g. "Free tiers only (D<n>): ...") and which external services stay in test mode until the launch milestone. -->

## Environments
| Env | App | Database | External services | When |
|---|---|---|---|---|
<!-- GENERATE: rows local / preview / production (production: "{{LAUNCH_MILESTONE}}, human gate"). -->

## Plan limits and how we handle them
| Limit | Consequence | Our rule |
|---|---|---|
<!-- GENERATE: free/paid plan limits of each service that shape the design (from the preset when chosen). Delete the section if there are none worth noting. -->

## Env vars
| Name | Used by | Set where | Secret? |
|---|---|---|---|
<!-- GENERATE: every env var the app needs (names only, never values). -->

## CI/CD
<!-- GENERATE: what runs on each PR (CI checks, preview deploy), what runs on merge to {{DEFAULT_BRANCH}}, scheduled workflows (keep-alive, backups), and that production deploys are human-gated until launch. -->
