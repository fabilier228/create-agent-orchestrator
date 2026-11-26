# Preset: nextjs-supabase-vercel

TypeScript full-stack on free tiers: **Next.js (App Router) on Vercel Hobby + Supabase Free (Postgres, Auth, pg_cron)**, pnpm, Vitest, Playwright, GitHub Actions. Proven in a real agent-built project. Use the values below to fill core templates; adjust anything the interview changed (region, i18n, auth method, cost stance).

Files this preset ships (copy into the project):
| Preset file | Goes to | Notes |
|---|---|---|
| `ci.yml` | `.github/workflows/ci.yml` | verbatim |
| `mcp.json` | `.mcp.json` | verbatim; after the dev project exists the owner may append `?project_ref=<ref>` to the Supabase URL |
| `settings.fragment.json` | merged into `.claude/settings.json` | union of `allow` and `deny` arrays, no duplicates |

## Variables
| Variable | Value |
|---|---|
| `{{COMMANDS}}` | `` `pnpm dev` · `pnpm lint` · `pnpm typecheck` · `pnpm test` · `pnpm build` · `pnpm e2e` · `supabase gen types typescript --linked > src/lib/db/types.ts` `` |
| `{{VERIFY_COMMAND}}` | `pnpm lint && pnpm typecheck && pnpm test && pnpm build` |
| `{{CI_CHECKS}}` | `` `pnpm lint` · `pnpm typecheck` · `pnpm test` (unit + any integration that runs without external services) · `pnpm build` `` |
| `{{COST_SENTENCE}}` | ` Everything stays on free tiers.` |
| `{{TEST_ENVIRONMENT}}` | `Vercel preview deployment` |

## Fragments for GENERATE blocks

**orchestrator.md preflight:** `- MCP connected: Supabase, Vercel (try a cheap read call); CLIs present: \`supabase\`, \`vercel\`, \`pnpm\` (only those needed for current work).`
**orchestrator.md infra health:** `Plus infra health: Supabase project status (paused?), latest Vercel deployment state.`
**orchestrator.md merge hygiene:** `- A merged PR that changed a migration → make sure types were regenerated (CI fails otherwise).`
**github.md areas (base):** `db`, `infra`, `workflow` (+ `i18n` if more than one UI language).
**github.md DoD extra:** `- [ ] Preview deploy loads (for app changes once Vercel is linked).`
**implementer.md:** keep the migrations step.

**human-gates.md**
- Money & cost: `(Vercel Pro, Supabase Pro, domain purchase); hitting a free-tier limit; using Vercel Hobby for commercial traffic`
- Infra: `, creating the 2nd (prod) Supabase project`
- Standing inputs: `Supabase + Vercel access via MCP, GitHub auth` (+ addon inputs).
- Technical checklist adds: `/api/health` OK; monitoring + alerts on; DB backup workflow running and **restore tested once**; Vercel plan decision made (Hobby is non-commercial [to verify]).

**setup.md**
1. Local tools:
   - Node.js LTS + pnpm (`corepack enable`).
   - `supabase` CLI: `supabase login`.
   - `vercel` CLI: `vercel login`.
   - Optional: Docker (for `supabase start` local DB and integration tests). On WSL2: Docker Desktop with WSL integration.
2. Accounts:
   - **Supabase** (Free): create the organization; the orchestrator/you create project **`<slug>-dev`** in region **<region, e.g. Frankfurt (eu-central-1)>**. Keep the DB password in your password manager.
   - **Vercel** (Hobby): account connected to GitHub. The project gets linked in M0.
3. MCP: **Supabase MCP** `https://mcp.supabase.com/mcp` (once `<slug>-dev` exists, scope it with `?project_ref=<ref>` so agents can only touch the dev project) and **Vercel MCP** `https://mcp.vercel.com`. Approve both when Claude Code asks, then `/mcp` → select each → authenticate in the browser.
5. Secrets: Supabase dev URL, anon key, service role key. Agents generate `CRON_SECRET` (and other random dev/preview secrets) themselves.
Later: domain, production Supabase project, Vercel plan decision.

## Tech doc defaults

**stack.md rows**
| Concern | Choice | Notes |
|---|---|---|
| Framework | **Next.js, App Router, TypeScript (strict)** | Route Handlers for API + webhooks, Server Components/Actions for pages and admin |
| Package manager | **pnpm** | commit `pnpm-lock.yaml`; Node LTS (`.nvmrc`) |
| Styling | **Tailwind CSS** | no component library required (shadcn/ui allowed for admin if it speeds things up) |
| i18n | **next-intl** | only if more than one UI language; messages in `messages/<locale>.json` |
| Validation | **Zod** | shared schemas for API input; server is the source of truth |
| Database | **Supabase Postgres** (Free, <region>) | SQL migrations via Supabase CLI in `supabase/migrations` |
| DB access | **`@supabase/supabase-js`** + generated types | server-only service-role client for business data; `@supabase/ssr` for auth sessions; **no ORM** |
| Auth | **Supabase Auth** | method from the interview (magic link default) |
| Scheduled jobs | **Supabase `pg_cron`** (+ `pg_net` to call app endpoints) | Vercel Hobby crons are only ~daily |
| Hosting | **Vercel Hobby**, functions region <e.g. fra1> | preview deploy per PR |
| Unit/integration tests | **Vitest** | |
| E2E | **Playwright** | against preview deploys |
| Errors | **Sentry** (free tier) | launch milestone |
| Uptime | free ping service on `/api/health` | launch milestone |
| CI | **GitHub Actions** | lint, typecheck, test, build |
Pinned note: `next.config.ts` sets `agentRules: false` (if available) so `next dev` doesn't generate an `AGENTS.md`; agent instructions live in `CLAUDE.md` and `docs/workflow/`.
Do not add without a decision: another backend/language, an ORM (Drizzle/Prisma), Redis/queues, a state-management library, a paid SaaS, client-side analytics/trackers, WebSockets/SSE servers.

