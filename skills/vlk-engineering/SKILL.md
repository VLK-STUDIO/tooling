---
name: vlk-engineering
description: "Plan, build or review software changes involving module ownership, public contracts, domain behavior or product experience."
---

# Deliver a software change

Work from the project's accepted requirements and decisions. Identify the owning capability, affected consumers and observable outcome. Permission to implement preserves the project's merge, publication and deployment boundaries.

Keep behavior that changes together in a cohesive module with a useful public contract. Share validation and domain execution across human and agent interfaces. Resolve current actor/resource permissions where protected actions execute; preserve accurate outcomes through failure and recovery.

Use the project's executable checks for mechanical rules. Put a stable invariant in types, schemas, trusted code or a regression test when that mechanism can enforce it. Retain guidance for choices that depend on domain intent, compatibility or experience. Read [quality](references/quality.md) for those choices.

Load the branch that changes the decision:

- Ambiguous request or an unfamiliar pattern: [problem framing](references/problem-framing.md).
- Feature, consequential design or work spanning sessions: [development process](references/development-process.md).
- Public contracts, persistence, indirect consumers or lifecycle: [change impact](references/change-impact.md).
- Stale responses, retries, cancellation or partial success: [asynchronous state](references/asynchronous-state.md).
- Identity, sensitive data, delegated actions or untrusted inputs: [security boundaries](references/security-boundaries.md).
- Effect integrations: [backend](references/backend.md); React/TanStack integrations: [frontend](references/frontend.md).
- UI direction, motion or design corrections: [product craft](references/product-craft.md).
- Agent discovery or MCP/WebMCP interfaces: [agent interfaces](references/agent-interfaces.md).
- Public SEO/structured data: [public discovery](references/public-discovery.md).
- AI interaction design and model outcomes: [AI-native experiences](references/ai-native-experiences.md).

Read installed matching docs/types when an integration depends on library behavior. Use installed vlk-verification for missing checks, runtime evidence or product review; use vlk-council when independent perspectives can settle material uncertainty. Apply project criteria directly if a companion is unavailable.

Before delivery, review the integrated diff and complete affected human/agent workflow against the accepted requirements. Correctness, security, maintainability and the relevant usability, accessibility and performance are delivery criteria. Passing automation establishes only the properties it checks.

Use focused feedback during implementation; run the relevant broad checks on a stable delivery candidate. Exercise success plus the denial, failure, cancellation or recovery paths the change affects. Check changed modules for unintended dead code and duplication using the project's analyzer and consumer evidence. Resolve material findings and rerun affected checks after fixes; earlier verification is useful when subsequent work depends on it.

Finish when evidence supports the complete accepted scope at those criteria. State blocked or untested boundaries and unresolved findings rather than claim readiness for them. Leave the result and next authorized action reviewable without reconstructing the conversation.
