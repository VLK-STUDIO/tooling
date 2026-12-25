# @vlkoss/oxc

VLK Studio's Oxlint plugin and composable lint/formatter presets, available on [npm](https://www.npmjs.com/package/@vlkoss/oxc). The authored code and presets are licensed under [MIT](LICENSE).

See the [changelog](CHANGELOG.md) for versioned changes.

```sh
pnpm add -D --save-exact @vlkoss/oxc@0.2.0 oxlint@1.95.0 oxfmt@0.80.0
```

With npm:

```sh
npm install --save-dev --save-exact @vlkoss/oxc@0.2.0 oxlint@1.95.0 oxfmt@0.80.0
```

For companion agent guidance, install [vlk-engineering from skills.sh](https://skills.sh/vlk-studio/tooling/vlk-engineering):

```sh
npx skills add VLK-STUDIO/tooling --skill vlk-engineering
```

The skill is optional and distributes separately from the npm package.

## Configuration

Create oxlint.config.ts in the consumer:

```ts
import { defineConfig } from "oxlint";
import vlk from "@vlkoss/oxc/lint-config";

export default defineConfig({
  extends: [vlk],
  ignorePatterns: ["**/dist/**"],
});
```

Create oxfmt.config.ts in the same directory:

```ts
import { defineConfig } from "oxfmt";
import vlk from "@vlkoss/oxc/formatter-config";

export default defineConfig({
  ...vlk,
  ignorePatterns: ["**/dist/**", "pnpm-lock.yaml"],
});
```

Oxlint TypeScript extends accepts imported config objects. Oxfmt 0.80.0 has no JSON extends property; spread the exported object into the local wrapper. Both CLIs discover these filenames, and -c/--config can select a wrapper explicitly. Ignore patterns resolve relative to the wrapper directory. The presets themselves have no ignores.

Local Oxlint rules/overrides and formatter properties follow the shared choices normally. For React, import react from @vlkoss/oxc/react-config and use extends: [vlk, react]. The native react plugin includes hooks; no React package is installed by this preset. For mixed framework workspaces, choose plugins through suitable local overrides. Base plugins are typescript, import and unicorn.

## Rules

| Rule                              | Behavior                                                                                                                                     |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| vlk/no-else                       | Reject every else and else-if keyword; permit a specifically justified local exception                                                       |
| vlk/no-comments                   | Reject comments except a stated reason (Why: ...), a described @ts-expect-error, lint directives, shebangs and attached exact purity markers |
| vlk/justified-suppressions        | Require exact named rules and a nonempty -- reason; no-else/no-comments require disable-line or disable-next-line                            |
| vlk/single-parameter-functions    | Limit functions your project designs to one parameter, ignoring this; reject rest tuples that hide several                                   |
| vlk/single-parameter-signatures   | Check TS method/call/construct signatures, ignoring an explicit this parameter                                                               |
| unicorn/no-abusive-eslint-disable | Reject unnamed disables even when they suppress custom-rule diagnostics                                                                      |

The preset also sets correctness to error, typescript/no-explicit-any, curly all, max-lines max 700 counting physical blank/comment lines, import/first and unused-disable detection as error. The usual final newline is not an extra physical line. Export placement, cohesive module design and object versus tuple inputs remain review guidance.

### Parameters

The limit covers functions whose shape is yours. A function keeps the parameters its receiver fixes when you pass it as an argument or JSX value, assign it to a member, override a base method, or give it a named type through an annotation, satisfies or a return type. React's useCallback, useEffectEvent and cache, and Effect.fn, return the function you wrote, so the limit still applies to it. The callbacks that follow it in Effect.fn keep the parameters Effect passes.

```ts
const ordered = items.sort((left, right) => left.position - right.position);

const compare: Comparator = (left, right) => left.position - right.position;

function rename({ id, name }: { id: string; name: string }) {}
```

A named type you own can still hide several parameters, and the rule cannot tell who owns it. Review those.

### Comments

Start a comment with Why: when it records a reason or outside constraint the code cannot show. Directly following // lines continue it. Describe every @ts-expect-error.

```ts
// Why: a provider timeout can follow a committed change,
// so a retry must read the state back first.
```

The rule checks the form. Review whether the comment states a reason or only narrates the code.

### Exceptions

```ts
// oxlint-disable-next-line vlk/no-else -- Both branches assign the outcome before returning.
```

Use exact canonical vlk rule names with the preset. A plugin-only config may load @vlkoss/oxc/plugin directly (inferred vlk) or with { name: "vlk", specifier: "@vlkoss/oxc/plugin" }. Explicit alternative aliases work when all rule names and suppressions use that alias; the justification rule derives its namespace from Oxlint's context. Enable the justification and native no-abusive-eslint-disable rules when manually assembling a plugin-only policy. Do not combine an alternative registration with the preset's canonical registration.

Rule enforcement is a coding feedback policy, not a protection against someone who changes config or disables the policy rule itself. The reason's truth and quality require review. No test exemptions or unsafe comment-removal fixes are included.

## Tool and editor compatibility

Tested with Node 26.13.0, npm 12.2.2 and pnpm 12.23.0, Oxlint/@oxlint/plugins 1.95.0, Oxfmt 0.80.0 and TypeScript 7.0.2. Supported declared Node range: >=26.13.0 <27. Other cohorts are unverified. Oxlint and Oxfmt are exact peers; @oxlint/plugins is an exact runtime dependency. Effect and Vitest are test dependencies; the test harness is excluded from the tarball and neither is installed at runtime.

Run local oxlint --deny-warnings ., oxlint --deny-warnings --fix . and oxfmt --check . or oxfmt .. Safe lint fixes precede formatting. Your combined script should still format after unresolved lint failures and return failure if either command fails. In Turborepo, an uncached format task depending on lint:fix with --continue=always provides that order.

Use the official Oxc VS Code extension and pinned local node_modules/oxlint/bin/oxlint and node_modules/oxfmt/bin/oxfmt paths. Enable oxlint/oxfmt and config discovery, set safe_fix, use explicit source.fixAll.oxc followed by source.format.oxc save actions, and disable independent formatOnSave/organize-import actions. Use system Node with the declared runtime; keep machine-specific Node paths in personal settings. CLI --format agent and --format json provide structured feedback.

The published files contain built ESM JavaScript and declarations, with explicit plugin, lint-config, formatter-config and react-config exports. Consumer wrappers and both language servers are tested in clean npm/pnpm installations. Protocol tests do not claim a manual VS Code save test.
