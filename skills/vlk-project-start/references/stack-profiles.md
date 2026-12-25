# Preferred stack profiles

Defaults for new projects, chosen by the maintainer. Keep an existing project's accepted stack. Depart from a default when a concrete requirement justifies it, and record why. Choose versions from current publisher guidance.

## TypeScript foundation

TypeScript, Node.js and pnpm, with strict type checking. Use `@vlkoss/oxc` for lint and formatting with its matching Oxc versions. Leaving it out needs a specific reason and is not encouraged. Read the package guide before configuring it.

Use [Fallow](https://fallow.tools/docs/installation/) to find dead and duplicated code. Configure the real entry points and outside consumers first, then fail CI only on newly introduced findings.

## Web applications

| Concern                | Default                                                                                                |
| ---------------------- | ------------------------------------------------------------------------------------------------------ |
| Framework              | React and TanStack Start                                                                               |
| Server state and forms | TanStack Query, and TanStack Form for every form                                                       |
| More capabilities      | DB, Table, Virtual and other TanStack packages when a feature benefits                                 |
| Component behavior     | UI SDK, including its WebMCP support                                                                   |
| Dialogs and modals     | Cue opens every app-authored dialog and modal. UI SDK renders the card. Install the Cue skill with it. |
| Popovers               | UI SDK directly                                                                                        |
| Styling                | Tailwind CSS and semantic tokens, with shadcn/ui as the visual reference                               |
| Backend logic          | Effect                                                                                                 |
| Database and ORM       | PostgreSQL and Drizzle, with the Effect integration                                                    |
| Authentication         | Better Auth, with the Effect integration                                                               |
| Authorization          | Permix, with the Effect integration                                                                    |
| Hosting                | Railway wherever it supports the need, configured through its TypeScript infrastructure as code        |
| Background work        | Effect in the process. A durable queue or workflow engine when work must survive a restart.            |

Build public pages for search and AI answers, with Schema.org JSON-LD. When the product includes AI, make it a distinctive part of the experience.

## Backend services

Use the same TypeScript, Effect, database, authentication and Railway defaults where the service needs them. Give agents a structured way in, such as a typed API, CLI or MCP server, on the same domain rules.

## Libraries and CLIs

Use the TypeScript foundation. Define public exports and supported consumers. Test the packed package from a clean project. For a CLI, check errors, exit status and cancellation. Add React, Effect or a database only when the capability needs it.

## Sources

[TanStack Start](https://tanstack.com/start/latest/docs/framework/react/overview), [UI SDK](https://ui-sdk.dev/llms.txt), [Cue](https://cue.vlkstudio.com/docs), [Effect](https://effect.website/docs), [Drizzle](https://orm.drizzle.team/docs/overview), [Better Auth with Effect](https://www.better-auth.com/docs/integrations/effect), [Permix with Effect](https://permix.letstri.dev/docs/integrations/effect) and [Railway infrastructure as code](https://docs.railway.com/infrastructure-as-code). Prefer the documentation and types installed with the version in use, and check integrations at the real boundary.
