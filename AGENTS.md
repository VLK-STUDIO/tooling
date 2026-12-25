# VLK tooling contributor guidance

Use [CONTRIBUTING.md](CONTRIBUTING.md) for setup, checks and releases, [README.md](README.md) for consumer APIs, and [provenance](docs/provenance.md) for distribution rights. Read the local [engineering skill](skills/vlk-engineering/SKILL.md) for implementation judgment. Keep adopting projects' decisions and private context out of distributed guidance.

Use focused feedback while iterating. On the settled implementation run `pnpm fix`, then `pnpm check`; use `pnpm check:changed` for the branch audit. Repeat broad checks for relevant changes or unresolved failures, rather than report-only edits. Configs and checks own mechanical rules; guidance owns contracts, responsibility names, cohesion, public declaration placement and justified exceptions.

Read version-matching installed docs/types for integration changes: Turbo's index is `node_modules/turbo/docs/README.md`; Effect's test-helper source is under `packages/oxc/node_modules/effect`. Oxc changes require actual language-server and packed-consumer checks. Report the boundary exercised; protocol checks do not establish extension-host saves.

[Who chose each rule](docs/guidance-decisions.md) separates the maintainer's choices from agents' proposals. Change a maintainer's choice only when the maintainer asks. Record new rules there, and add an [upgrade note](UPGRADING.md) when projects must act.

Keep portable skills in `skills/<name>`, npm APIs in `packages/`, and third-party guidance with its publisher. Review public contents and history before release; release authority follows [docs/releases.md](docs/releases.md).
