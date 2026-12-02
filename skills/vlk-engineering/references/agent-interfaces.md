# Agents are first-class users

For every meaningful app capability, consider people using the product, agents using it, and coding agents maintaining it. Include their workflows while designing the feature, its contracts, and its feedback.

## Design the agent workflow

Establish what an agent must discover, read, change, and confirm. Use domain names, descriptive schemas, discoverable allowed choices, observable state, and structured outcomes. Make validation failures, denials, unavailability, partial completion, and uncertain external outcomes distinguishable.

Choose actor identity and delegation from the project's policy. Agent entry points use the same domain operations, current authorization, and data visibility as other interfaces. Preserve useful minimal observations and operation ownership.

Completion: an agent can identify the capability, understand its inputs and effects, perform the allowed operation, and inspect its actual outcome.

## Backend MCP and other interfaces

Assess MCP during feature design when tools, resources, or their discovery improve the agent workflow. A well-described API or CLI may already serve the consumer; choose the surface that makes the task clear and reliable. Record the reason for the choice.

Expose meaningful domain capabilities through supported MCP primitives and public contracts. Tool descriptions and input/output schemas should explain useful actions and their results. Resources should provide relevant, scoped context. Keep the adapter thin and invoke the shared domain implementation.

Read matching SDK types and the current [MCP specification](https://modelcontextprotocol.io/specification/latest) before implementing protocol-sensitive behavior. Exercise discovery, requests, authorization, errors, cancellation, and completion at the real interface boundary.

## Browser UI SDK and WebMCP

Read the installed UI SDK framework index and the relevant component and agent pages. The [publisher's skill](https://skills.sh/vercel-labs/ui/ui-sdk) covers composing behavior, building custom primitives, and agent integration.

Give controls meaningful accessible names and discoverable choices. Expose custom primitive actions deliberately. Keep state changes and validation in supported change callbacks: agent API actions can bypass pointer and keyboard handlers. Ensure the app sees and can govern the resulting change.

Build the browser agent bridge and supported WebMCP registration into the interface. Preserve the project's confirmation, sensitive-field, and visibility rules. Observe the final state and domain outcome after an action, including cancellation and partial success.

Check human keyboard, focus, pointer, and accessibility behavior independently of agent actions. Verify control discovery and agent flows through the bridge. Verify WebMCP registration and operation in a supporting browser/host when claiming live WebMCP behavior; report bridge or simulated checks as the layer they actually establish.

## Coding-agent DX

Give coding agents clear responsibility names, explicit public exports, truthful contracts, and concise pointers to relevant domain records and decisions. Keep behavior that changes together in cohesive modules. Prefer interfaces that expose outcomes and hide implementation complexity.

Make build, check, and diagnostic commands discoverable. Diagnostics should identify the failing capability and supply actionable context. Keep controlled reproductions, consumer fixtures, and runtime observations available where the project needs them.

Review a realistic development task: can a fresh agent find the owner, understand its interface, make the intended change, run meaningful feedback, and recognize failure? Improve navigation, contracts, or feedback when that path is unnecessarily difficult.
