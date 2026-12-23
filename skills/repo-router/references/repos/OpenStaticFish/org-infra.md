# OpenStaticFish/org-infra

Reviewed: 2026-12-23 · [main snapshot](https://github.com/OpenStaticFish/org-infra/tree/c1826b5c444cb60e07c2581497c6c0f12eb66433)

## Owns

OpenStaticFish team access, branch rules, AWS organization, IAM Identity Center, email DNS, shared services.

## Start here

`stacks/github/openstaticfish` manages access and opt-in rules. `stacks/aws/organization` covers accounts and memberships. `stacks/aws/accounts/staticfish-infra` handles state storage and this repo's GitHub AWS roles. `stacks/dns/staticfish.co.uk` covers mail records.

## Boundaries

`stacks/proxmox/services` provisions service guests; upstream pool and cached images are external. Check `.github/workflows/enroll-hetzner.yml` for enrollment. Tailnet trust definitions belong to the tailnet owner. Project resource configuration stays with apps.

## Verification

Use `.github/workflows/validate.yml` as the root inventory and follow its credential-free Terraform checks. Protected branch pushes can apply plans. Check README adoption rules before managing existing resources.
