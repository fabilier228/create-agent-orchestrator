# Testing

What must be tested and where. An issue isn't done until its acceptance criteria are covered by tests (or, for pure UI, verified on a preview with evidence in the PR).

## Levels
| Level | Covers | Tooling | Runs in |
|---|---|---|---|
<!-- GENERATE: rows for Unit (pure business rules: list the concrete ones), Integration (API routes + DB, mocked external services), external-service test mode if any, E2E (happy path on a deployed URL), Devices (manual, human, before launch). Use the preset's tooling. -->

## Must-have test cases
<!-- GENERATE: 5-10 bullets of concrete cases derived from business-rules.md and the edge cases in user-stories.md. -->

## CI gates (GitHub Actions, required for merge)
{{CI_CHECKS}}.
Rule: never weaken or skip a test to get CI green. If a test is wrong, fix it and say why in the PR.
