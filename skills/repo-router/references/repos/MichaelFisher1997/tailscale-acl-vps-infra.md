# MichaelFisher1997/tailscale-acl-vps-infra

Reviewed: 2026-12-23 · [main snapshot](https://github.com/MichaelFisher1997/tailscale-acl-vps-infra/tree/c124b5eadbd7e494e186edeef44b1060bae647f4)

## Owns

Tailscale OIDC trusts, GitHub federated identities, tailnet ACLs, device approvals, shared VPS and Proxmox foundations.

## Start here

The control plane for the tailnet and shared hosts. For GitHub subjects start with `terraform/tailscale/trusts.tf` and `workload-trusts.tf`, then compare `oauth-clients.tf`, `policy.hujson`, `docs/tailscale-control-plane.md` and `docs/chattybots-oidc.md`. Some workload candidates are inactive; preserve review gates and verify actual resource selection.

## Boundaries

Tailnet DNS, routes and device settings are under `terraform/tailscale/`. Separate roots cover Cloudflare DNS, Hetzner and Proxmox. `inventory/`, `playbooks/`, `stacks/` and `monitoring/` cover host operations. Consumer workflows, StaticFish email DNS and Portyard compute workload code have separate owners.

## Verification

Read `AGENTS.md` and `.github/workflows/validate-infrastructure.yml`. Match Terraform CI (>=1.11); check formatting and validate the affected root without a live backend. Review `terraform-tailscale.yml` and `terraform-tailscale-trust-writer.yml` for rollout boundaries. Policy merges can apply changes.
