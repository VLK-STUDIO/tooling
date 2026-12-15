---
name: vlk-engineering
description: "Investigate, plan, design, implement, debug or review features, APIs, SDKs, integrations and refactors involving domain rules, public contracts, architecture or product experience. Audit or clean up a codebase. Load before proposing an implementation plan."
---

# Deliver a software change

Identify the owning capability, affected consumers and observable result. Preserve accepted decisions and release authority. For a local correction with unchanged behavior, check the affected output and stop there once required project checks pass.

For a public API, SDK or integration, start with the smallest realistic caller. Define a useful result and a recoverable failure. Keep the documented example executable through public entry points and preserve existing consumer contracts.

Load the references that change a decision:

- Repository-wide audit, product review or comprehensive cleanup → [comprehensive review](references/comprehensive-review.md).
- Ambiguous goal or unfamiliar solution → [problem framing](references/problem-framing.md).
- Every new or changed product capability → [agent interfaces](references/agent-interfaces.md). People must complete the task directly and agents through a discoverable structured operation under the same domain rules.
- Feature design, repeated failures or multi-session work → [development process](references/development-process.md).
- Module boundaries, names, complexity or exceptions → [quality](references/quality.md).
- Public contracts, persistence or indirect consumers → [change impact](references/change-impact.md).
- Races, retries or partial success → [asynchronous state](references/asynchronous-state.md).
- Identity, delegation, sensitive data or untrusted inputs → [security boundaries](references/security-boundaries.md). Enforce current actor and resource permissions at execution.
- Effect → [backend](references/backend.md). React/TanStack → [frontend](references/frontend.md). Check installed versions and types.
- Interaction or visual direction → [product craft](references/product-craft.md). Search visibility → [public discovery](references/public-discovery.md). Model-driven behavior → [AI experiences](references/ai-native-experiences.md).

Keep related behavior behind a cohesive contract. Encode stable invariants in types, schemas, trusted code or tests. Check changed modules for dead code and duplication against real consumers.

Review the integrated diff and exercise the complete affected workflow, including both product paths and relevant denial, failure or recovery. Use focused feedback while iterating and broad checks on the settled change. Resolve material findings and report observed results, limitations and remaining risks.
