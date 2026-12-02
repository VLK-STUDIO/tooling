# React and TanStack projects

At startup and during feature design, inspect the TanStack suite for relevant capabilities. Prefer Query for server state and Form for forms; assess DB when collections or synchronization benefit the workflow, Table for tabular behavior, Virtual for relevant rendering needs, and other packages by responsibility. Read current installed guidance and choose the useful subset. Reassess as features evolve.

For a project that chooses React/TanStack, prefer scoped API-backed collections and live queries where they fit. Bind collection lifetimes to the authenticated actor and query client. Reconcile server IDs and confirmed data, isolate pending optimistic state, and handle rollback/background refresh deliberately. Authentication proof, credentials and current backend authority remain request flows rather than optimistic collection facts.

Reserve useEffect primarily for external synchronization. Prefer derived rendering, events, queries/collections, callback refs and supported external-store subscriptions. Moving an unnecessary effect into a hook does not resolve its ownership problem. This is guidance, not a useEffect lint rule.

Organize feature modules by components, hooks, queries, providers and utilities as those responsibilities arise. Product layouts belong to a named product module; a ui module contains small styled primitives. Do not create empty folders or impose this frontend organization on backend services.

For new VLK web applications, prefer UI SDK behavior with Tailwind styling and semantic design tokens. Use shadcn/ui as a styling reference. Preserve an adopting project's accepted component system. Read installed, version-matching component docs and types; use existing components and compose supported behaviors for custom primitives. Preserve props, refs, state attributes, keyboard/focus handling, accessible names, and agent actions while styling.

Treat UI SDK agent behavior and WebMCP as part of the interface contract. Route state and validation through supported change callbacks so human and agent changes reach the same domain operation. Read [agent interfaces](agent-interfaces.md) for the browser bridge and verification responsibilities.

Motion should provide purposeful feedback without delaying readable information or keyboard work. Reuse the project's motion tokens, honor reduced-motion preferences and use the simplest supported mechanism. Use applicable independently installed Emil Kowalski skills for design-engineering craft, motion creation/review, animation performance, realistic content, and exploration. Apply that craft through the chosen component behavior and the product's intended experience. Preserve confirmed taste, scope, and rationale in project records.
