# Versioning and npm releases

Changesets manages npm package versions and changelogs. The [manual release workflow](../.github/workflows/release.yml) validates a committed version on main, packs it, then stages that exact tarball through npm trusted publishing. A maintainer approves the staged version with 2FA before it becomes installable.

The workspace root stays private. [@vlkoss/oxc@0.1.0 is published on npm](https://www.npmjs.com/package/@vlkoss/oxc), and [vlk-engineering is listed on skills.sh](https://skills.sh/vlk-studio/tooling/vlk-engineering). Skills distribute directly from the public repository and do not require an npm release. The npm trusted publisher is configured for the release workflow and npm environment; ordinary releases do not repeat the bootstrap.

## Record and prepare package changes

For a change that affects npm consumers, run:

```sh
pnpm changeset
```

Select the affected package and bump level, then describe the consumer-visible change. Commit the resulting .changeset file with the implementation. Bug fixes normally use patch, additions use minor, and breaking behavior requires a deliberate semver decision. Skill-only and contributor-documentation changes do not need an npm changeset.

To prepare the next package release:

```sh
pnpm version-packages
pnpm fix
pnpm check
```

Review and commit the updated package versions, changelogs and lockfile before releasing. Every npm release needs a new version; 0.1.0 has already been published. Changesets 3.1 refuses versioning with exit 1 when no release notes are pending. Package README changes need a release too: npm updates its package-page README only when a new package version is published.

The Changesets configuration uses public access, independent package versions, the local Oxfmt formatter, no automatic commits and no versioning/tagging of private packages. It also defaults to staged publishing. The workflow uses npm directly to stage a tarball and does not create tags or GitHub releases. Do not use a generic changeset publish command as an approval shortcut: Changesets can create tags even when merely staging, unless --no-git-tag is selected.

## One-time account and repository setup

1. On npm, confirm ownership or publishing permission for the vlkoss scope and enable account 2FA. Use npm 12.2.2 for the commands below. Sign in on your own machine with npm login and complete its browser authentication.
2. On GitHub, create an environment named npm under repository Settings → Environments. Restrict deployment branches to main. Required reviewers are optional; npm approval remains the final release gate. Do not add an npm access token to GitHub secrets.
3. Ensure release.yml is committed on main before registering it as the trusted workflow.

### Bootstrap a new npm package

Trusted publishers can only be attached to an existing npm package. @vlkoss/oxc already exists; skip this bootstrap for its ordinary releases. The example below records the first-version bootstrap procedure for a new package; use that package's actual name and prepared version.

Build, check and pack the prepared first version, then create a separate bootstrap prerelease in a temporary directory:

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm check
mkdir -p /tmp/vlk-release
pnpm --filter @vlkoss/oxc pack --pack-destination /tmp/vlk-release
node scripts/check-public-content.ts /tmp/vlk-release/vlkoss-oxc-0.1.0.tgz
VLK_BOOTSTRAP_DIR=$(mktemp -d)
tar -xzf /tmp/vlk-release/vlkoss-oxc-0.1.0.tgz -C "$VLK_BOOTSTRAP_DIR" --strip-components=1
npm --prefix "$VLK_BOOTSTRAP_DIR" version 0.1.0-bootstrap.0 --no-git-tag-version --ignore-scripts
npm pack "$VLK_BOOTSTRAP_DIR" --ignore-scripts --pack-destination /tmp/vlk-release
rm -r -- "$VLK_BOOTSTRAP_DIR"
node scripts/check-public-content.ts /tmp/vlk-release/vlkoss-oxc-0.1.0-bootstrap.0.tgz
npm stage publish /tmp/vlk-release/vlkoss-oxc-0.1.0-bootstrap.0.tgz --access public --tag bootstrap --ignore-scripts
npm stage list @vlkoss/oxc
```

Staging a brand-new package creates a registry placeholder so a trusted publisher can be attached. The actual staged version and its tarball remain unavailable until approval. The temporary prerelease leaves the committed stable version unchanged and unreserved for CI. Save the bootstrap stage ID and keep it unapproved until CI's stable release has been published. Do not approve the bootstrap prerelease.

Rejecting the only staged version before a package has any published versions can make the package and its trusted publisher unavailable. Keep the separate bootstrap stage through the first CI publication; clean it up afterwards.

### Configure stage-only trusted publishing

In npm's package settings, add a GitHub trusted publisher with these exact values:

| Field               | Value                  |
| ------------------- | ---------------------- |
| GitHub organization | VLK-STUDIO             |
| Repository          | tooling                |
| Workflow filename   | release.yml            |
| Environment         | npm                    |
| Allowed operation   | npm stage publish only |

The equivalent CLI command is:

```sh
npm trust github @vlkoss/oxc --file release.yml --repo VLK-STUDIO/tooling --env npm --allow-stage-publish
npm trust list @vlkoss/oxc
```

Complete the requested 2FA in the browser. In package access settings, select Require two-factor authentication and disallow tokens. OIDC trusted publishing continues to work with that setting.

Keep the bootstrap prerelease staged while CI stages and publishes the stable version. An existing staged or published version cannot simply be overwritten, which is why the bootstrap uses a different version.

Create trust close to the first CI release: npm expires a new configuration if its first successful publish does not happen within two days. Recreate an expired configuration before retrying.

## Stage and approve a release

1. Ensure the intended package version and changelog are committed on main.
2. In GitHub Actions, select Stage npm release → Run workflow, select main and enter the exact committed, unreleased version. The build job refuses a mismatching version, pending version bumps, a prerelease version or a different branch. The workflow releases stable versions to latest.
3. The validation job runs the pinned checks, packs the package, verifies that exact tarball in clean npm/pnpm consumers, and uploads it. The separate npm environment job downloads that artifact and runs npm stage publish with OIDC. Only this staging job has id-token: write, and it installs no workspace dependencies or executes package lifecycle scripts.
4. Review the stage ID from the job output or npm's Staged Packages page. Inspect it before approval:

```sh
npm stage list @vlkoss/oxc
npm stage view STAGE_ID
npm stage download STAGE_ID
npm stage approve STAGE_ID
```

Approval requires a maintainer's 2FA. OIDC staging from this public repository provides provenance automatically. If a workflow fails or is retried, inspect existing staged versions before dispatching again; a successful stage is pending approval, not a completed release.

After approval, verify the published version and create a package-specific tag at the exact commit used by the workflow. Substitute the released version and workflow commit below:

```sh
npm view @vlkoss/oxc@RELEASE_VERSION version dist.integrity
git tag @vlkoss/oxc@RELEASE_VERSION RELEASE_COMMIT_SHA
git push origin refs/tags/@vlkoss/oxc@RELEASE_VERSION
```

Use the actual release commit SHA, not whichever commit happens to be current afterwards. Create GitHub release notes only after npm confirms publication. Repeat npm trust setup per package when new publishable packages are added, and extend the artifact workflow for their actual release requirements.

Once npm confirms the first stable version is published, reject the unapproved bootstrap prerelease and verify the trusted publisher remains configured:

```sh
npm stage reject BOOTSTRAP_STAGE_ID
npm trust list @vlkoss/oxc
```

Rejection requires 2FA. Use the recorded bootstrap stage ID, not the stable release's ID.

## Skills and validation limits

The public [vlk-engineering listing](https://skills.sh/vlk-studio/tooling/vlk-engineering) links to the repository skill. Install it with npx skills add VLK-STUDIO/tooling --skill vlk-engineering. Repository tags or commits provide reproducible skill revisions. skills.sh listing follows genuine CLI installations; there is no separate skills publish command.

The first npm release verified stage-only OIDC, maintainer approval, public registry integrity and signed provenance; see the [validation record](validation.md). Local checks continue to verify versioning, package contents and workflow structure without staging or publishing anything to the registry.

Official references: [npm trusted publishers](https://docs.npmjs.com/trusted-publishers/), [npm staging](https://docs.npmjs.com/cli/v12/commands/npm-stage/), [npm trust](https://docs.npmjs.com/cli/v12/commands/npm-trust/), [npm README updates](https://docs.npmjs.com/about-package-readme-files/), and [Changesets](https://changesets.dev).
