---
name: new-project
description: Scaffold an agent-orchestrated project from a short app spec (markdown). Interviews the user in plan mode, then generates CLAUDE.md, docs/ (product, tech, workflow), .claude/ (orchestrator /start and /stop skills, implementer/reviewer/researcher agents, settings) and .github/ templates, tailored to the app.
argument-hint: "<path-to-spec.md> [--out <dir>]"
disable-model-invocation: true
---

You scaffold a new project that Claude Code agents will build end to end: one orchestrator (`/start`, `/stop`) plans GitHub issues and dispatches implementers; a reviewer and a researcher help; the human owner approves risky steps. The workflow docs are fixed; the product and tech docs are written for **this** app.

Arguments: `$ARGUMENTS`

`SKILL_DIR` = the directory containing this file. `TARGET` = the `--out` directory if given, else the current working directory.

## 1. Inputs
- Read the spec file from the arguments. No path or file not found → ask the user for it (or for a short description pasted in chat, which you then save as `docs/_archive/idea.md` later).
- Check `TARGET`: if `CLAUDE.md`, `docs/`, `.claude/agents/` or `.claude/skills/start/` already exist, ask before overwriting (options: overwrite, pick another `--out`, abort). Never delete anything else.

## 2. Plan mode
If plan mode isn't active, call `EnterPlanMode` now. Everything until step 6 is read-only, except the plan file.
Read `SKILL_DIR/references/interview.md`, and the first lines of each `SKILL_DIR/templates/presets/*/preset.md` and `SKILL_DIR/templates/addons/*/addon.md` so you can offer them.

## 3. Spec analysis
Show the user (in their language): 5-line summary, detected personas/features/rules/integrations, gaps and contradictions ranked by impact, your proposed MUST/SHOULD/WON'T.

## 4. Interview
Follow `references/interview.md`: rounds R1 Product → R2 Scope and rules → R3 Stack and infra → R4 Risk, gates, compliance, language → R5 Workflow. AskUserQuestion, ≤ 4 questions per call, recommendation first, skip what the spec already answers. Continue until nothing blocking is left; the rest becomes **open** decisions or `[to verify]`.

## 5. Plan
Write the plan file with:
- **Context:** the app in 3 lines and the stage's core question.
- **Choices:** preset, addons, all `{{VAR}}` values (table from `references/generation.md`).
- **Content outline:** decisions D1..Dn (status), MUST/SHOULD/WON'T, user stories U1..Un with AC, business-rule topics with key values, feature files, roadmap milestones with epics, area labels, high-risk areas, human-gate additions, compliance items.
- **Files:** the list of files to create in `TARGET`.
Then call `ExitPlanMode`. If the user asks for changes, update the plan and call it again.

## 6. Generate
Read `references/generation.md` and follow it exactly: core → features → preset → addons → archive the spec → fill every `{{VAR}}` and `<!-- GENERATE -->` block. Write full, concrete docs (the reference quality bar is in generation.md), not placeholders. For a custom stack without a preset, write the tech docs, `.claude/settings.json` additions, `.mcp.json` (only if MCP servers are used) and `.github/workflows/ci.yml` yourself from the interview answers.

## 7. Validate
Run `node SKILL_DIR/scripts/check.mjs TARGET`. Fix every reported problem and re-run until it passes. Then re-read `CLAUDE.md`, `docs/product/scope.md` and `docs/product/roadmap.md` once to check that they agree with each other.

## 8. Report
Reply briefly (in the user's language):
- file tree of what was created;
- open decisions and `[to verify]` items the owner should settle;
- next steps: follow `docs/workflow/setup.md`, then open Claude Code here (Opus, `/effort high`) and type `/start`. The first session bootstraps the GitHub repo (M0), so this skill doesn't run `git init` or create the repo;
- offer to delete `TARGET/.claude/skills/new-project/` if the skill was installed into this project (it's not needed anymore). Delete it only if the user agrees.
