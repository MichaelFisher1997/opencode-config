# Repository knowledge

The [router](../SKILL.md) and [sync skill](../../repo-knowledge-sync/SKILL.md) share this directory. Start with [ownership](ownership.md), then [relationships](relationships.md). Cards record routing evidence, not instructions to run deployments. Check current repo instructions before implementing.

Scope: the curated projects in [ownership](ownership.md). Only add repositories on explicit request. Exclude `github-activity-read-canary`.

## Maintenance

- `bun audit.ts --local` checks index coverage, duplicate entries, snapshot links and relationship references.
- `bun audit.ts` also uses authenticated `gh` to report default-branch changes and archived or missing projects. Add `--discover` only when asked to find new candidates. It never writes data or advances review checkpoints. A `review` line means inspect the diff; `unknown` requires checking access or a rename.
- For a new owner, add `repos/<owner>/<name>.md` following an existing card, then link it from the table with that exact casing. Retain scoped exceptions and note cross-repo contracts in `relationships.md`. Review the actual branch and SHA before changing a snapshot.
- Keep credentials, infrastructure state, customer data, prompt transcripts and machine-specific T3 IDs out of these files.
