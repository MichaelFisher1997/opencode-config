---
name: repo-router
description: Resolve ownership across my projects before editing shared infrastructure, OIDC trusts, CI, deployments, packages, apps or integrations. Use for implicit dependencies and “where does this change belong?” too.
---

## Find the owner

1. Identify the current checkout by its Git remote, including the owner. Read the relevant local instructions and trace the request to the actual caller, configuration or failing step. Do not print credential-bearing remote URLs.
2. Read [the ownership index](references/ownership.md) relative to this skill's base directory, regardless of the current project's working directory.
3. Match the capability, then read only the linked repo cards relative to the index. For an integration, read [relationships](references/relationships.md) too. Separate the **consumer** (uses a resource) from the **owner** (defines it). A mention, installed package or failed workflow is not proof of ownership.
4. Verify the relevant paths on the target's current default branch, using authenticated read-only GitHub access or a current checkout. Check the destination's AGENTS.md. Live code supersedes the index. If competing owners remain, use `question` to resolve the specific ambiguity.

For example, “change Tailscale OIDC trusts” means find the tailnet's federated identity definitions. Inspect the calling workflow's repo, ref, event and reusable workflow identity. Distinguish a trust change from an incorrect caller or a different provider's IAM role. Never infer broader access from a failed login.

## Route the work

- For a question, plan or audit, report owners, evidence, dependencies and uncertainties. Do not start implementation.
- For local-only work, stay in this thread. For requested edits outside this checkout, load `t3-repo-handoff` once ownership is established. Group related edits by destination. Do not change another repo from this thread, even via GitHub API.
- Keep independent local work moving. If blocked on an external contract, state the dependency and verify the result before relying on it. Distinguish launched work from completed or deployed work.
- A receiving thread handles its own scope and reports new dependencies back to the origin; it must not recursively fan out.
