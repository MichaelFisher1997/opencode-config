# Accessibility checks

Choose checks that match the changed interaction. Automated checks alone cannot establish usability.

1. **Structure:** use landmarks, meaningful heading order, links for navigation and buttons for actions. Prefer native controls. Provide accessible names for icon controls, labels for fields, useful alternatives for informative images and empty alternatives for decoration.
2. **Keyboard:** complete the main flow with Tab, Shift+Tab and the expected activation keys. Check visible focus, logical order and sticky headers that might cover focus. Use established keyboard patterns for composite widgets.
3. **Overlays:** move focus into modal dialogs, keep background controls inactive, provide a clear dismissal path and return focus to a sensible control on close. Don't trap focus in nonmodal surfaces.
4. **Status:** associate errors and instructions with their fields. Announce important asynchronous results without repeatedly interrupting the user. Pair color with text, shape or an icon that has an accessible equivalent.
5. **Contrast:** aim for at least 4.5:1 for normal text and 3:1 for large text and essential control boundaries or indicators. Check actual rendered backgrounds, including focus, hover and image overlays.
6. **Adaptation:** check at 200% text size and narrow widths around 320 CSS pixels. Keep controls reachable and comfortably separated. Provide touch and keyboard equivalents for hover or dragging. Respect reduced motion and preserve system focus indicators in forced colors.
