# Review the delivered product

Use this reference for delivery claims beyond existing UI checks. Review a changing draft on its ordinary flow first; apply the relevant stress, accessibility and recovery checks once its direction is stable. Scope the complete affected flow; expand to page families for a milestone or explicit app audit. Preserve accepted component behavior, product decisions and execution authority.

## Reach the claimed state

Name relevant data, actor, viewport, state and expected outcome. Exercise realistic difficult values and normal cases through the actual fixture/API/props boundary. Before geometry or screenshots, assert a known record, value or confirmed effect. A visible shell, elapsed delay or network idle can still show loading content or the wrong data.

The [readiness example](../examples/readiness.mjs) demonstrates a loading-shell false pass and loaded-state overflow in a server-free fixture. It is an optional example for a project with Playwright and Chromium, rather than an application dependency or CSS recipe. Measured historical results belong in validation records.

Automate stable checks for readable content, overflow, visible/reachable actions, keyboard/focus behavior and reduced-motion treatment where the project supports them. Geometry alone cannot show that a value distinguishes the intended record. A scripted click can reach an action the user cannot see.

## Resolve the actual design question

For a product audit, start one task from the user’s goal without following the test script. Where must they guess, re-enter known information or inspect a second screen to understand the result? Try recovering after an interruption. Support proposed changes with observed friction and check whether the extra step protects a necessary decision. Keep subjective preferences separate from demonstrated failures.

Select specialist skills only for relevant gaps, using [publisher listings](https://skills.sh/emilkowalski/skills) and their current source, invocation and mutation policy. Preserve explicit-only invocation. The [AI for UI index](https://aiforui.dev/skills) supplies examples; the [polish workflow](https://aiforui.dev/polish) supplies candidate passes, not a mandatory sequence for every change.

Choose stress-content review, layout-shift investigation, mobile interaction, animation review or visual craft from the observed problem. Compare the same intended state before and after. A live example is useful when its interaction answers an unresolved question; merely reading it supplies source guidance. Test fixes affected by later changes at completion, or earlier when continuing depends on their correctness.

For motion, assess purpose, frequency, input path, interruption, reversal and frame behavior. Removal must preserve final content, focus, unmount and domain completion. For mobile, inspect visible action geometry and scrolling at the correct containing and visual viewport. Browser emulation does not establish physical-device behavior.

Try unfamiliar instrumentation on a small flow when its operation is uncertain. Record conditions that affect the comparison; controlled delay or CPU throttling establishes only that simulation. Preserve human outcome checks through the product interface and agent outcome checks through the capability's structured operation, across the flow's normal, cancelled and recovery paths.

If an action navigates away before returning a result, use [independent outcome checks](project-verification.md) across the navigation.

## Close the review

Review the final integrated experience against agreed criteria, including hierarchy, readability, responsiveness and truthful outcomes. Fix at the owning capability; keep contextual tradeoffs explicit.

Retain useful regression fixtures and findings. Give temporary recordings/scripts known ownership and a retention decision, then remove owned paths and retire their links when no longer useful. Preserve private browser state and keep sensitive data out of shared evidence.

Report covered revision, fixtures/states, actual observations, applied findings and unavailable scope in existing records. Finish when evidence supports the experience within those limits and retained artifacts remain accessible.

This method draws on AI for UI's public workflow and [the inspected Emil Kowalski cohort](https://github.com/emilkowalski/skills/tree/f2a50de0df80919bea4a498af1c7d2b38bce5ebf). Publisher instructions remain upstream.
