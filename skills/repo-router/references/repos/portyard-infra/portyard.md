# portyard-infra/portyard

Reviewed: 2026-12-23 · [main snapshot](https://github.com/portyard-infra/portyard/tree/8a464817bfac169b591973c780168930792019e5)

## Owns

Portyard web console, public configuration API, control-plane schema, contracts and shared packages.

## Start here

Read `docs/architecture/overview.md`, `docs/adr/README.md` and scoped instructions. Trace `apps/`, `packages/`, `api/`, Go `internal/` and `database/`. Preserve applied SQL migrations.

## Boundaries

Saving or validating configuration must not provision resources, build images or execute repo code. Provider state belongs to platform-infrastructure, runtime to portyard-microvm. Marketing and demo workloads are separate.

## Verification

Use the repo's `devenv` and `Taskfile.yml`. Run focused tests, `task check` and `task build`. Use isolated databases and scoped browser/contract instructions.
