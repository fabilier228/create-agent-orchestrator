# Workflow config

Toggles the orchestrator reads at every `/start`. The owner edits this file (via PR or directly); agents don't change it.

```yaml
# Reviewer: risk-high | off | all
review_mode: {{REVIEW_MODE}}

# Researcher: on-demand | off
research_mode: {{RESEARCH_MODE}}
research_max_sources: 15        # web searches/fetches per research run

# Dispatch
max_parallel: {{MAX_PARALLEL}}                  # implementers at once (each in its own worktree)
max_issues_per_session: {{MAX_ISSUES_PER_SESSION}}       # dispatched issues per /start session (token budget)
ready_buffer: 3                  # plan new issues when fewer than this are ready

# Merging
auto_merge_risk: {{AUTO_MERGE_RISK}} # risk levels the orchestrator merges on green CI ({{MERGE_POLICY_DECISION}})
max_fix_attempts: 2              # per PR, before escalation (see model-routing.md)

# Repo
default_branch: {{DEFAULT_BRANCH}}
merge_method: squash
```

Notes:
- `max_issues_per_session` is the main cost lever: lower it for cheaper sessions.
- `review_mode: all` roughly adds one sonnet/medium pass per PR.
- Setting `max_parallel: 1` makes everything serial (simplest to follow).
- A risk level missing from `auto_merge_risk` means the owner merges those PRs (they get `needs-human` once CI is green and the reviewer pass is done).
