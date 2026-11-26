# Security

Threats and required protections. Every PR touching <!-- GENERATE: the high-risk areas from github.md --> is `risk:high`.

## Secrets
- Secrets live only in env vars (hosting dashboard / local `.env.local`), never in the repo, issues, PRs or logs. Code reads them through one validated env module.
<!-- GENERATE: project-specific secret handling (e.g. third-party keys stored per tenant must be encrypted at rest: algorithm, key location, rotation; decrypt only at use; UI shows only the last 4 characters). -->

## Auth
<!-- GENERATE: who logs in how (method, roles), session handling, where authorization is enforced (server side, per request), admin hardening (2FA before launch if there is an admin). -->

## Public endpoints
<!-- GENERATE: one bullet per public endpoint: input validation at the boundary, rate limits (numbers, keyed on what, without storing raw IPs), auth for internal/cron endpoints (bearer secret compared in constant time), what responses never contain. -->

## Threats
| Threat | Protection |
|---|---|
<!-- GENERATE: 5-10 rows specific to this app (abuse, injection, leaking other tenants' data, replayed webhooks, scraping, spam...). -->