**environments.md**
| Env | App | Database | When |
|---|---|---|---|
| local | `pnpm dev` | local Supabase (`supabase start`, Docker) **or** the dev project | always |
| preview | Vercel preview per PR | **`<slug>-dev`** (shared by all previews) | from M0 |
| production | Vercel production (`main`) | **`<slug>-prod`** | launch milestone, **human gate** |
Until launch, Vercel "production" deploys of `main` also point at `<slug>-dev` (it's a demo).

| Limit | Consequence | Our rule |
|---|---|---|
| Supabase Free: max 2 projects | dev + prod only | create `<slug>-prod` only at launch (human) |
| Supabase Free: no branching | previews share one DB | additive migrations, one migration PR at a time |
| Supabase Free: no PITR / managed backups | data loss risk | scheduled GitHub Action `pg_dump` → encrypted artifact (launch milestone), restore tested once |
| Supabase Free: project pauses after ~7 days inactive | site dead after a quiet week | weekly keep-alive GitHub Action hitting `/api/health` (which queries the DB) |
| Vercel Hobby: cron jobs only ~daily | no frequent jobs | frequent jobs in Supabase `pg_cron` |
| Vercel Hobby: function duration limits | slow handlers fail | keep APIs fast; no heavy work in requests |
| Vercel Hobby: **non-commercial use only** [to verify] | real revenue may need Pro | open decision at the launch milestone (human gate) |
CI/CD: `ci.yml` on every PR and push to `main`; Vercel Git integration = preview per PR, production on merge; `keepalive.yml` weekly (M0 epic); `backup.yml` at launch.

**conventions.md folder layout (base)**
```
src/
  app/                 routes (App Router); api/<name>/route.ts for endpoints; api/health/route.ts
  components/          shared UI (ui/ for primitives)
  lib/
    db/                server.ts (service client), types.ts (generated), queries/*.ts
    validation/        schemas.ts (Zod)
    auth/
    env.ts             getEnv(): lazy, Zod-validated server env (server-only)
  i18n/                (if i18n)
messages/<locale>.json (if i18n)
supabase/{migrations,seed.sql,config.toml}
tests/{unit,integration,e2e}   (or colocated *.test.ts for unit tests)
```
Code rules to include: TS `strict`, no `any` without a comment; server-only modules start with `import 'server-only'`; Zod at every boundary; money as integers in the smallest currency unit; time stored as `timestamptz` (UTC), converted only in one module + UI; API errors `{ error: { code, message } }`; structured `console.info/error` with event names, never secrets or personal data.

**tooling.md rows**
| System | MCP | CLI fallback | Allowed for agents | Forbidden without human gate |
|---|---|---|---|---|
| Supabase | **Supabase MCP** | `supabase` CLI | read schema/logs, `apply_migration` on **dev** per migration rules, `generate_typescript_types`, read-only SQL for debugging on dev | creating projects, anything on **prod**, destructive SQL (`drop`, `truncate`, `delete` without `where`), plan/billing, disabling RLS |
| Vercel | **Vercel MCP** | `vercel` CLI | read deployments/logs, set preview/dev env vars, link project | production env vars, domains, plan/billing, deleting projects |

**data-model.md:** access control default = RLS enabled on every table, deny-all for `anon`, business data through the server-only service-role client; migration commands `supabase migration new <name>`, types `supabase gen types typescript --linked > src/lib/db/types.ts`.

**testing.md levels:** Unit = Vitest (CI); Integration = Vitest + local Supabase (`supabase start`, Docker) when available, else the dev project with isolated test data; E2E = Playwright (`pnpm e2e`) against a deployed preview URL (manual or `workflow_dispatch`, not a required check).

**runbook rows:** site down / DB errors after a quiet week → Supabase project paused (restore in dashboard; check keep-alive workflow); function errors → Vercel function logs + `/api/health`.

**roadmap M0 epics:** Scaffold (Next.js App Router + TS strict + Tailwind + ESLint/Prettier + Vitest, layout per conventions.md) · CI (GitHub Actions) · Supabase (link `<slug>-dev`, CLI, first migration, generated types, server client) · Vercel (link project, preview env vars, region, preview per PR) · riskiest-integration spike (risk:high) · free-tier housekeeping (keep-alive workflow).
