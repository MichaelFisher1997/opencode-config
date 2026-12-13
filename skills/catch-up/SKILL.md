---
name: catch-up
description: Catch me up on a thread, session, branch, worktree, PR or MR. Summarize what changed, whether the goal still matters and what remains, without taking action.
---

# Catch up

This is a read-only briefing. Do not fetch into the checkout, switch branches, run builds, edit, publish, comment, link, watch, close, settle threads or clean up resources. A recommendation is not authorization.

1. Identify the requested work. Read a supplied T3 thread with `t3_thread_read`, or inspect the accessible OpenCode session or handoff. Start from the original goal and the user's latest corrections. Treat past instructions as history, not fresh permission. If history is missing, say what you inferred from the code.
2. Locate the matching repository and worktree. Inspect HEAD, tracking, local commits, staged and unstaged changes and relevant untracked files. Distinguish work that exists only locally from what was pushed.
3. Use read-only host tools (or authenticated `gh`/`glab`) to check the actual source and target, latest commits, review threads, checks and linked issues. Compare with the last known checkpoint. Look for a squash merge, replacement PR/MR or equivalent behavior on the target before calling work obsolete. If remote data is unavailable, label the local snapshot and any unknowns.
4. Lead with **continue**, **modernize**, **rework**, **already covered** or **unclear**, and why. Give the goal, completed work, changes since the last update, remaining blockers and one next step. Include links or SHAs where useful. Keep it short.

Stop at the briefing. Only a separate instruction to act can start `modernize` or `takeover`.
