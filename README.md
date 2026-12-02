# VLK Studio tooling

Reusable lint rules, formatting presets and engineering taste for your projects. Install [@vlkoss/oxc from npm](https://www.npmjs.com/package/@vlkoss/oxc) for automated checks, [vlk-engineering from skills.sh](https://skills.sh/vlk-studio/tooling/vlk-engineering) for agent guidance, or both.

## Oxc rules and configuration

[@vlkoss/oxc](packages/oxc/README.md) combines four custom Oxlint rules with native correctness checks and composable formatting presets:

| Rule                            | Preference                                                                           |
| ------------------------------- | ------------------------------------------------------------------------------------ |
| vlk/no-else                     | Early exits; every else or else-if needs a justified local exception                 |
| vlk/no-comments                 | Express intent in code; retain essential comments through justified local exceptions |
| vlk/justified-suppressions      | Exact rule names and a nonempty reason; comment/else exceptions stay local           |
| vlk/single-parameter-signatures | Zero or one parameter in TypeScript method, call and construct signatures            |

The lint preset also requires braces, limits functions to one parameter and files to 700 physical lines, rejects explicit any, keeps imports first and reports unused suppressions. The formatter baseline uses two spaces and LF. Your project owns generated-file ignores and local overrides.

Install the published package with its compatible Oxc tools:

```sh
pnpm add -D --save-exact @vlkoss/oxc@0.1.0 oxlint@1.95.0 oxfmt@0.80.0
```

With npm:

```sh
npm install --save-dev --save-exact @vlkoss/oxc@0.1.0 oxlint@1.95.0 oxfmt@0.80.0
```

Create oxlint.config.ts in your project:

```ts
import { defineConfig } from "oxlint";
import vlk from "@vlkoss/oxc/lint-config";

export default defineConfig({
  extends: [vlk],
  ignorePatterns: ["**/dist/**"],
});
```

Create oxfmt.config.ts alongside it:

```ts
import { defineConfig } from "oxfmt";
import vlk from "@vlkoss/oxc/formatter-config";

export default defineConfig({
  ...vlk,
  ignorePatterns: ["**/dist/**", "pnpm-lock.yaml"],
});
```

Oxlint accepts imported config objects through extends. Oxfmt uses object composition. Paths in ignore patterns are relative to your local wrapper; the presets contain no ignores. Set local lint rules/overrides in the wrapper and formatter options after the spread.

For React, import @vlkoss/oxc/react-config and use extends: [vlk, react]. It adds native React correctness checks without installing React. The base works without framework-specific settings. The plugin itself is exported at @vlkoss/oxc/plugin under the vlk rule namespace.

Run the tools in your project:

```sh
pnpm exec oxlint --deny-warnings .
pnpm exec oxfmt --check .
```

For fixes, run safe Oxlint fixes before formatting. A combined command should still format after unresolved lint errors and retain a failing exit status. See the [package guide](packages/oxc/README.md) for exceptions, aliases, structured diagnostics and editor configuration.

The package supports Node >=26.13.0 <27 with Oxlint/@oxlint/plugins 1.95.0 and Oxfmt 0.80.0. Keep the Oxc cohort together when upgrading; plugin APIs are alpha.

## Engineering skill

[vlk-engineering](skills/vlk-engineering/SKILL.md) guides agents through cohesive modules, public boundaries, schema-first contracts, typed outcomes and honest validation. It also covers stale asynchronous results, retries, partial success and cleanup. Effect/backend and React/TanStack preferences apply only when your project chooses those stacks.

```sh
npx skills add VLK-STUDIO/tooling --skill vlk-engineering
```

Add --agent codex, or another supported agent, to choose an installation target. To inspect the available skills first:

```sh
npx skills add VLK-STUDIO/tooling --list
```

The skill installs from this public repository and includes its supporting references. It adapts to your project's vocabulary and decisions and does not require the Oxc package or a particular application framework.

The authored rules, configurations and skills are licensed under [MIT](LICENSE). See [ownership and dependency notices](docs/provenance.md) for third-party terms.

To work on this repository, read [CONTRIBUTING.md](CONTRIBUTING.md).
