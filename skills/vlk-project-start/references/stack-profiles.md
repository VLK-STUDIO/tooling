# Preferred stack profiles

Use these defaults for new projects. Keep an adopting project's accepted stack. Choose versions against current publisher guidance and installed APIs; a package's compatible runtime and dependency cohort constrain the choice. A preference earns a departure when concrete requirements justify it.

## TypeScript foundation

Prefer TypeScript, Node.js, and pnpm. Use strict type checking and explicit public interfaces. Adopt `@vlkoss/oxc` lint and formatting presets with their supported Oxc cohort; read the published package guide before configuring them. The package's declared Node support takes precedence over an arbitrary runtime pin.

Pair Oxc's file-level lint and formatting with Fallow's repository-level analysis for TypeScript and JavaScript. Pin Fallow as a root development dependency and configure each repository's workspaces, runtime/support entry points, and externally consumed public packages. Check `fallow list --workspaces`, `fallow list --entry-points`, and `fallow list --plugins` before acting on dead-code findings. Use full reports to triage existing issues and `fallow audit` in CI to gate introduced findings. Keep issue policy and any baseline project-specific. The CLI works across coding-agent hosts; add publisher-owned skills, MCP, or hooks only when the project's agents need them. The npm package requires Node.js 22 or later. See Fallow's [installation](https://fallow.tools/docs/installation/), [monorepo](https://fallow.tools/docs/guides/monorepo/), [adoption](https://fallow.tools/docs/guides/adopt/), and [coding-agent integration](https://fallow.tools/docs/start/first-agent/) guidance.

Departures from VLK lint and formatting defaults are exceptional. Record the actual interoperability or project requirement and the narrowest exception. Preserve meaningful comments through the preset's specifically justified local exceptions. Resolve diagnostics at their cause.

## Web applications

| Concern                          | Default                                 | Selection discipline                                                                                  |
| -------------------------------- | --------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Framework                        | React and TanStack Start                | Use the project's routing and rendering needs to configure it.                                        |
| Server state and forms           | TanStack Query and Form                 | Prefer them for their respective responsibilities.                                                    |
| Additional frontend capabilities | The relevant TanStack suite             | Inspect DB, Table, Virtual, and other packages when a feature can benefit; install the useful subset. |
| Component behavior               | UI SDK                                  | Use its components and compose its behaviors for human and agent interaction.                         |
| Dialog and modal flows           | Cue (React)                             | Define and open every app-authored dialog and modal through Cue. Render the card with UI SDK.         |
| Popover flows                    | UI SDK                                  | Use UI SDK directly for popovers by default.                                                          |
| Styling                          | Tailwind CSS and semantic design tokens | Use shadcn/ui as a styling reference while preserving UI SDK behavior and agent contracts.            |
| Backend logic                    | Effect                                  | Prefer services/layers, schema-first contracts, typed failures, and scoped resources.                 |
| Database                         | PostgreSQL on Railway                   | Configure resources for the actual storage and recovery requirements.                                 |
| ORM                              | Drizzle with Effect integration         | Verify the selected driver's queries, transactions, and adapter compatibility.                        |
| Authentication                   | Better Auth with Effect integration     | Preserve the supported Web/Promise boundary and verify the database adapter.                          |
| Authorization                    | Permix with Effect integration          | Derive rules from the current actor/resource policy and keep actor state isolated.                    |
| Hosting and supported resources  | Railway                                 | Prefer Railway wherever it supports the requirement; justify other infrastructure.                    |
| Infrastructure as code           | Railway native TypeScript IaC           | Use its current project-level authoring and plan/apply workflow.                                      |

Install Cue and its companion skill in every React web app using this profile. Use the [supporting-skill catalog](skill-catalog.md) for the publisher source and installation command. See frontend guidance for the Cue and UI SDK responsibilities.

Treat agents as first-class users during feature design. Assess useful backend MCP surfaces, browser WebMCP support through UI SDK, and coding-agent DX. Shared domain operations and permissions govern every interface.

For public pages, plan SEO and AEO/GEO, including truthful Schema.org JSON-LD that matches visible content. For AI capabilities, explore interaction models that make AI a distinctive, useful part of the product. Select the relevant design, discovery, and AI implementation guidance.

## Backend services

Use the TypeScript foundation and Effect. Prefer PostgreSQL, Drizzle, Better Auth, and Permix when persistence, identity, and authorization are required; use their verified Effect integrations. Prefer Railway hosting and native IaC for supported services and resources.

Choose HTTP, CLI, MCP tools/resources, or other entry points from consumers' workflows. An MCP surface should improve agent discovery or use. Give each interface the same authoritative domain path and typed outcomes.

Use Effect for in-process work. Select a durable queue or workflow engine when persistence, retries, ordering, or restart recovery require one. Establish the required delivery and idempotency semantics before choosing the engine.

## Libraries and CLIs

Use the TypeScript foundation when it fits the target ecosystem. Define public exports, dependency ownership, and supported consumers. For npm packages, verify built JavaScript/declarations and clean tarball consumers. For CLIs, verify invocation, structured diagnostics, exit status, and cancellation.

Add React, Effect, persistence, hosting, or other application dependencies only when the capability requires them. Other languages and runtimes follow the same feedback and agent-usability principles through their native tools.

## Current integration sources

- [TanStack Start](https://tanstack.com/start/latest/docs/framework/react/overview) and the relevant package documentation.
- [UI SDK](https://ui-sdk.dev/llms.txt); prefer its installed framework docs and types.
- [Cue](https://cue.vlkstudio.com/docs) for every app-authored dialog and modal; read its installed version-matched docs and integration skill.
- [Effect](https://effect.website/docs), [Drizzle](https://orm.drizzle.team/docs/overview), [Better Auth's Effect integration](https://www.better-auth.com/docs/integrations/effect), and [Permix's Effect integration](https://permix.letstri.dev/docs/integrations/effect).
- [Railway infrastructure as code](https://docs.railway.com/infrastructure-as-code).

Verify the integration at the real boundary. A documented Effect HTTP handler does not establish that an authentication database adapter accepts an Effect-returning Drizzle client. Preserve resource ownership and transactional semantics when adapting supported APIs.
