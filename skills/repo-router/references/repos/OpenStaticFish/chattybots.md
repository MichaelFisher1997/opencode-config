# OpenStaticFish/chattybots

Reviewed: 2026-12-23 · [master snapshot](https://github.com/OpenStaticFish/chattybots/tree/222a382b5d8c2e5f9507afc68ff25b33ba6abdab)

## Owns

ChattyBox dashboard, chatbot SDK, Convex backend, billing, docs site, preview stacks and app deployments.

## Start here

Bun workspace. `apps/app` is the Next.js dashboard/worker; `apps/docs` is Docusaurus marketing, despite older names. Read `convex/GUIDELINES.md` for backend work. Inspect `packages/sdk`, `packages/cli`, `packages/infra`, `packages/i18n` and `autumn.config.ts` by feature.

## Boundaries

Inspect `.github/workflows/ci-preview.yml`, `cleanup-preview.yml`, `deploy-app.yml` and `infra.yml` for callers. Compare identity requirements with the tailnet owner. Shared StaticFish AI workflows, WordPress integration and site-specific configuration are separate.

## Verification

Follow CI-first `AGENTS.md`. Use focused Bun scripts such as `bun run type-check:convex`, `bun run lint:app` and `bun run test:run:docs` for the affected workspace.
