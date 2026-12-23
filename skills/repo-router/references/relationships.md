# Ownership boundaries

Start at the failing step. Trace the provider, resource and caller before asking another repo to change. Examples below distinguish related concerns; verify the integration is actually enabled.

## GitHub Actions authentication

| Requested change | Owner and evidence |
|---|---|
| Tailscale OIDC, workload federation or permitted tailnet tags | [Tailnet](repos/MichaelFisher1997/tailscale-acl-vps-infra.md): inspect `terraform/tailscale/{trusts,workload-trusts}.tf` and `policy.hujson`. Compare the active claim set, not just candidate definitions. |
| StaticFish AWS accounts, this org's state access or OpenStaticFish team access | [Organization](repos/OpenStaticFish/org-infra.md): distinguish `stacks/aws/` from `stacks/github/`. |
| Portyard AWS role, state protection or GitHub rules | [Platform](repos/portyard-infra/platform-infrastructure.md): inspect `bootstrap/` for deployment access and `platform/` for managed inventory. |
| Job permissions, event, caller path, branch or audience is wrong | The repo containing the caller workflow. Compare `sub`, `ref`, `event_name`, `workflow_ref` and `job_workflow_ref` as applicable. Never pass a raw JWT in a handoff. |

**ChattyBox example:** inspect the [caller](repos/OpenStaticFish/chattybots.md) and the tailnet's `docs/chattybots-oidc.md`. Identify each job and exact subject. If the caller is already correct, only the trust owner needs an edit. If the caller changes too, coordinate the transition, confirm intended jobs work and unintended callers stay denied, then review old trust removal separately.

**Portyard example:** [microVM](repos/portyard-infra/portyard-microvm.md) calls through `.github/workflows/terraform-deploy.yml`. Moving the caller or shared workflow can break both provider trusts. Inspect the platform workflow and each provider separately. The platform's `workloads/compute` owns the VM, inventory, smoke server, rollout and shared installer path assumptions. Runtime, handlers and lifecycle tests stay in microVM.

## Services and products

- **StaticFish shared infra:** distinguish org-infra's mail DNS, enrollment and service guests from shared host provisioning, pool/image setup, tailnet policy and other DNS roots. Check which Terraform root actually manages a record before editing.
- **ChattyBox:** dashboard, SDK, backend, docs and app infrastructure → chattybots. Check the consumer first for site-specific embed problems.
- **AI automation:** chattybots' `staticfish-ai.yml` uses [shared automation](repos/OpenStaticFish/staticfish-ai.md) `run.yml`. Check the referenced version, not only the default branch.
- **Portyard:** [console/API](repos/portyard-infra/portyard.md) stores configuration; platform-infrastructure manages provider state and portyard-microvm owns runtime behavior.
- **Desktop:** verify how [personal hosts](repos/MichaelFisher1997/nixos.md) import a package. [OpenCode](repos/MichaelFisher1997/opencode-config.md) owns global agent policy, not upstream app behavior.
