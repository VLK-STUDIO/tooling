# Quality conventions

Adopt VLK lint and formatting presets as the default mechanical baseline for TypeScript. Omitting, replacing, or relaxing them is exceptional and needs a specific project or interoperability justification. Preserve accepted project decisions and record the reason for a departure; routine alternatives to these defaults should not be encouraged. Fix root causes before considering the smallest necessary exception.

The VLK Oxc preset enforces correctness errors, no explicit any, max one function parameter, braces, a 700-physical-line ceiling, imports first, and the four VLK rules: no-else, no-comments, justified-suppressions and single-parameter-signatures. Blank/comment lines count; the usual final newline adds no line. The signature rule complements native checks and ignores an explicit TypeScript this parameter.

Prefer public declarations near the top while preserving initializer dependencies. Name modules by responsibility and keep related behavior together. Do not evade parameter limits with positional tuples. Reserve useEffect primarily for external synchronization. These choices remain guidance, not additional lint rules. Tests, callbacks and adapters have no blanket exemption. Required third-party signatures can receive a specific local exception.

Use an exact named rule and a nonempty explanation after --. For no-else and no-comments, use only disable-next-line or disable-line; file-wide allowances are rejected. A complete interoperability fixture may justify a named file-wide metric exception. Unused suppressions remain errors. For example:

```ts
// oxlint-disable-next-line max-params -- Array.sort requires separate left and right inputs.
const compare = (left: number, right: number) => left - right;
```

Ordinary JS/TS/JSX/JSDoc comments fail by default. Retain essential invisible external guarantees or security reasoning with a specifically explained local exception, or express the invariant in names/types/code. Strings and URLs are values. Recognized lint machine directives, shebangs and exact `@__PURE__`/`#__PURE__` block markers before call/new expressions have narrow allowances. Type-check bypass comments are not automatically allowed. --fix never deletes comments.

Keep lint and format on the same locally pinned Oxc tools and discovered configuration in CLI and editor. Safe lint fixes precede formatting; formatting still runs after unresolved lint errors, while the combined command retains failure. Avoid competing ESLint/Prettier runners and save hooks. Formatter ignores belong to the adopting project, with paths relative to its local wrapper config.

Run types, lint, formatting, declared package boundaries and relevant behavioral checks. Prefer real CLI/configuration and distributed-consumer checks for tool changes. Report unrun checks and limits precisely; do not turn dated successful results into claims about the current change. Add focused evidence when a rule needs adjustment instead of disabling it for green output.

When a project pins Fallow, run `fallow audit --format json --quiet` for changed TypeScript or JavaScript as part of the affected checks, then inspect its verdict and introduced findings. Before applying full-report dead-code findings, verify that Fallow discovered the project's actual workspaces, runtime entry points and published packages. Any coding agent that can run project commands can use the CLI; publisher hooks, MCP and skills are optional integrations.
