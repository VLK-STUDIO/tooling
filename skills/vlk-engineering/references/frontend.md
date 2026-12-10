# React and TanStack projects

At startup and during feature design, inspect the TanStack suite for relevant capabilities. Prefer Query for server state and Form for forms; assess DB when collections or synchronization benefit the workflow, Table for tabular behavior, Virtual for relevant rendering needs, and other packages by responsibility. Read current installed guidance and choose the useful subset. Reassess as features evolve.

For a project that chooses React/TanStack, prefer scoped API-backed collections and live queries where they fit. Bind collection lifetimes to the authenticated actor and query client. Reconcile server IDs and confirmed data, isolate pending optimistic state, and handle rollback/background refresh deliberately. Authentication proof, credentials and current backend authority remain request flows rather than optimistic collection facts.

Reserve useEffect primarily for external synchronization. Prefer derived rendering, events, queries/collections, callback refs and supported external-store subscriptions. Moving an unnecessary effect into a hook does not resolve its ownership problem. This is guidance, not a useEffect lint rule.

Organize feature modules by components, hooks, queries, providers and utilities as those responsibilities arise. Product layouts belong to a named product module; a ui module contains small styled primitives. Do not create empty folders or impose this frontend organization on backend services.

For new VLK web applications, prefer UI SDK behavior with Tailwind styling and semantic design tokens. Use shadcn/ui as a styling reference. Preserve an adopting project's accepted component system. Read installed, version-matching component docs and types; use existing components and compose supported behaviors for custom primitives. Preserve props, refs, state attributes, keyboard/focus handling, accessible names, and agent actions while styling.

In VLK React web apps, define and open every app-authored dialog and modal through Cue. This keeps definitions, results, stacking, and dismissal consistent across the app. Render each React card with UI SDK. Cue owns overlay definitions, opening and results, the stack, and shared backdrop; UI SDK owns accessible semantics, focus and keyboard behavior, page isolation, and scroll locking for modal cards. Keep dismissal synchronized and let one library handle Escape. Read the publisher's [Cue skill](https://skills.sh/vlk-studio/cue/cue) for provider, card, and dismissal wiring.

For popovers, use UI SDK directly by default. Cue's VLK profile default covers dialogs and modals.

Treat UI SDK agent behavior and WebMCP as part of the interface contract. Route state and validation through supported change callbacks so human and agent changes reach the same domain operation. Read [agent interfaces](agent-interfaces.md) for the browser bridge and verification responsibilities.

For interaction design, motion, visual refinement or recurring design corrections, read [product craft](product-craft.md). Apply its selected specialist skills through the component contracts above. Use installed `vlk-verification` when the delivered workflow needs state, interaction or visual evidence.
