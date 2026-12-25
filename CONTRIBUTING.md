# Contributing to VLK tooling

The [README](README.md) covers consumers; [provenance](docs/provenance.md) covers ownership and redistribution. Use the repository's [engineering skill](skills/vlk-engineering/SKILL.md) for domain and design judgment.

## Setup and feedback

Use the Node support and package-manager version declared in package.json. On a fresh checkout:

```sh
pnpm install --frozen-lockfile
pnpm build
```

Build first because root Oxc configs consume built package exports. Before delivery:

```sh
pnpm fix
pnpm check
pnpm check:changed
```

The configs and scripts are the source of executable policy. `pnpm check` covers compilation, lint/format, toolchain consistency, package boundaries, public contents, rule/CLI/LSP behavior, tarball consumers, skill metadata/references/installation and versioning. `pnpm fix` safely fixes lint before formatting and retains failures. The Check workflow adds the changed-code audit with full Git history. `pnpm analyze` exposes the full Fallow backlog separately.

Use focused package scripts during investigation and complete broad checks on a settled delivery candidate. Fix causes and rerun checks affected by material changes or failures. For report-only edits after verified code, use formatting/public-content checks rather than repeating compilation, language servers and tarball installs. Report actual evidence and unavailable scope: LSP protocol and consumer tests establish their boundaries; they do not establish a real extension-host save or deployed behavior. The [validation record](docs/validation.md) contains historical evidence.

## Ownership and integration

Keep publishable APIs in `packages/<responsibility>` with explicit built exports and dependency ownership. Add a package for a reusable capability, not an arbitrary file-size target. Portable skills live in `skills/<name>`; installed agent directories are consumer artifacts.

The toolchain check enforces exact dependency pins, the shared Oxc cohort, Node support consistency and strict TypeScript/root compilation. Distribution checks enforce package contents and exercise clean npm/pnpm consumers. Skill checks reject invalid metadata, missing files/anchors, references outside the skill and unreachable resources, then exercise the installed CLI and shared agent links.

Read installed matching docs/types for version-sensitive changes. Turbo's index is `node_modules/turbo/docs/README.md`; Effect's matching source is under `packages/oxc/node_modules/effect`. Oxc changes need actual language-server and packed-consumer evidence. Optional application stacks stay with their consumers.

## Guidance changes

Give a document a distinct decision to support. Keep entrypoints as short triggers into relevant references. Move enforceable rules into configuration, trusted code or tests; retain domain intent, compatibility judgments and information absent from the environment. Record who chose each rule in the [decision record](docs/guidance-decisions.md), and test agents' proposals as the [guidance trials](skills/vlk-verification/references/guidance-trials.md) reference describes. Say in [UPGRADING.md](UPGRADING.md) what projects must change, or that they need to change nothing.

Inspect local skill discovery with `pnpm exec skills add ./ --list`. Publisher instructions remain upstream; inspect their invocation policy and distribution rights before selecting or installing them. Keep private project data and raw transcripts out of distributed artifacts.

## Releases

Changes affecting npm consumers, including package README updates, require a changeset. Root docs and skill changes do not require an npm release. Follow [the release guide](docs/releases.md) for versioning, artifact validation and publication authority. Review current public contents and relevant history before release; automated checks do not certify hosted caches or prior revisions.

## Evaluate skill changes

Use the [behavioral evaluations](docs/evaluations/README.md) for changes to how agents decide or act. Pair a targeted task with a control. The skill suite checks the evaluator itself on every run. Comparative model trials are separate and require observed outcomes before claiming an improvement.
