# Roadmap

Phases and GitHub milestones. Agents work on {{MILESTONE_RANGE}}. Later phases are run by humans; agents only fix and iterate there through normal issues.

| Phase | Milestone | Goal | Done when |
|---|---|---|---|
<!-- GENERATE: one row per milestone (default M0 Bootstrap, M1 Core <stage>, M2 Launch-ready) with a measurable "Done when", then human-run phases (pilot, rollout, monetization) as "(human) ..." rows. -->

## M0 Bootstrap: epics
1. **Repo & GitHub:** git init, GitHub repo, labels + milestones ([workflow/github.md](../workflow/github.md)), issue/PR templates already in `.github/`. *(needs-human: repo creation approval)*
<!-- GENERATE: numbered epics 2..n: scaffold (framework + lint + tests, folder layout per ../tech/conventions.md), CI, database link + first migration, hosting + preview per PR, a spike proving the riskiest integration end to end (risk:high), free-tier housekeeping if relevant. -->

<!-- GENERATE: "## M1 <name>: epics" with numbered epics grouping the user stories (reference U# ids), ending with an e2e happy-path epic. Then "## M2 <name>: epics" as one paragraph: hardening, monitoring, backups + restore test, production environment + domain (human gates), final legal texts, SHOULD items chosen by the owner. -->
