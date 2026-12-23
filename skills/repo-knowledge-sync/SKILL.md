---
name: repo-knowledge-sync
description: Refresh my repository knowledge, check ownership drift, discover active repositories and maintain cross-project routing references.
---

Use the [bundled references](../repo-router/references/README.md) in this OpenCode config repo. Resolve `../repo-router/references/` relative to this skill's base directory, not the current project. Run the following commands there and keep all updates in that directory.

1. Read `README.md`, `ownership.md` and `relationships.md`. Run `bun audit.ts` there. Refresh only indexed repositories. Use `--discover` only when asked to find candidates, and add repositories only on explicit request. Treat failed or incomplete access as unknown, not removal. Exclude `github-activity-read-canary` everywhere.
2. Review changed default-branch revisions against the recorded SHA, including renamed files. Check instructions, manifests, workflows, architecture docs and actual definitions on the current branch. For new candidates verify scope and ownership before adding. Confirm renames by repository identity. Mark archived or superseded entries and their successors; preserve useful history and manual notes.
3. Update affected cards, index rows and both ends of relationships together. Capture capability phrases, exclusions, paths, checks and integration contracts. Record the actual reviewed commit and UTC date only after review. Store no credentials, state, raw logs or private payloads.
4. Run `bun audit.ts --local` and dry-run representative ownership questions against the updated references. Report changes, unresolved owners and access gaps. Do not launch threads for a refresh. Leave changes available for review unless asked to publish.
