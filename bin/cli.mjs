#!/usr/bin/env node
// Installs the `new-project` Claude Code skill into a project (./.claude/skills)
// or for the current user (~/.claude/skills). Zero dependencies.
import { cpSync, existsSync, rmSync, mkdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SKILL_NAME = 'new-project';
const here = dirname(fileURLToPath(import.meta.url));
const source = resolve(here, '..', 'skill');

const args = process.argv.slice(2);
const has = (...flags) => flags.some((f) => args.includes(f));

if (has('-h', '--help')) {
  console.log(`Usage: create-agent-orchestrator [--global] [--force] [--dir <path>]

Installs the "${SKILL_NAME}" Claude Code skill.

  (default)      into <current dir>/.claude/skills/${SKILL_NAME}
  --dir <path>   into <path>/.claude/skills/${SKILL_NAME}
  --global, -g   into ~/.claude/skills/${SKILL_NAME} (available in every project)
  --force, -f    overwrite an existing installation

Then open Claude Code in your project folder and run:
  /${SKILL_NAME} ./path/to/app-idea.md`);
  process.exit(0);
}

const dirIdx = args.indexOf('--dir');
const projectDir = dirIdx >= 0 && args[dirIdx + 1] ? resolve(args[dirIdx + 1]) : process.cwd();
const isGlobal = has('--global', '-g');
const force = has('--force', '-f');

const skillsRoot = isGlobal ? join(homedir(), '.claude', 'skills') : join(projectDir, '.claude', 'skills');
const target = join(skillsRoot, SKILL_NAME);

if (!existsSync(join(source, 'SKILL.md'))) {
  console.error(`Package is broken: ${source}/SKILL.md not found.`);
  process.exit(1);
}

if (existsSync(target)) {
  if (!force) {
    console.error(`"${SKILL_NAME}" is already installed at ${target}\nRe-run with --force to overwrite it.`);
    process.exit(1);
  }
  rmSync(target, { recursive: true, force: true });
}

mkdirSync(skillsRoot, { recursive: true });
cpSync(source, target, { recursive: true });

console.log(`Installed skill "${SKILL_NAME}" → ${target}

Next steps:
  1. Put a short description of your app in a markdown file (e.g. app-idea.md).
  2. Open Claude Code ${isGlobal ? 'in your new project folder' : `in ${projectDir}`} (Opus, /effort high recommended).
  3. Run:  /${SKILL_NAME} ./app-idea.md
     Claude interviews you in plan mode, then generates CLAUDE.md, docs/, .claude/ and .github/.
  4. Follow docs/workflow/setup.md, then type /start.`);
