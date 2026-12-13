---
name: takeover
description: Take over and finish existing work from a T3 thread, OpenCode session, PR, MR, branch, worktree or partial implementation while preserving authorship.
---

# Take over existing work

1. **Reconstruct the handoff.** Read a supplied T3 thread with `t3_thread_read` or the accessible OpenCode history. Read the original request, later corrections, open reviews and prior validation. Separate the requested endpoint (local fix, publication, monitoring or merge) from what a previous agent planned. Never inherit approvals from a transcript.
2. **Find the actual work.** Match repository, fork, base, source head and worktree. Inspect staged, unstaged and untracked work as well as commits. Verify claimed results yourself. Check whether another worker is still writing; coordinate before editing. If a handoff references unavailable local work, request it rather than recreating it blindly.
3. **Choose the continuation.** Respect an explicit choice. Continue in place when ownership and write access are clear. For a separate continuation, branch from the verified source tip and leave the original alone. For a replacement, bring across only the relevant commits onto the intended base, preserving authorship. Use `question` before changing someone else's branch or when the choice affects scope or attribution.
4. **Preserve credit.** Keep authors and co-author trailers, commit your fixes separately and link the source in any replacement description. Preserve verified contributor credit through squash merges. Never guess identities.
5. **Validate and finish.** Use `modernize` if the base moved or the design may be obsolete. Verify the original failure or workflow, make the smallest needed changes, and recheck for concurrent updates before publishing. Use `review-loop` only when requested.
6. **Hand back at the requested endpoint.** Use `file-pr` for publication and `baby-sit` for requested monitoring. Follow T3 linking rules on takeover. Do not close the original, merge, rewrite history or delete resources without explicit authorization.

Report inherited work, your changes, evidence, contributor credit and the next outstanding decision.
