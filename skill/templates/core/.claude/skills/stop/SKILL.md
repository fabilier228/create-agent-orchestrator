---
name: stop
description: Gracefully stop the {{PROJECT_NAME}} agent workflow - halt dispatching, make running implementers wrap up, push WIP to draft PRs with resume notes, label paused issues, and print a session summary.
disable-model-invocation: true
---

Run the **`/stop` procedure** from `docs/workflow/orchestrator.md` (section "/stop") now, as the orchestrator.

In short: dispatch nothing new → tell each running implementer to wrap up (SendMessage), TaskStop any that don't finish → for every in-progress issue make sure there's a pushed branch, a draft PR and a resume note, and set `status:paused` → only green, non-draft PRs that the merge policy lets the orchestrator merge without a reviewer pass may still be merged → print the final summary (Done · Paused · Needs you · Next).

If no orchestrator session ran here yet, still check GitHub for `status:in-progress` issues and branches without PRs, and wrap those up the same way.
