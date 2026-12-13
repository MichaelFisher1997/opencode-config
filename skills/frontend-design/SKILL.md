---
name: frontend-design
description: Design, implement or critique websites, application screens and UI components. Use for visual direction, responsive layouts, typography, interaction states, accessibility and UI polish, from small fixes to full redesigns.
license: Apache-2.0
---

# Frontend design

Start with the person using the interface, the task they need to complete and the content that matters most. Follow the brief, supplied references and brand constraints. If a missing decision would materially change the result, use `question` with concrete options. Otherwise proceed with the evidence available.

## Match the work to the request

Inspect the affected route, neighboring screens, shared primitives, tokens, assets and dependencies before choosing a direction. Read only the relevant references below.

| Request | Approach |
| --- | --- |
| Local fix | Trace the cause, make the smallest correction and check adjacent states. Skip design proposals. |
| Feature in an existing product | Match its navigation, spacing, type, controls and interaction conventions. Reuse components before introducing variants. |
| New experience or explicit redesign | Choose a direction grounded in the subject. Compare plausible layouts, settle the visual hierarchy and test it against representative content before building. Preserve existing behavior unless the brief changes it. |
| Critique or design direction only | Return prioritized findings or an actionable specification with layout, states and responsive behavior. Do not edit files. |

## Choose references by decision

- [Visual design](references/visual-design.md) — composition, palette, imagery and a design brief for new work.
- [Typography](references/typography.md) — hierarchy, readable text, numbers and font choices.
- [Application UI](references/application-ui.md) — task flows, forms, dashboards and responsive behavior.
- [Accessibility](references/accessibility.md) — semantics, focus, keyboard, contrast and reflow.
- [Motion](references/motion.md) — purposeful feedback and reduced motion.
- [UX writing](references/ux-writing.md) — labels, instructions, empty states and recovery.
- [Visual verification](references/visual-verification.md) — rendered checks and browser routing in T3 and standalone OpenCode.

## Build and verify

For implementation requests, carry the work through to working interactions. Use the project's framework, styling conventions and data flow. Prefer native controls and existing dependencies; justify additions. Use Bun for JS/TS tooling unless the project requires otherwise. Keep styles scoped, preserve unrelated behavior and avoid a global theme change for a local problem.

Check the main task at narrow and wide sizes. Make it usable by keyboard and touch, keep focus visible, respect reduced motion and cover relevant loading, empty, error and success states. Run the project's applicable checks. Follow the visual verification guide when inspecting a rendered result. Report the outcome and actual checks briefly, distinguishing code inspection from observed behavior.

For requested design research use `firecrawl` on public references. Use `cloudflare-web-perf` for requested performance audits and `review-loop` for explicitly requested independent review. Neither review nor delivery starts automatically.

Adapted from [Anthropic's frontend-design](https://github.com/anthropics/claude-plugins-official/tree/c976f697a0dd0ea98e9836908c6954f490674239/plugins/frontend-design) by Prithvi Rajasekaran and Alexander Bricken. Modified for OpenCode and T3 with scoped workflows, engineering guidance and separate references. [Apache License 2.0](LICENSE.txt).
