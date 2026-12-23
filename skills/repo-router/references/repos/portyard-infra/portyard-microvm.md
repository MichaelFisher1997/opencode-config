# portyard-infra/portyard-microvm

Reviewed: 2026-12-23 · [main snapshot](https://github.com/portyard-infra/portyard-microvm/tree/dbf167e292a445e156c1cc8cebe55eff7825083a)

## Owns

Firecracker microVM manager, handler execution, guest HTTP, CLI, idle wake and runtime lifecycle.

## Start here

Inspect `cmd/microvmd`, `api/`, `ansible/`, `docs/microvms.md`, `docs/development.md` and `docs/operations.md`. Separate management API behavior from guest execution. The development fake driver never runs handlers.

## Boundaries

`platform-infrastructure/workloads/compute` owns lab provisioning, inventory, smoke server and rollout. Coordinate shared Ansible paths. `.github/workflows/terraform-deploy.yml` is a trusted caller; moving it can affect AWS and Tailscale identities.

## Verification

`make test` works without KVM. Use `go test -race ./cmd/microvmd -run '^TestIdleWakeAndActiveRequest$'` for lifecycle changes. See `AGENTS.md` for toolchain and restricted lab checks.
