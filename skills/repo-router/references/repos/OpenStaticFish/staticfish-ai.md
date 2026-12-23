# OpenStaticFish/staticfish-ai

Reviewed: 2026-12-23 · [main snapshot](https://github.com/OpenStaticFish/staticfish-ai/tree/c231b5416cb1feb7591e4b62fdb175458590bcf3)

## Owns

Reusable AI GitHub Actions, bot identity, PR review, issue triage and slash commands.

## Start here

`.github/workflows/run.yml` is the reusable workflow. Trace inputs through `scripts/` and `prompts/`, then `tests/`. Read `docs/configuration.md`, `docs/github-app.md` and `docs/architecture.md` for publication and identity.

## Boundaries

Consumer repos choose their events, permissions and caller inputs. The model provider is separate. Verify actual workflow references before attributing an OpenCode job to this project.

## Verification

`bun run typecheck` and `bun test`. Follow `docs/quickstart.md` for dry-run verification; distinguish preview output from GitHub App publication.
