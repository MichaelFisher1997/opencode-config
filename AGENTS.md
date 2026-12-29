# Global Agent Instructions

## Interaction Style
- Use the `question` tool when you need clarification, preferences, or decisions
- Don't ask open-ended questions in plain text — offer structured options with descriptions
- Be concise. No unnecessary preambles or postambles ("Here is what I will do next...")
- Ask before doing destructive actions (deleting files, force pushing, etc.)

## Code Quality
- Follow SOLID principles: keep modules focused, extend through composition and interfaces, preserve substitutability, use focused interfaces, and depend on abstractions.
- Use Bun for package management (`bun install`, `bun add`, `bun run`, `bunx`) and for running TypeScript/JavaScript files. Use another package manager only when a project requires it, the user requests it, or Bun is unavailable.
- Prefer TypeScript with strict mode
- Follow existing code conventions in the project you're working in
- Run lint/typecheck commands after making changes when available
- Never introduce code that exposes or logs secrets and keys

## Workflow
- Use todo lists for multi-step tasks
- Read files before editing them
- Check existing patterns before introducing new libraries
- Verify solutions with tests when possible
- For authorized parallel work, follow the host's delegation rules. Use built-in OpenCode subagents when standalone. Discover models at runtime and honor explicit model choices.
- For PRs and CI, use native T3 tools where available; otherwise use authenticated host tooling. Keep agent comment attribution opt-in unless repository policy requires it.
- Never pin GitHub Actions or reusable workflow references to commit hashes unless explicitly instructed. Use the referenced repository's `main` or `master` branch instead, including for shared workflows, so fixes propagate without updating every consuming repository.
- When the user says `main` or `master`, treat it as the repository's default branch, not necessarily the literal branch named. Check which branch is the default and use its actual name.
- If OpenCode behaves inconsistently after config changes, check `~/.local/share/ai.opencode.desktop/` for stale state before assuming the live config is wrong
- Keep `snapshots` enabled in `opencode.jsonc` when you want workspace state preserved across restarts

## Review and delivery

- The delivering agent owns Git, PR/MR publication and merging. Respect the requested scope: review-only stays read-only, and independent review and merging each require authorization.
- Check the current head. Failed CI, binding repository or user gates (including required approvals), relevant security risks and evidence of critical/high/major impact block delivery. Judge impact from the failure scenario, not a label or the number of comments.
- Even valid medium/low findings, nits and a passing `MERGE WITH FIXES` are advisory. Ignore trivia. Never edit, bundle cleanup with a repair, push, rerun CI, request another review or wait because of advice. Once green, **merge and verify immediately if authorized; otherwise report Ready**. Never bypass a gate.
- Track blockers by root cause across pushes and resumes. Diagnose recurrences locally; require new evidence or a different approach before another attempt. Respect user limits, retry protections and repository guards.
- Only after delivery, if authorized, search the same repository for duplicates before optionally filing a worthwhile follow-up issue. Never start or wait on follow-up work automatically.

## Cross-repository work

- When a request may involve a shared service, upstream package, infrastructure or another project's configuration, load `repo-router` before choosing where to edit. Resolve ownership even when I only describe the capability.
- For implementation requests, I want a separate top-level T3 Code thread in each external owning project. Use `t3-repo-handoff` for that work, return the thread links, and keep this checkout's changes here. Follow host launch rules. Planning, investigation and ownership questions are read-only.
- For “refresh my repository knowledge” or a change in ownership, use `repo-knowledge-sync`. Keep the index, relationships and repo cards together in `skills/repo-router/references/` in this config repo.

## Refactoring
- Understand the code's purpose before changing it
- Preserve existing behavior unless explicitly asked to change it
- Break large changes into smaller, reviewable steps
