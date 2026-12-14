# Preferred stack profiles

Use these defaults for new projects. Keep an adopting project's accepted stack. Choose versions against current publisher guidance and installed APIs; a package's compatible runtime and dependency cohort constrain the choice. A preference earns a departure when concrete requirements justify it.

For product workflows, prefer a supported structured interface such as MCP, WebMCP, a typed API or a CLI. Share domain rules and enforce current authorization across interfaces. One surface can serve both audiences when each can discover the operation, invoke it, and confirm the outcome. Keep build, check, and navigation paths discoverable for coding agents.

## TypeScript foundation

Prefer TypeScript, Node.js, and pnpm. Use strict type checking and explicit public interfaces. Adopt `@vlkoss/oxc` lint and formatting presets with their supported Oxc cohort; read the published package guide before configuring them. The package's declared Node support takes precedence over an arbitrary runtime pin.

Use Fallow for the repository graph alongside TypeScript and Oxc checks. Pin it at the root and configure actual entry points and externally consumed packages before acting on findings. Gate introduced issues through a project check command in CLI/CI; use full reports for existing debt. Keep policy and baselines local. Read [installation](https://fallow.tools/docs/installation/), [monorepo adoption](https://fallow.tools/docs/guides/monorepo/) and [agent integration](https://fallow.tools/docs/start/first-agent/) guidance; publisher hooks/MCP/skills are optional.

Keep mechanical rules in those configurations. Record accepted interoperability departures and preserve essential external guarantees through the package's justified exceptions.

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

For public pages, plan SEO and AEO/GEO, including truthful Schema.org JSON-LD that matches visible content. For AI capabilities, explore interaction models that make AI a distinctive, useful part of the product. Select the relevant design, discovery, and AI implementation guidance.

## Backend services

Use the TypeScript foundation and Effect. Prefer PostgreSQL, Drizzle, Better Auth, and Permix when persistence, identity, and authorization are required; use their verified Effect integrations. Prefer Railway hosting and native IaC for supported services and resources.

Use HTTP, a CLI, MCP tools and resources, or another discoverable entry point as the service's structured operation. Give every interface the same authoritative domain path and typed outcomes.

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
