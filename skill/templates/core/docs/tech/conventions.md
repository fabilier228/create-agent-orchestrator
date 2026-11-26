# Conventions

How code is laid out and written, so agents working in parallel produce one consistent codebase.

## Folder layout
```
<!-- GENERATE: the target folder tree with a short comment per route/module, derived from architecture.md routes and the preset layout. -->
```
The scaffold issue may adjust details; if it does, it updates this file.

## Code rules
<!-- GENERATE: 6-10 bullets: type strictness, server-only modules, validate external input at the boundary, money/time representation, error response shape, structured logging without secrets or personal data, no new dependencies without a reason in the PR (respecting stack.md#do-not-add-without-a-decision), small pure functions for business rules. -->

## i18n
<!-- GENERATE: how UI strings are organized for {{UI_LANGUAGES}} (key namespacing, parity test), or "Single language ({{UI_LANGUAGES}}); no i18n library." -->

## Naming
<!-- GENERATE: file, component, DB and variable naming; "Domain terms from the [glossary](../product/glossary.md)." -->

## Git
- Branch: `<issue-number>-<short-slug>`, e.g. `12-<feature-slug>`.
- Commits: Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`, `test:`, `refactor:`), scope = area: `feat(<area>): <change>`.
- PR title = final squash commit message, ending with `(#<issue>)`.
- Commit messages end with the co-author line required by the session.
