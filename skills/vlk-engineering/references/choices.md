# Studio choices

Defaults for VLK projects. Only the maintainer changes them. A project's own accepted choice takes precedence.

## Product

- Agents are a kind of user. Consider how they discover and use the product from the start, including WebMCP in the browser.
- Look for better ways to do the task, including natural language and voice, before copying how existing products work. Learn from them, then question what they take for granted.
- When a product includes AI, make it a distinctive part of the experience. A chat box is one option, not the default. Let people see, correct and cancel what it does.
- Build public pages for search and AI answers: useful text in the served page, accurate metadata, and [Schema.org](https://schema.org) JSON-LD generated from the same content people see.
- Aim for elite interface quality. Use realistic content, preserve input after a failure and keep the likely next action obvious. Choose [Emil Kowalski's skills](https://skills.sh/emilkowalski/skills) for the specific gap, and respect the ones that must be invoked explicitly.

## Web

- React and TanStack: Start, Query for server state, and Form for every form. Check whether DB, Table, Virtual or another TanStack package fits when a feature is designed, not only at setup.
- Bind collections to the signed-in actor. Never treat cached data as proof of permission.
- UI SDK for behavior, Tailwind and semantic tokens for styling, shadcn/ui as the visual reference.
- Define and open every app-authored dialog and modal through Cue, and render its card with UI SDK. Cue owns opening, results, stacking and the backdrop. UI SDK owns semantics, focus, page isolation and scroll locking. Let one of them handle Escape. Read the [Cue skill](https://skills.sh/vlk-studio/cue/cue).
- Use UI SDK directly for popovers.
- Use useEffect only to synchronize with something outside React. Derive values during rendering, respond in event handlers, or use existing state tools.

## Backend

- Effect for services, schemas, typed failures and resources. PostgreSQL, Drizzle, Better Auth and Permix, with their Effect integrations. Railway for hosting, through its TypeScript infrastructure as code.
- Effect for background work in the process. Choose a durable queue or workflow engine when work must survive a restart.
- Read the installed version's types. An authentication adapter that expects Promises may reject a database client that returns Effects, so exercise that boundary.
- Build permission state for each request. Never share it between actors.

## Code

- Group files by domain and keep what changes together close. Give modules a similar structure, such as components, hooks, queries and utils, and create a folder only when it has something to hold.
- Put exports first after the imports and implementation details below, unless initialization order prevents it.
- Add no wrapper or layer that leaves callers knowing as much as before. Remove it and see what gets harder. If nothing does, leave it out.
- The lint package enforces the mechanical rules. Fix the cause before suppressing one, and give the reason when you do.
- Find dead and duplicated code with Fallow. Check real entry points and outside consumers before deleting what it reports.
- Keep project knowledge in short documents that AGENTS.md points to.
