---
name: vlk-engineering
description: Apply VLK discipline when implementing or reviewing features, module contracts, agent interfaces, or product quality.
---

# VLK engineering

Read the adopting project's existing domain records and decisions before changing behavior. Use its vocabulary, authority boundaries, stack and accepted product choices. Distinguish confirmed policy, proposals and deferred capabilities; this skill does not authorize new policies or external actions. Use the project's existing documentation structure.

Deliver excellent output for the agreed scope. Evaluate actual correctness, performance, design, usability, DX, and architectural quality wherever applicable. Passing checks establishes a baseline; completion requires reviewing and refining the delivered result. Scale the review method to the task while maintaining the quality bar.

## Ownership and interfaces

- Keep behavior that changes together inside a cohesive capability module. Name modules for responsibility; avoid folders named shared and global bags of helpers. Promote code into a package when concrete consumers and a useful runtime or authority boundary justify it. A line ceiling does not justify arbitrary fragments.
- Declare public exports and dependencies. Consume another module's public interface rather than its implementation files. Enforce agreed browser/server and package boundaries mechanically when the project has those boundaries; choose local tags and denial lists from its domain.
- Define schemas for request, response and persisted transition contracts before wiring interfaces. Share validation and typed outcomes across UI, API, CLI and agent entry points. Keep validation failure, permission denial, provider unavailability and partial completion distinguishable.
- Backend authorization uses current actor/resource state under the project's freshness and outage policy. UI capabilities and token claims are hints or snapshots, not universal authority. Check all required predicates at execution; do not create mutable authorization state shared between actors.
- Model pending, confirmed, failed and partially applied outcomes honestly. Delivery acknowledgement may differ from business completion. When the operation requires durable coordination, preserve transactional state/event capture, idempotency, ordering and reconciliation; do not claim a fire-and-forget callback guarantees delivery.
- Diagnostics expose only approved, minimal data. Preserve useful categories and status without returning credentials, signing material, proof, personal records or raw provider payloads to logs and agent observations.

## Code and feedback

Prefer zero or one parameter; independently named inputs use one object. Do not hide positional arguments inside tuples to pass a count rule. Use braces and early exits. Public declarations usually belong near the top, with private helpers below; preserve initializer dependencies, even when a private constant must precede an export.

Read [quality conventions](references/quality.md) when applying lint, formatting, exceptions or validation. Separate mechanically enforced choices from judgment about cohesion, naming and the truth of an exception. Fix causes instead of weakening rules or manufacturing suppressions.

Use installed `vlk-feedback` when important claims lack usable checks or observations, or when failures reveal a feedback gap. Autonomously strengthen justified local deterministic checks and retain confirmed learning in project records. A reusable tooling proposal needs a public reproducer and duplicate-issue search; submission follows the project's existing contribution authorization.

Consult installed, matching library guidance before composing version-sensitive APIs. Revalidate dated dependency catalogs against the intended runtime and tested cohort; a reference project's versions are not a universal mandate. Record exactly which checks ran and what they prove. Unit, protocol and simulated editor checks do not prove production deployment, live provider integration or a manual editor-save flow.

Read [asynchronous state guidance](references/asynchronous-state.md) when reviewing concurrent work, retries, partial success or delayed UI results. Read [backend guidance](references/backend.md) for Effect and schema-first services, and [frontend guidance](references/frontend.md) for React/TanStack projects. These are conditional preferences, not dependencies required by this skill or the lint package.

## Product and agent experiences

Treat agents as first-class app users. During meaningful feature design, assess human usage, agent usage, and coding-agent DX. Read [agent interfaces](references/agent-interfaces.md) for backend MCP decisions, browser WebMCP, shared behavior, and development interfaces. Assess MCP exposure when it improves agent discovery or use; preserve the shared authoritative domain path.

Read [product craft](references/product-craft.md) for UI interaction design, visual refinement or recurring design feedback in any stack. It selects relevant publisher-maintained skills, separates exploration from implementation, and retains confirmed preferences at the right scope. Use installed `vlk-feedback` for product-review evidence and closure.

Read [public discovery](references/public-discovery.md) for public-facing content, SEO, AEO/GEO, and Schema.org JSON-LD. Read [AI-native experiences](references/ai-native-experiences.md) when the product includes AI capabilities. Explore interaction models that make AI useful and distinctive, and evaluate the actual workflow.

Use installed `vlk-council` autonomously when competing approaches, consequential uncertainty, or specialist evaluation benefits from independent perspectives. It owns the council workflow: alternative exploration or focused parallel evaluation, independent initial assessments, targeted critique, accountable synthesis, and verification. When unavailable, review the relevant perspectives directly and report the limit to independent evidence.
