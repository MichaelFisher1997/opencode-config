---
name: review-loop
description: Run an explicitly requested independent review, optionally with a named model. Verify blockers and recheck repairs while making progress. Also used by /ship review.
---

# Independent review loop

Use one independent reviewer per round. A normal request to review a diff does not start this loop. For review-only requests, report findings without editing or initiating follow-up work. Otherwise the parent may repair blockers within the authorized scope. Return control to the caller for all Git, publication and merge actions.

## Freeze the review scope

Record the goal, exclusions, checkout, base SHA, current head, pending changes (including relevant untracked files), exact diff scope and checks already run. Include pre-existing failures. Review the full proposed change, not just the last commit. Do not edit reviewed files while the reviewer is working.

## Select a reviewer

- In T3, resolve available models through `orchestrator_capabilities` once per thread, following host rules. Use a fresh `delegate_task` for each review and recheck. Follow its returned next step and wait for completion events, never poll.
- In standalone OpenCode, use a fresh built-in `general` subagent with a read-only brief. Discover available models before selecting a requested model. Prefer a different model when supported and authorized; otherwise use an independent session and disclose shared model identity.
- Honor a named model or provider exactly. If unavailable, or delegation is prohibited, report the blocker. Never silently substitute, self-certify or treat a timeout as approval.

## Brief for each fresh reviewer

Supply the recorded scope and evidence directly; the child may have no history. Include this instruction:

> Review only. Do not edit, commit, push, post, watch, delegate or run mutating commands. Inspect the scoped diff, surrounding callers and relevant new files. Return APPROVE for clean or advisory-only changes, including valid medium/low findings. Ignore nits. Reserve CHANGES for a demonstrated critical/high/major failure, relevant security vulnerability or violated binding requirement. Give each blocker a stable ID, file:line, concrete failure scenario, impact and smallest fix. Separate worthwhile advice from blockers. Identify any gaps in coverage.

## Resolve and recheck

1. Verify impact against requirements, code or a reproduction. A broken core workflow, data loss or unauthorized access can block regardless of the label. A valid minor edge case or polish request does not. Record evidence for disputed severity.
2. **End the loop on a complete current review with no verified blockers.** Report **Approved** for explicit approval. For a passing `MERGE WITH FIXES` or a local CHANGES verdict with only advice, report **Reviewed — advisory only** with the actual verdict. This satisfies a request for independent review, never a requirement for explicit approval. Advice never warrants edits, bundled cleanup, pushes, reruns, re-review or waiting. A missing, incomplete or stale review cannot count.
3. For blockers, track root cause, evidence, affected paths, attempts and outcomes across reviewers, pushes and resumes. When authorized, repair only the blocker, demonstrate the correction locally and recheck the affected behavior and callers with a fresh reviewer and the ledger. Revalidate if scope, behavior or relevant base changes.
4. No default round cap. New wording or IDs for the same failure are not progress. If it recurs, reproduce or trace it locally and explain why the prior fix missed it. Require new evidence or a materially different approach before another attempt. Stop and report the blocker if neither exists, review is unavailable, a user limit or repository guard is reached, or a decision is needed. Respect retry limits; never reset counters by changing reviewers.

Report the outcome, reviewer, actual verdict, revision/diff, rounds, repairs, checks and outstanding requirements. Use **Changes needed** for confirmed defects left for the caller and **Blocked** for an unmet gate or inability to continue. Local review never replaces host approvals or clears CI, security or repository gates.
