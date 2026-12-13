# Visual verification

Choose the smallest check that can reveal a mistake in the requested work. Respect host permissions, repository rules and the user's requested scope.

## Choose the browser path

- **T3 Code:** use the shared `preview_*` browser only for requested browser work or a user-named page/tab. Start with `preview_status`, then `preview_open` if needed. Prefer snapshot locators. Follow host fallback and tab ownership rules. Do not open a preview just to inspect an unrequested edit.
- **Standalone OpenCode:** when browser work is permitted, load `browser` before the first browser tool call. Use the existing project preview or documented local run workflow, and target the intended tab explicitly.
- **No authorized browser:** use available project checks and inspect layout constraints, semantics and state handlers. Say which rendered behavior was not verified. Never present code inspection as screenshot evidence.

## Inspect, adjust and repeat

1. For a local change, check the affected state and its nearest neighbor. For a page, inspect a representative phone and desktop width, plus the intermediate width where navigation or columns change. Check actual content rather than an idealized short example.
2. Look at the whole composition first. Does attention land on the primary task? Then inspect alignment, wrapping, contrast, image crops, clipped focus rings, sticky elements and unintended horizontal overflow. Use screenshots when permitted and useful; avoid capturing private data.
3. Exercise the main interaction with keyboard and pointer or touch. Check relevant empty, slow, error, success and disabled states with safe fixtures. Do not submit a real purchase, send messages or change production data to demonstrate a design.
4. Check for new console errors or failed assets where available. Compare with the baseline. Fix in-scope problems and revisit the exact failing state and adjacent breakpoint.
5. Summarize verified routes, sizes, states and unresolved limitations. Close only temporary tabs or processes you own, following the host's rules.
