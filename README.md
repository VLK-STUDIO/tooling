# VLK Studio tooling

Reusable lint rules, formatting presets and engineering taste for your projects. Install [@vlkoss/oxc from npm](https://www.npmjs.com/package/@vlkoss/oxc) for automated checks, the [agent skills](#agent-skills) for development guidance, or both.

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

## Agent skills

| Skill                                                  | Responsibility                                                                                                                         |
| ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| [vlk-project-start](skills/vlk-project-start/SKILL.md) | Set up projects, adopt VLK, audit drift and update existing installations.                                                             |
| [vlk-verification](skills/vlk-verification/SKILL.md)   | Checks, workflow evidence and agent-harness reviews for correctness, performance, design, architecture and delivery quality.           |
| [vlk-feedback](skills/vlk-feedback/SKILL.md)           | Actionable VLK tooling defect reports and improvement proposals from development incidents or requested session retrospectives.        |
| [vlk-engineering](skills/vlk-engineering/SKILL.md)     | Cohesive modules, public contracts, truthful outcomes, parity between people and agents, and excellent product delivery.               |
| [vlk-council](skills/vlk-council/SKILL.md)             | Same-model independent alternatives or parallel specialist evaluations, followed by critique, accountable synthesis, and verification. |

Browse the [VLK collection on skills.sh](https://skills.sh/vlk-studio/tooling), then use its published CLI source identifier to install the relevant skills, for example:

```sh
npx skills add VLK-STUDIO/tooling --skill vlk-project-start vlk-verification vlk-feedback vlk-engineering vlk-council
```

Select the team's supported agents and the recommended Symlink method in the CLI. Codex reads the shared .agents/skills location; Claude Code receives .claude/skills links to the same files. For unattended installation, use --yes with the project's recorded agent set: inside an agent, --yes alone can select only the running agent. To inspect the available skills first:

```sh
npx skills add VLK-STUDIO/tooling --list
```

For an existing repository, ask vlk-project-start to “Audit our VLK adoption without changing files. Trace one package from local checks through CI and identify anything our agents cannot discover.” The [adoption guide](skills/vlk-project-start/references/adoption.md) also covers applying updates while preserving local policy.

Each skill includes its supporting references and adapts to the adopting project's vocabulary and decisions. The startup profiles prefer TypeScript/Node/pnpm, React/TanStack, UI SDK/Tailwind, Effect, PostgreSQL/Drizzle, Better Auth/Permix, and Railway with native IaC where relevant. In the React web profile, Cue handles every app-authored dialog and modal, and UI SDK handles popovers directly. Existing stack choices remain project-owned; application dependencies are optional and are not installed by the npm package. VLK lint and formatting are the TypeScript default, with exceptional departures requiring specific justification.

The collection requires parity for each product capability: a person and an agent can complete the same outcome, the agent through a structured operation such as MCP, WebMCP, a typed API, or a CLI. It covers public SEO/AEO/GEO and Schema.org JSON-LD, and encourages distinctive AI-native interaction design when products include AI. Passing checks is a baseline; agents review and refine actual output toward excellence for the agreed scope.

The [supporting-skill catalog](skills/vlk-project-start/references/skill-catalog.md) recommends Cue's first-party integration skill for dialog work, alongside publisher-maintained UI SDK, Emil Kowalski, and Matt Pocock skills through skills.sh. The catalog supports targeted discovery and installation during development. Emil's entries include exploration, gestures, motion creation/review, performance diagnosis and scoped preference retention, with explicit names and a reproducible installation example using the registry's publisher identifier.

Engineering's [product craft](skills/vlk-engineering/references/product-craft.md) selects relevant specialists and preserves accepted component behavior. Verification's [product review](skills/vlk-verification/references/product-review.md) verifies intended rendered states, complete affected flows and review-artifact closure. These references work within their individual skill distributions; third-party collections are installed from their publishers.

Project verification previously lived in vlk-feedback and now lives in vlk-verification. Existing consumers should install vlk-verification and update project guidance that invokes vlk-feedback for checks or product review. Reinstall vlk-feedback to receive its tooling-reporting workflow.

Agents can use vlk-feedback when VLK causes a development problem or could prevent an observed failure. For a retrospective, ask: "Use vlk-feedback to review my latest development sessions and identify fixes or improvements for VLK tooling." It reports the history it could access, searches existing issues and prepares sanitized reports. Issue submission follows the user's request or existing contribution authorization; review-only requests produce drafts.

The five skills select focused methods from the observed problem:

| Request                                                                             | Skill and method                                                                                      |
| ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| "Review the whole repository and explain what remains unchecked."                   | vlk-engineering: [comprehensive review](skills/vlk-engineering/references/comprehensive-review.md).   |
| "Clarify which problem this request describes before implementing it."              | vlk-engineering: [problem framing](skills/vlk-engineering/references/problem-framing.md).             |
| "These fixes keep failing; test the assumption they share."                         | vlk-engineering: [development process](skills/vlk-engineering/references/development-process.md).     |
| "What could this contract change break outside its callers?"                        | vlk-engineering: [change impact](skills/vlk-engineering/references/change-impact.md).                 |
| "Check whether this measured speedup represents correct completed work."            | vlk-verification: [measurement validity](skills/vlk-verification/references/measurement-validity.md). |
| "Make our verification recipe runnable and check whether it still matches the app." | vlk-verification: [project verification](skills/vlk-verification/references/project-verification.md). |
| "Can a person and an agent each complete this capability?"                          | vlk-engineering: [agent interfaces](skills/vlk-engineering/references/agent-interfaces.md).           |

Each method defines its useful terms where they affect a decision. Detailed references load when their triggers apply; project-specific commands and fixtures remain in the adopting project's records.

The authored rules, configurations and skills are licensed under [MIT](LICENSE). See [ownership and dependency notices](docs/provenance.md) for third-party terms.

To work on this repository, read [CONTRIBUTING.md](CONTRIBUTING.md).
