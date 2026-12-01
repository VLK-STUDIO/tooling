# VLK Studio tooling

Reusable VLK engineering guidance and Oxc tooling. This pnpm/Turborepo workspace starts with one npm package and one independently installable skill. It has no application stack or publishing automation.

| Location               | Purpose                                                                          |
| ---------------------- | -------------------------------------------------------------------------------- |
| packages/oxc           | @vlkoss/oxc: built plugin, lint preset, formatter preset and opt-in React preset |
| skills/vlk-engineering | Portable engineering skill with focused quality, backend and frontend references |
| scripts                | Skill distribution verification                                                  |
| docs                   | Editor setup, provenance, validation and manual release instructions             |

## Use the Oxc package

The following registry command is for after the first npm release. Version 0.1.0 is locally prepared and **not published**:

```sh
pnpm add -D --save-exact @vlkoss/oxc@0.1.0 oxlint@1.95.0 oxfmt@0.80.0
```

Create local discoverable wrappers. Oxlint supports imported config objects in TypeScript; Oxfmt uses object composition, not JSON inheritance.

```ts
// oxlint.config.ts
import { defineConfig } from "oxlint";
import vlk from "@vlkoss/oxc/lint-config";

export default defineConfig({
  extends: [vlk],
  ignorePatterns: ["**/dist/**"],
});
```

```ts
// oxfmt.config.ts
import { defineConfig } from "oxfmt";
import vlk from "@vlkoss/oxc/formatter-config";

export default defineConfig({
  ...vlk,
  ignorePatterns: ["**/dist/**", "pnpm-lock.yaml"],
});
```

Use oxlint and oxfmt from the project's local dependencies. The wrappers resolve the package without pointing at this monorepo's source. Set normal local rules/overrides in the Oxlint wrapper and formatter options after the spread. Ignored paths are relative to the wrapper directory. Generated routes, migrations, documentation and other exclusions are project choices; the distributed presets contain no ignores.

For React projects, import @vlkoss/oxc/react-config and use extends: [vlk, react]. It activates native React correctness checks and needs no React runtime dependency. Additional native React/hook rules can be configured locally. The base preset includes TypeScript/import/unicorn support and makes no React, Vue, browser or server assumptions.

The plugin is available at @vlkoss/oxc/plugin, with meta.name vlk. The preset explicitly registers that entry point under vlk. [The package guide](packages/oxc/README.md) covers rule names, aliases, exceptions and the enforcement map. Export ordering and useEffect preferences remain agent guidance.

## Use the skill

Local discovery and installation work now:

```sh
npx skills@1.9.1 add ./ --list
npx skills@1.9.1 add ./ --skill vlk-engineering --agent codex
```

Install the skill collection from GitHub:

```sh
npx skills add VLK-STUDIO/tooling
npx skills add VLK-STUDIO/tooling --skill vlk-engineering
```

Authenticated private GitHub installation and public skills.sh discovery are separate. This setup verifies local CLI discovery and installation with resources; it does not claim public indexing. There is no separate npm-like skills publishing command. skills/ is the canonical collection; .agents/skills is a consumer installation location and is ignored here.

## Develop

The validated cohort is Node 26.13.0, pnpm 12.23.0, Turbo 2.11.13, TypeScript 7.0.2, Vitest 5.1.2 with Vite 8.4.0, Oxlint/@oxlint/plugins 1.95.0 and Oxfmt 0.80.0. This repository and package declare Node >=26.13.0 <27; other runtimes are not claimed. These are tooling compatibility pins, not mandatory versions for every VLK application. Plugin APIs are alpha: upgrade Oxlint and @oxlint/plugins together and rerun distribution/editor tests. Effect 4.1.7 is confined to the test harness.

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm fix
pnpm check
```

Build first on a fresh checkout: root configs consume the same built package exports as external projects. pnpm check orchestrates that prerequisite automatically. pnpm fix performs safe lint fixes before formatting, still formats after unresolved lint errors, and retains a failing combined exit status. pnpm lint:agent and pnpm lint:json provide structured diagnostics. [Editor setup](docs/editor-setup.md) uses the same pinned binaries and configs.

pnpm check runs types, rule/CLI/LSP tests, lint, formatter checks, native Turbo boundaries, public-content checks, actual tarball consumers under npm and pnpm, and real skills CLI discovery/installation. These last tests need registry access; temporary consumers are created outside the repository and cleaned up. Root mutation/distribution checks are uncached. CI runs these same checks, with read-only permissions and no publishing step.

Public-content checks scan the current repository and packed package for workstation paths, credential files, unreviewed repository links and undeclared package references. Review earlier commits before making the repository public.

Add future npm tooling as a real packages/<responsibility> workspace with explicit dependencies, exports, files and relevant tasks. Add a new skill only for a distinct capability. Local boundary tags and denial lists should reflect concrete new package authority/runtime relationships; this initial repository invents none.

See [provenance](docs/provenance.md), [verification evidence](docs/validation.md) and [release prerequisites](docs/releases.md). Original-code licensing and npm organization ownership remain publication decisions.
