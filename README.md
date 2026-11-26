# create-agent-orchestrator

A Claude Code skill that turns a short app idea into a project built end to end by Claude Code agents.

## What it does
- Takes a markdown file describing your app.
- Interviews you in plan mode about product, scope, stack, risks and workflow.
- Generates `CLAUDE.md`, `docs/` (product, tech, workflow), `.claude/` (agents, `/start` and `/stop` skills, permissions) and `.github/` (issue/PR templates, CI), all written for your app.
- Sets up an orchestrator workflow: the main session plans GitHub issues and dispatches implementer, reviewer and researcher agents. You approve the risky steps.
- Validates the generated files: no leftover placeholders, no broken links.

## Install
In your project folder:
```bash
npx github:@fabilier228/create-agent-orchestrator # currently works only through gh
```
Or for all projects (`~/.claude/skills`):
```bash
npx @fabilier228/create-agent-orchestrator --global
```

## Use
1. Describe your app in a markdown file, e.g. `app-idea.md`.
2. In Claude Code run:
   ```
   /new-project ./app-idea.md
   ```
3. Answer the questions and approve the plan.
4. Follow `docs/workflow/setup.md`, then type `/start`.

## License
[MIT](LICENSE)
