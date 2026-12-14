# Parity between people and agents

For every new or changed product capability, start with the outcome and the role entitled to it. Trace the task in both directions. What can a person do that an agent cannot? What can an agent do that a person cannot? Include reads, choices, corrections and recovery. A visual change alone needs no corresponding tool.

## Design both paths together

- Identify how a person discovers the task, makes decisions and checks the result in the product without needing an agent.
- Starting with the same task and permitted context, show how an agent finds the operation, obtains valid inputs, invokes it and verifies the result without driving the screen. Give operations domain names, input schemas and structured results. Expose relevant choices and identifiers within the caller's scope.
- Reuse a supported API, CLI, MCP tool or other structured interface when it covers the task. A documented CLI with machine-readable output can serve both audiences. A private function or an endpoint only known to the implementer leaves a discovery gap.
- Route both paths through the same domain rules. Enforce current permissions, delegation limits and data visibility at execution. If a person must approve, let the agent request approval, observe the decision and continue only as authorized. Read [security boundaries](security-boundaries.md) for sensitive actions.

For example, when adding rescheduling, a person can choose a booking and a new time in the calendar. An agent needs to find the booking, list available times and submit the change using the returned identifiers. If the slot fills, both paths must reveal the conflict and let the caller choose again. A successful change must appear in both the calendar and a fresh booking query. If the agent later gains an option to notify attendees, check that a person can make that choice too.

## Audit existing access

For a whole-product review, group tasks by outcome and role. Start once from visible actions and once from registered operations. Match each group to its counterpart, any human decision and the evidence available. Distinguish a missing operation from one that exists but cannot be used with the context supplied. Probe the most consequential uncertainty beyond the best-tested workflow.

Try two similar eligible targets together. Can each caller tell which record an action affects from its own view? Layout, list order and hidden fixture IDs can conceal ambiguity. Use scoped labels or stable references that preserve privacy. Act on one target, then check both the intended effect and the unchanged neighbor.

## Verify the outcome

Run the same acceptance scenario through each supported path from equivalent starting states. Compare the resulting state and side effects, including relevant denials, cancellation, partial success and uncertain outcomes. For shared state, read each change back through the other interface. Keep repeatable comparisons in the project's workflow tests.

Treat a missing path as a delivery gap. Identify the affected task, any explicit project constraint and what remains unavailable. Screen automation exercises the human interface only.

## Backend MCP and other interfaces

When the structured operation is MCP, expose the domain capability through supported MCP primitives and public contracts. Tool descriptions and input/output schemas should explain useful actions and their results. Resources should provide relevant, scoped context. Keep the adapter thin and invoke the shared domain implementation.

Read matching SDK types and the current [MCP specification](https://modelcontextprotocol.io/specification/latest) before implementing protocol-sensitive behavior. Exercise discovery, requests, authorization, errors, cancellation, and completion at the real interface boundary.

## Browser UI SDK and WebMCP

Read the installed UI SDK framework index and the relevant component and agent pages. The [publisher's skill](https://skills.sh/vercel-labs/ui/ui-sdk) covers composing behavior, building custom primitives, and agent integration.

Give controls meaningful accessible names and discoverable choices. Expose custom primitive actions deliberately. Keep state changes and validation in supported change callbacks: agent API actions can bypass pointer and keyboard handlers. Ensure the app sees and can govern the resulting change.

For a browser agent interface, wire the bridge and supported WebMCP registration to the domain operations. Check that the exposed actions cover the complete task. Preserve the project's confirmation, sensitive-field, and visibility rules. Observe the final state and domain outcome after an action, including cancellation and partial success.

Check human keyboard, focus, pointer, and accessibility behavior independently of agent actions. Verify control discovery and agent flows through the bridge. Verify WebMCP registration and operation in a supporting browser/host when claiming live WebMCP behavior; report bridge or simulated checks as the layer they actually establish.

## Coding-agent DX

Give coding agents clear responsibility names, explicit public exports, truthful contracts, and concise pointers to relevant domain records and decisions. Keep behavior that changes together in cohesive modules. Prefer interfaces that expose outcomes and hide implementation complexity.

Make build, check, and diagnostic commands discoverable. Diagnostics should identify the failing capability and supply actionable context. Keep controlled reproductions, consumer fixtures, and runtime observations available where the project needs them.

Review a realistic development task: can a fresh agent find the owner, understand its interface, make the intended change, run meaningful feedback, and recognize failure? Improve navigation, contracts, or feedback when that path is unnecessarily difficult.
