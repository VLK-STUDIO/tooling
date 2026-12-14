# Quality choices beyond mechanical checks

Use the project's pinned lint, format, type and dependency checks as the authority for mechanical policy. The installed VLK package guide documents configuration and exceptions; keep rule lists and command recipes there.

Guidance remains necessary for responsibility names, module cohesion, interface depth, public declaration placement where initialization permits it, and compatibility with indirect consumers. A short file or low complexity score cannot establish those properties. Reserve useEffect for external synchronization; derived rendering, events or an existing state abstraction can express other behavior more directly.

## Test the boundary with a likely change

Ask which callers would need editing if a rule changed. If a calendar, an agent tool and a reminder worker each decide whether a booking can move, put that decision behind the booking operation. Keep rendering, protocol conversion and scheduling at their respective edges. A new provider should change an adapter unless it introduces a genuinely different product rule.

Make one owner responsible for valid transitions. Derive availability from authoritative state. For example, a pending request can carry an operation ID and a confirmed booking a receipt. Separate flags for pending, confirmed and failed let callers construct contradictory results.

Expose the smallest contract consumers need. Try deleting a proposed layer. If every caller still needs the same implementation knowledge, remove it or move the decision inside. Name inputs for domain meaning. Splitting a file or wrapping arguments solely to pass lint can leave the original complexity intact.

For durable boundaries, test a real consumer importing the public entry and rejecting a private path for the intended reason. Check package exports, dependency rules and resolver aliases before adding a custom rule.

Keep accepted project choices and justify interoperability exceptions at their narrowest scope. Add a regression for an enforceable invariant instead of a reminder. Preserve essential external guarantees when safe fixes run.

Check what the project's analyzer actually covers for changed modules: unused files/exports/dependencies and duplication require their corresponding analyses. A cycles-only check leaves those properties unverified. Use the available Fallow or equivalent analyzer; trace actual entry points and public consumers before deleting reported code. If analysis is unavailable, inspect changed call sites and disclose the coverage gap. Tool installation and policy changes follow project authority.
