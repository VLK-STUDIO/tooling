---
name: vlk-engineering
description: Plan, build or review a software change. Keep ownership clear, preserve public contracts and verify the affected workflow.
---

# Deliver a software change

Use the project's language, stack and accepted decisions. Keep agreed requirements, proposals and deferred work separate. Permission to implement does not grant permission to merge, publish or deploy.

## 1. Know what should change

Name the intended outcome, the code that owns it and the affected human and agent workflows. Decide how to check success and where permissions or data access matter. Reuse existing answers; ask only about unknowns that change the next step.

For features, high-impact changes or work spanning sessions, read [development process](references/development-process.md). Small understood changes can proceed directly. If the request could mean different problems, or an unfamiliar pattern could change the design, read [problem framing](references/problem-framing.md).

## 2. Put behavior in the right place

- **Keep related behavior together.** A module hides its internal decisions and exposes useful behavior. Name it by responsibility, with explicit exports and dependencies. A new package needs real consumers and a runtime or permission boundary; file length alone is not a reason to split it.
- **Share contracts across interfaces.** Use schemas for requests, responses and stored state transitions. Human, API, CLI and agent entry points share validation and typed outcomes. Enforce the project's browser/server and package boundaries.
- **Check permissions where actions run.** Check the current actor and resource on every protected operation, including retries and queued work. UI state and token claims can be stale. Keep mutable permission state private to its actor.
- **Report what actually happened.** Distinguish pending, confirmed, failed and partly applied work. Keep invalid input, denial and unavailable services separate. A receipt is not proof of business completion.
- **Fix the cause.** Prefer changing ownership or data representation so the failure cannot recur. Then enforce the invariant, checking valid cases too. Keep guidance where judgment is needed or checks do not reach consumers.

For identity, sensitive data, privileged integrations or untrusted agent inputs, read [security boundaries](references/security-boundaries.md). Keep diagnostics minimal and approved; exclude credentials, personal records and raw provider payloads.

## 3. Use the guidance this change needs

Read [quality conventions](references/quality.md) when editing code. It covers lint, formatting, justified exceptions and the design choices that remain judgment.

Read matching installed docs/types before version-sensitive integration. Follow accepted project choices over dated catalogs; application stacks remain optional. Load the references that fit the work:

- Retries, cancellation, stale responses, partial success or durable external work: [asynchronous state](references/asynchronous-state.md).
- Changes to public contracts, persistence, indirect consumers or lifecycle: [change impact](references/change-impact.md).
- Effect or schema-first services: [backend guidance](references/backend.md).
- React/TanStack apps using the VLK web profile: [frontend guidance](references/frontend.md) routes every app-authored dialog and modal through Cue, uses UI SDK directly for popovers, and explains each library's responsibility.
- UI direction, motion, polish or recurring design corrections: [product craft](references/product-craft.md).
- Capability discovery for people or agents, including MCP/WebMCP: [agent interfaces](references/agent-interfaces.md).
- Public content, SEO/AEO/GEO or structured data: [public discovery](references/public-discovery.md).
- Workflows that could benefit from AI interpretation, generation or proactivity: [AI-native experiences](references/ai-native-experiences.md). Require useful results, user control and truthful outcomes.

## 4. Check the whole affected workflow

Use installed vlk-verification for missing checks, runtime evidence or product review. Choose evidence for affected requirements, including denial, failure or recovery when the change touches them. State what ran: unit, protocol and simulated editor checks do not prove live-provider, deployment or extension-host save behavior.

Passing checks is the baseline. Review and refine the actual result for correctness, performance, design, usability, coding-agent experience and maintainability where they apply.

Use installed vlk-council when competing approaches or important uncertainty need independent evaluation. Use installed vlk-feedback for VLK problems or observed shared improvements. If a companion is unavailable, apply the project's criteria directly and report the limit.

Done when the workflow meets its agreed criteria, findings are fixed or accounted for, and the evidence supports the result. Leave confirmed learning, owned artifacts and the next authorized action easy to find.
