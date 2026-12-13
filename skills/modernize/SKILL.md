---
name: modernize
description: Assess or refresh a stale PR, MR, branch or worktree against its current target. Decide whether to update, rework or retire the change before integrating upstream.
---

# Modernize

## Decide before integrating

- Recover the intended behavior from the request, original diff, reviews and tests. Identify the source checkout, local changes, in-progress Git operations, push remote and original head SHA. Account for forks and stacked requests.
- Resolve the target from explicit instructions, the actual PR/MR base, repository policy or the verified upstream default, in that order. For local-only work use a known local base. Use `question` if ambiguous. Use native host tools where available, otherwise `gh` or `glab`.
- Compare the original change from its merge base with what landed on the target since then. Inspect overlapping commits, moved callers, changed invariants and tests. Look for equivalent fixes even if commit IDs differ. A conflict-free merge alone proves nothing.

Choose one outcome with concrete evidence:

| Outcome | Meaning |
| --- | --- |
| **MODERNIZE** | The design still fits. Integrate upstream and adapt affected paths. |
| **REWORK** | The goal remains useful but the implementation conflicts with current architecture. Describe the smallest replacement and confirm any changed product decision. |
| **CLOSE** | The goal is obsolete or already covered. Cite the replacement or decision and stop. Never close or delete anything based on this verdict alone. |

For an assessment, stop here. If the target cannot be verified, report the missing evidence instead of guessing.

## Apply an authorized update

1. Verify the checkout and refresh the target. Reassess if either tip changed. Protect unrelated work; pause on conflicting edits or an unfinished operation. Never reset, clean or silently stash someone else's work.
2. Follow repository policy. Prefer merging the verified target into a published feature branch. Rebase unpublished work when appropriate. Ask before rewriting published history or force-pushing; if approved, use a lease pinned to the original remote SHA and stop on mismatch. Never push directly to the target.
3. Resolve conflicts by preserving current target behavior and the original goal. Compare the resulting target-relative diff with the original, including removed or duplicated changes. Reproduce the intended behavior and run relevant checks using project conventions.
4. Publish only if requested, rechecking the source head first. Report the verdict, base, what changed or was dropped, verification and remaining decisions.
