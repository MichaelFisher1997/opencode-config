# Motion

Give each transition a purpose: reveal a relationship, confirm an action or help someone follow a state change. If removing an effect improves comprehension or speed, remove it.

- Match existing motion tokens and component behavior. Keep frequent actions immediate, interruptible and responsive to repeated input.
- For expressive work, concentrate unprompted movement in one meaningful moment. Avoid delaying access to content, animating every section on scroll or replaying entrances on routine navigation.
- Prefer transforms and opacity for decorative transitions. Reserve space for media and verify that motion does not cause jumps, obscure controls or leave invisible elements focusable.
- Respect `prefers-reduced-motion` in CSS and scripted animation. Replace large movement, parallax and autoplay with a stable view or immediate state change. Keep feedback understandable with animation disabled.
- Test cancellation, quick reversal, keyboard activation and reduced motion. Completion must not depend solely on a transition event that might never fire.
