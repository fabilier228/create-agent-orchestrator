# Data model

<!-- GENERATE: one sentence: database, how the schema is managed (e.g. SQL migrations only, in <path>). "Starting point below. The schema-design issue (M0/M1, `risk:high`) refines it, and this doc is updated in the same PR." -->

**Implemented so far:** nothing yet (M0 creates the first migration). Each migration PR adds a bullet here.

## Tables
```sql
<!-- GENERATE: the starting schema for every entity in the glossary: columns with types, defaults, checks, foreign keys, and short comments. Money as integers in the smallest unit, time as UTC timestamps. -->
```

## Indexes and key queries
<!-- GENERATE: indexes for the main read paths and the SQL (or pseudo-SQL) for the most important queries. -->

## Access control
<!-- GENERATE: who can read/write what (e.g. row level security deny-all + server-only service client, role checks). -->

## Migration rules
- Migrations are **additive** by default (add columns/tables; drop or rename only in a later PR once nothing reads the old shape).
- **One migration PR at a time** (the orchestrator never dispatches two `area:db` issues in parallel).
- A migration PR is `risk:high`. Apply it to the shared dev database only when the PR is ready for preview; regenerate and commit generated types in the same PR.
- Never run destructive SQL on a shared database without a human gate ([human-gates.md](../workflow/human-gates.md)).
<!-- GENERATE: adjust or delete these rules if the project has no database; add stack-specific commands (e.g. how to create a migration and regenerate types). -->
