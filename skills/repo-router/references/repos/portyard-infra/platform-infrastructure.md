# portyard-infra/platform-infrastructure

Reviewed: 2026-12-23 · [master snapshot](https://github.com/portyard-infra/platform-infrastructure/tree/749a171eff7466edd51275f3575ce434c177ab8e)

## Owns

Portyard AWS OIDC, IAM, GitHub governance, Terraform state, Proxmox compute and microVM rollout.

## Start here

`bootstrap/` manages state protections and deployment identity. `platform/portyard.auto.tfvars` is the managed inventory for `platform/`. `workloads/compute/` owns the host VM, inventory, restricted smoke service and deployment playbook.

## Boundaries

Check `.github/workflows/terraform.yml` and the calling repo's exact workflow identity. Tailnet-side trust is separate. Keep runtime code in portyard-microvm and control-plane schema in portyard.

## Verification

`terraform fmt -check -recursive`; in each affected root use `terraform init -backend=false -lockfile=readonly` then `terraform validate`. Follow `AGENTS.md` for protected deployment branch and required checks.
