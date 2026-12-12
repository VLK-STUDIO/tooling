# Quality choices beyond mechanical checks

Use the project's pinned lint, format, type and dependency checks as the authority for mechanical policy. The installed VLK package guide documents configuration and exceptions; keep rule lists and command recipes there.

Guidance remains necessary for responsibility names, module cohesion, interface depth, public declaration placement where initialization permits it, and compatibility with indirect consumers. A short file or low complexity score cannot establish those properties. Reserve useEffect for external synchronization; derived rendering, events or an existing state abstraction can express other behavior more directly.

Use named inputs rather than wrapping positional arguments solely to satisfy a parameter limit.

Keep accepted project choices and justify interoperability exceptions at their narrowest scope. Add a regression for an enforceable invariant instead of a reminder. Preserve essential external guarantees when safe fixes run.

Check what the project's analyzer actually covers for changed modules: unused files/exports/dependencies and duplication require their corresponding analyses. A cycles-only check leaves those properties unverified. Use the available Fallow or equivalent analyzer; trace actual entry points and public consumers before deleting reported code. If analysis is unavailable, inspect changed call sites and disclose the coverage gap. Tool installation and policy changes follow project authority.
