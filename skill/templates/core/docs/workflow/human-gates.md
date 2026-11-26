# Human gates

Things agents never do on their own. When one comes up: write the exact ask on the issue/PR, label `needs-human`, continue with other work, and list it in the session summary. If the owner is in the session and the gate blocks everything, ask directly (AskUserQuestion).

## Always needs the owner
| Area | Gate |
|---|---|
| Merging | <!-- GENERATE: from the merge policy: either "none: the orchestrator merges every PR ({{MERGE_POLICY_DECISION}}). The owner still decides the **content** of decisions.md, scope.md, human-gates.md, CLAUDE.md changes" or "the owner merges risk:<levels not in auto_merge_risk> PRs and decides the content of decisions.md, scope.md, human-gates.md, CLAUDE.md changes" --> |
| Product | changing scope, business rules or any decision; adding a MUST |
| Money & cost | creating paid resources or upgrading plans<!-- GENERATE: append the concrete paid upgrades for this stack in parentheses, and "hitting a free-tier limit" if the project is free-tier only --> |
| Infra | creating the GitHub repo (bootstrap), production environments and their env vars, domains/DNS, branch protection<!-- GENERATE: append stack-specific infra gates (e.g. creating a second database project) --> |
<!-- GENERATE: one row per vendor/addon with its own gate (e.g. "| Payments | anything in live mode; real merchant keys; webhook setup on a real account |"). Delete this comment if none. -->
| Data | destructive operations (drop/truncate/delete) on any shared DB; anything on production data |
| Secrets | providing any secret value (agents may generate random ones for dev/preview, e.g. signing secrets) |
| Legal | Terms, Privacy Policy, agreements, data processing, accountant/lawyer questions ([compliance.md](../product/compliance.md)) |
| Outward-facing | contacting people, publishing anything outside the repo, making the repo public |

## Owner's standing inputs (provide once, in [setup.md](setup.md))
<!-- GENERATE: one line listing the accounts/keys/access the owner provides once (e.g. "GitHub auth, hosting + database access via MCP, test-mode API keys for <vendor>"). -->

## Before-launch checklist ({{LAUNCH_MILESTONE}} exit, owner signs off)
### Technical
<!-- GENERATE: 5-10 checkbox items: production on final domain with HTTPS, health endpoint + monitoring, backups + restore tested once, admin auth hardened (2FA if there is an admin), security review, project-specific technical must-haves before real users. -->
### Legal / formal
<!-- GENERATE: checkbox items from compliance.md (final Terms/Privacy live, agreements, accountant/lawyer consulted when money or personal data are involved). -->
### Operational
<!-- GENERATE: checkbox items: who supports users, kill switch known, owner knows how to read the KPIs. -->
### Business
<!-- GENERATE: checkbox items: success thresholds written down before launch, review date set. -->
