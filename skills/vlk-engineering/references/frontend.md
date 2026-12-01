# React and TanStack projects

For a project that chooses React/TanStack, prefer scoped API-backed collections and live queries where they fit. Bind collection lifetimes to the authenticated actor and query client. Reconcile server IDs and confirmed data, isolate pending optimistic state, and handle rollback/background refresh deliberately. Authentication proof, credentials and current backend authority remain request flows rather than optimistic collection facts.

Reserve useEffect primarily for external synchronization. Prefer derived rendering, events, queries/collections, callback refs and supported external-store subscriptions. Moving an unnecessary effect into a hook does not resolve its ownership problem. This is guidance, not a useEffect lint rule.

Organize feature modules by components, hooks, queries, providers and utilities as those responsibilities arise. Product layouts belong to a named product module; a ui module contains small styled primitives. Do not create empty folders or impose this frontend organization on backend services.

Build small styled primitives on the project's chosen component library. Read its installed docs and preserve behavior, props, refs, state attributes and keyboard/focus handling. Prefer the project's Tailwind utilities and theme tokens for authored styling. Where controls expose agent interfaces, preserve those contracts and keep sensitive data outside observations.

Motion should provide purposeful feedback without delaying readable information or keyboard work. Reuse the project's motion tokens, honor reduced-motion preferences and use the simplest supported mechanism. Consult independently installed design/animation skills when available and applicable; this skill requires no proprietary companion or fixed animation library.
