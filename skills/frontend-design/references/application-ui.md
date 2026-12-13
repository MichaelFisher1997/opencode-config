# Application UI

Trace the primary workflow from entry through completion and recovery. Match the product's existing conventions for navigation, permissions, data fetching, validation and persistence.

| Surface | Prioritize |
| --- | --- |
| SaaS or settings | Group related decisions, show saved versus pending changes and make save behavior explicit. |
| Dashboard | Lead with the question a user needs answered. Show units, time range and comparison baseline. Prefer aligned rows for comparison over isolated metric tiles. |
| Developer tool | Keep commands and output selectable, preserve meaningful whitespace and make long paths and errors inspectable. Keep frequent actions keyboard accessible. |
| Mobile | Put essential actions within reach. Account for the software keyboard, safe areas, orientation and touch without hover. |

## Design around actual state

- Distinguish first use from filtered-out results, denied access and failed loading. Give each a relevant next action.
- Keep useful previous content during refresh when accurate. Mark stale data if it could affect a decision. Avoid layout jumps and duplicate submissions.
- Use persistent labels and adjacent field errors. Preserve input after failure. After success, show the resulting state rather than relying on a disappearing toast.
- Keep navigation, selection and filters predictable across back, refresh and detail views. Test both one item and many.
- Reflow when the content stops fitting. Preserve task order, labels and key actions. For inherently wide tables or code, constrain scrolling to the region rather than hiding information or scrolling the entire page.
- Use real handlers and existing data contracts. In a prototype, make sample data identifiable and state which actions are simulated.
