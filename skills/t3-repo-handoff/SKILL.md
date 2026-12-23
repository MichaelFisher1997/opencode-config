---
name: t3-repo-handoff
description: Start separate top-level T3 Code threads in verified owning projects for requested cross-repo implementation, with deduplication, context and follow-up.
---

Use after `repo-router`. Follow the host's authorization rules for top-level threads. If the host requires an explicit request in this turn and it is missing, ask once for the identified destinations. Do not launch for planning, an incidental observation or a received handoff.

## Resolve the project

1. Discover the live T3 tools and schemas. Use `t3_project_list` across all pages in the intended environment. Compare `repositoryIdentity.canonicalKey` with `github.com/owner/repo` case-insensitively. Never choose by title, slug alone or a saved project ID. Reject the current repo and any repo already in the handoff chain.
2. Verify the workspace exists and its origin matches. If identity is missing, verify the remote directly in that environment. Discard stale paths. For duplicate entries at the same verified root check threads across all of them; prefer the one with relevant recent work. For several distinct valid roots ask which to use.
3. If absent, look for a verified checkout under `~/Code`. Offer to register it via `t3_project_create`, or clone with `t3_project_clone` into a new location and register it with permission. Re-check identity. Never create an empty project as a substitute. If T3 is unavailable, give the user the prepared brief and indicate it has not started.

## Launch and coordinate

1. Search destination threads with `t3_thread_search` and `t3_thread_list`. Read plausible matches via `t3_thread_read`. Reuse an active thread for the same origin, task and scope; return its `link`. Do not redirect unrelated work. If scope overlaps but differs, clarify before starting conflicting edits.
2. Read `references/handoff-template.md`. Fill in a standalone `message` using only relevant facts. Include the originating thread link if available, destination, dependencies, acceptance checks and limits of the request. Do not forward secrets, full transcripts or unrelated private data.
3. Call `t3_thread_launch` with explicit destination `projectId`, concise `title`, `message` and a unique `clientRequestId` per origin/task/destination. Use a T3 `workspaceStrategy` of type `worktree` for independent implementation, `baseRef: "origin/<actual-default-branch>"`, `startFromOrigin: true`. Resolve the branch at runtime. Honor a requested or unpublished base per host rules. Do not create the worktree in shell. Use `notifyOnCompletion` if the result is needed here.
4. If the response is uncertain, look up `clientRequestId` with `t3_thread_list` and reuse that ID on retry. Verify returned project and status. Cite the returned `link` verbatim. Report blockers separately. Never substitute a subagent or scratch thread.
5. When dependent, use the host completion notification or `t3_thread_wait`, then `t3_thread_read` and check the actual outcome. Link related work back to the user. A thread launch does not authorize publishing, merging or deploying changes.
