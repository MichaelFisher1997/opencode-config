# MichaelFisher1997/opencode-config

Reviewed: 2026-12-23 · [main snapshot](https://github.com/MichaelFisher1997/opencode-config/tree/fdc595b49174f9b0f312d29c223bde1cc011cc61)

## Owns

Global OpenCode agent instructions, skills, commands, rules and client configuration.

## Start here

`AGENTS.md` contains cross-project behavior. Inspect `skills/<id>/SKILL.md`, `command/`, `rules/`, `opencode.jsonc`, `cli.json` and `tui.json` as applicable. Check effective config before choosing among overlapping files.

## Boundaries

Keep cross-project ownership, relationships and repo cards in `skills/repo-router/references/`. Repo-specific rules belong in the target project. T3 desktop packaging and T3 project registration are separate.

## Verification

Verify skill discovery by exact ID and dry-run a representative request. Inspect the Git diff for private material; see `.github/workflows/gitleaks.yml`.
