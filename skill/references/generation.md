# Generation rules

How to turn the approved plan into files. `SKILL_DIR` = the directory holding SKILL.md; `TARGET` = the project directory.

## Order
1. **Core:** copy every file under `SKILL_DIR/templates/core/` to the same relative path in `TARGET`, except `docs/product/features/_feature.md` (a pattern, not a project file).
2. **Features:** for each feature in the plan, create `docs/product/features/<slug>.md` from `_feature.md`.
3. **Preset** (if chosen): copy its files per the table in its `preset.md`; use its variables and fragments while filling the core files.
4. **Addons:** apply each addon's table from its `addon.md` (new files + additions to existing ones).
5. **Archive:** copy the user's spec verbatim to `docs/_archive/<original-file-name>` (not authoritative; CLAUDE.md says so).
6. **Fill:** replace every `{{VAR}}` and every `<!-- GENERATE: ... -->` block (rules below).
7. **Validate:** `node SKILL_DIR/scripts/check.mjs TARGET` until it passes.

Never copy `SKILL_DIR/references`, `SKILL_DIR/scripts`, `preset.md` or `addon.md` into the project.

## Variables
| Variable | Meaning | Example |
|---|---|---|
| `{{PROJECT_NAME}}` | display name | `CourtBook` |
| `{{PROJECT_SLUG}}` | repo/kebab name | `court-book` |
| `{{ONE_LINER}}` | 1-2 sentences, what for whom | `Booking tennis courts in small clubs: players book and pay in 30 s, clubs see a live schedule.` |
| `{{STAGE}}` | `PoC`, `MVP`, `MVP / proof of concept`, `production` | `MVP` |
| `{{DOCS_LANGUAGE}}` | docs/code/issues language | `English` |
| `{{UI_LANGUAGES}}` | UI languages | `PL + EN` |
| `{{DEFAULT_BRANCH}}` | | `main` |
| `{{REPO_VISIBILITY}}` | `private` / `public` (used as a `gh repo create` flag) | `private` |
| `{{COMMANDS}}` | one line of backticked commands separated by ` · ` | from preset |
| `{{VERIFY_COMMAND}}` | local check chain run before a PR | from preset |
| `{{CI_CHECKS}}` | required CI checks, backticked, ` · `-separated | from preset |
| `{{COST_SENTENCE}}` | sentence with a leading space, or empty | ` Everything stays on free tiers.` |
| `{{TEST_ENVIRONMENT}}` | where stories are accepted | `Vercel preview deployment` |
| `{{MILESTONES}}` | backticked, comma-separated | `` `M0 Bootstrap`, `M1 Core MVP`, `M2 Launch-ready` `` |
| `{{MILESTONES_QUOTED_SPACE_SEPARATED}}` | for the bash loop | `"M0 Bootstrap" "M1 Core MVP" "M2 Launch-ready"` |
| `{{MILESTONE_RANGE}}` | | `M0-M2` |
| `{{CORE_MILESTONE}}` | milestone whose exit = all stories pass | `M1` |
| `{{LAUNCH_MILESTONE}}` | milestone before real users/money | `M2` |
| `{{AREA_SLUGS_SPACE_SEPARATED}}` | same areas as the `area:` label row | `booking schedule admin payments db infra i18n workflow` |
| `{{REVIEW_MODE}}`, `{{RESEARCH_MODE}}`, `{{MAX_PARALLEL}}`, `{{MAX_ISSUES_PER_SESSION}}` | config values | `risk-high`, `on-demand`, `2`, `10` |
| `{{AUTO_MERGE_RISK}}` | YAML list | `[low, med, high]` |
| `{{MERGE_POLICY_DECISION}}` | id of the merge-policy decision | `D4` |

## GENERATE blocks
- Replace the whole comment (from `<!--` to `-->`) with content that follows its instruction. Keep the surrounding table header/markup intact so rows land inside the table.
- When the instruction says "Delete this comment if none", delete it and leave no empty table row or stray blank lines.
- Inline blocks (inside a sentence or table cell) are replaced inline; keep the sentence grammatical.
- Ordinary HTML comments in `.github/*` templates (without `GENERATE:`) are part of the GitHub templates: keep them.

## Content quality (match the reference project's style)
- Every doc opens with a 1-3 line summary; under ~200 lines; tables over prose.
- **Link, don't duplicate:** one fact lives in one place; others link to it (`[business-rules](business-rules.md#amounts)`). Relative links only, and they must resolve.
- **Concrete and testable:** numbers, limits, defaults, statuses, error cases. "Fast" → "< 2 s on LTE". "Validate" → "server-side, Zod, `400 invalid_request`".
- **Decision ids everywhere:** each non-obvious rule cites the decision (`(D4)`); every open question is a decision row with status **open** + recommendation.
- `[to verify]` for legal/financial/vendor facts nobody confirmed.
- Use glossary terms consistently across all files (and in code names).
- Nothing invented beyond the spec + interview + sensible, stated defaults. When you chose a default, it's a decision row.
- Roadmap epics must cover every user story; every MUST must have a story; every feature file must be linked from scope.md and product/README.md.

## Examples (generic, for style)

User story row:
```
| **U3** | As a player I book a free slot | slot shown as free only if no `confirmed` booking overlaps; booking is created server-side in one transaction (no double booking under concurrent requests); unpaid booking expires after 15 min ([business-rules](business-rules.md#bookings)); success page doesn't depend on webhook order |
```

Decision rows:
```
| D2 | **Hosting: Vercel Hobby + Supabase Free** | decided | 2026-11-26 | free tiers for the MVP; Hobby is non-commercial [to verify]; revisit at M2 (D9) |
| D9 | Vercel Hobby → Pro before taking real money? | **open** | - | recommendation: decide at M2 with traffic data; human gate |
```

Epic:
```
3. **Booking flow (U2-U4):** slot picker, server-side booking with overlap check (risk:high), expiry job, confirmation page.
```

## Settings merge
`.claude/settings.json` = core file + preset `settings.fragment.json` + addon allow/deny entries: union each array, keep order (core first), no duplicates. Keep `"model": "opus"`.

## Final checks before running check.mjs
- `grep -rnE "\{\{[A-Z0-9_]+\}\}" TARGET --exclude-dir=new-project` → nothing (GitHub Actions `${{ ... }}` expressions are fine).
- `grep -rn "GENERATE:" TARGET` → nothing.
- area slugs identical in github.md label row and bootstrap loop.
- high-risk list identical in github.md, model-routing.md (Critical), security.md, reviewer.md.
- milestones identical in github.md, roadmap.md, config/orchestrator references.
