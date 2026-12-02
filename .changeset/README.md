# Package release notes

Run pnpm changeset for a change that affects an npm consumer. Select the affected package, bump level and a concise description of its observable behavior.

Release preparation uses pnpm version-packages to apply pending changesets and refresh the lockfile. Review and commit the resulting versions and changelogs before staging a release. Skill-only and contributor-documentation changes do not need an npm changeset.

The configuration uses Oxfmt and stages publishing by default. The release workflow explicitly uses npm staging and creates no release tags. Follow the [release guide](../docs/releases.md) for bootstrap, approval and tagging.
