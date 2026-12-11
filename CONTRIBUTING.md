# Contributing to VLK Studio tooling

This guide covers changes to the repository. The [README](README.md) explains how to consume the packages and skills. Read [AGENTS.md](AGENTS.md), the [engineering guidance](skills/vlk-engineering/SKILL.md) and the [ownership notices](docs/provenance.md) before making changes.

## Set up the workspace

```sh
git clone https://github.com/VLK-STUDIO/tooling.git
cd tooling
pnpm install --frozen-lockfile
pnpm build
```

Use Node 26.13.0 and pnpm 12.23.0, as declared in package.json. Build once on a fresh checkout because the root Oxc wrappers import the built workspace package through the same exports as external consumers.

The contributor toolchain is pinned:

| Tool                            | Version         |
| ------------------------------- | --------------- |
| Changesets CLI                  | 3.1.0           |
| npm release CLI                 | 12.2.2          |
| Turborepo                       | 2.11.13         |
| TypeScript                      | 7.0.2           |
| Vitest / Vite                   | 5.1.2 / 8.4.0   |
| Oxlint / @oxlint/plugins        | 1.95.0 / 1.95.0 |
| Oxfmt                           | 0.80.0          |
| Fallow                          | 3.56.0          |
| skills CLI                      | 1.9.1           |
| Effect, for the LSP test helper | 4.1.7           |
| @types/node                     | 26.6.11         |

These pins support repository development and verification. Application frameworks are not workspace prerequisites. Keep save-exact behavior and the lockfile; do not import a broader application dependency catalog.

## Make and verify a change

```sh
pnpm fix
pnpm check
```

pnpm fix runs safe lint fixes before formatting. Formatting still runs after unresolved lint errors, and the combined command retains failure. Fix the root cause of diagnostics; keep exceptions exact, local where required and specifically explained.

pnpm check orchestrates strict types, rule/CLI/LSP tests, lint, formatting, native package boundaries, public-content checks, tarball consumers and skills discovery/installation. It builds required exports first. The distribution checks install temporary consumers outside the repository and require registry access. The Check workflow runs these checks plus Fallow's changed-code audit against `origin/main`, with full Git history available. A separate manually triggered release workflow stages a checked tarball for npm approval.

For focused feedback, use pnpm typecheck, pnpm test, pnpm test:distribution, pnpm test:skills or pnpm check:public-content. pnpm analyze runs Fallow's full workspace report; `pnpm exec fallow audit --base origin/main --format json --quiet` checks introduced findings against the target branch. Keep the full report separate from `pnpm check` while existing findings are being triaged. pnpm lint:agent and pnpm lint:json emit structured diagnostics. [Editor setup](docs/editor-setup.md) uses the same pinned binaries and configuration as the CLI.

Root TypeScript scripts are compiled separately: Node's native type stripping executes them without checking their types. Report the checks you actually ran and their limits; actual LSP protocol tests do not establish a manual VS Code extension-host/save result. [Validation notes](docs/validation.md) describe existing coverage.

## Repository layout

| Location      | Responsibility                                                                                                              |
| ------------- | --------------------------------------------------------------------------------------------------------------------------- |
| packages/oxc  | Publishable plugin, lint/formatter presets, declarations and package-owned tests                                            |
| skills/<name> | Canonical project-start, verification, tooling feedback, engineering, and council skill entrypoints with focused references |
| scripts       | Repository public-content and skill-distribution checks                                                                     |
| docs          | Editor setup, ownership, validation and manual release guidance                                                             |

Keep npm tooling in packages/<responsibility> with explicit exports, dependency ownership, built JavaScript/declarations, a files allowlist and relevant tasks. Add packages only for concrete reusable capabilities. Agree on actual runtime/authority boundaries before adding Turbo tags or denial lists.

Keep skills in skills/<name>/SKILL.md, outside npm packages. Each skill needs concise name/description frontmatter and self-contained relative references. Add a separate skill only for a distinct capability. .agents/skills is a consumer installation location and is ignored here.

Write skills like a clear teammate explaining the next useful action:

- Lead with when to use the skill, what to do and how to know it is done. Give each paragraph one job.
- Use direct verbs and familiar words. Keep a technical term when it makes a decision more precise, and explain it where needed.
- Keep the main path easy to follow. Link conditional detail with a trigger that says when to read it. Use an example when it removes ambiguity.
- Remove repetition while preserving useful constraints, authorization limits and guidance that checks do not enforce for consumers. Fewer words alone do not make a skill easier to follow.

Review edits against realistic tasks: can the agent find the next action, needed reference and stopping condition? Behavioral validation should exercise decisions and artifacts rather than match wording. Passing format or distribution checks does not prove that agents follow the guidance better.

Consumer skill discovery and installation start from skills.sh listings and their published CLI commands. To inspect unpublished local skill changes, use working-tree discovery:

```sh
pnpm exec skills add ./ --list
```

pnpm test:skills also installs each selected skill into a temporary target and checks that its instructions and supporting resources travel intact. Keep frontmatter focused on name and description. Do not add license metadata or license files to skill folders; licensing and provenance are documented at repository level. References must resolve within each individual skill distribution, even when no companion skill is installed. Refer to companion skills by discoverable name and invocation conditions rather than sibling filesystem paths.

## Versioning

For changes affecting npm consumers, run pnpm changeset and commit the release note with your code. Package README changes also need a changeset: npm refreshes the package-page README only when a new version is published. Maintainers run pnpm version-packages to update versions/changelogs and refresh the lockfile, then review those changes before staging a release. Root documentation and skill-only changes do not require an npm changeset. See the [release guide](docs/releases.md) for npm account setup, stage-only OIDC and approval.

## Rules, presets and dependencies

Preserve the documented rule behavior and suppression policy. For behavioral changes, add reproducible RuleTester and real CLI cases; for configuration/distribution changes, exercise built exports in clean npm/pnpm consumers. Editor changes need actual language-server checks. Safe fixes must preserve meaningful comments, and failures must not be hidden through blanket exemptions or weakened assertions.

Read installed matching documentation/types before composing version-sensitive APIs. Start with node_modules/turbo/docs/README.md for Turbo tasks, and the matching Effect docs/source for the test helper. Upgrade Oxlint and @oxlint/plugins together, then verify the CLI, LSP and tarball paths. Keep React settings opt-in and Effect confined to the test harness.

Prefer public declarations near the top while preserving initialization dependencies. Export ordering, responsibility names and module cohesion remain guidance rather than additional lint rules. See the [quality conventions](skills/vlk-engineering/references/quality.md) for the full distinction between enforcement and judgment.

## Public contents and releases

Use generic examples, public dependency links and relative repository references. Do not include other projects' names, checkpoints, paths, policies or private links. Do not vendor third-party skills or dependency content without established provenance and redistribution rights.

pnpm check:public-content reviews current repository files; tarball tests apply it to packed documentation and code as well. The check complements human review and does not remove material from earlier Git revisions or hosted caches. Review commit contents before pushing or releasing.

[@vlkoss/oxc is published on npm](https://www.npmjs.com/package/@vlkoss/oxc), and [vlk-engineering is listed on skills.sh](https://skills.sh/vlk-studio/tooling/vlk-engineering). The root manifest remains private; only designated packages are publishable. Follow the [manual release guide](docs/releases.md) to verify notices and packed contents, prepare package versions and approve releases. The release workflow is manual and uses stage-only OIDC. Skills distribute directly from the public repository and do not need an npm release.
