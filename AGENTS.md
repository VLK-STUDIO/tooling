# VLK tooling contributor guidance

Read README.md, CONTRIBUTING.md and docs/provenance.md, then the local [VLK engineering skill](skills/vlk-engineering/SKILL.md) and relevant references. Preserve the adopting project's intent and keep all distributed guidance independent of other projects.

Keep npm APIs in packages/ with explicit built exports and dependency ownership. Keep portable skills in skills/<name>/SKILL.md, outside npm packages and .agents installations. Do not vendor dependency-owned or third-party skills without established provenance and redistribution rights.

Read installed matching tool docs/types before changing version-sensitive APIs. Turbo's task index is node_modules/turbo/docs/README.md. For the Effect test helper, read matching installed documentation/source under packages/oxc/node_modules/effect. Upgrade oxlint and @oxlint/plugins together; exercise both actual language servers and tarball consumers. React and application stacks remain optional.

Use zero or one parameter, braces, early exits, responsibility names and cohesive modules. Prefer public declarations near the top while preserving initializer dependencies. Export ordering and useEffect remain guidance, not new custom rules. Follow exact named, specifically justified local exceptions; no blanket callbacks/tests/adapters exemptions. Preserve comments when safe fixes run.

On a fresh checkout run pnpm install --frozen-lockfile and pnpm build. Run pnpm fix, then pnpm check. Fix root causes; do not weaken checks to obtain green output. Check compiles root TypeScript scripts separately because native Node strips types without checking them. Report actual evidence and untested limits, including the distinction between LSP protocol tests and real extension-host saves.

Keep repository files, package notices, examples and skill references suitable for public distribution. Use public package entry points, generic examples and relative references; do not include other projects' names, checkpoints, paths, policies or private links. Run the public-content check and review history before release. See docs/releases.md for licensing and publication prerequisites.
