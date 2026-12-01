# Manual releases

The private workspace root cannot be published. @vlkoss/oxc starts at 0.1.0 with public access metadata, explicit ESM/type exports and a distribution allowlist. There is no automatic publish job or credentials configured here.

Before the first public release:

1. The owner selects a license for original VLK code and guidance. Add the approved license at root and in the package's shipped files, replace UNLICENSED, and update provenance notices. Public visibility alone is not a license grant.
2. Confirm control of the npm organization/scope vlkoss and permission to publish @vlkoss/oxc. The package lookup returned no existing package on 1 December 2026; that does not reserve the name or prove ownership.
3. Run pnpm check:public-content and review both the packed contents and the reachable Git history before making the repository public. Repository visibility changes require separate authorization.
4. Run the full checks on the intended release revision, review the actual packed contents, and authorize npm publication separately.

Local release preparation:

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm check
mkdir -p /tmp/vlk-release
pnpm --filter @vlkoss/oxc pack --pack-destination /tmp/vlk-release
tar -tzf /tmp/vlk-release/vlkoss-oxc-0.1.0.tgz
```

The pack destination must exist. prepack rebuilds the package so retired/stale output cannot leak into the tarball. Check verifies clean npm and pnpm consumers of an actual archive. Inspect the exact archive that will be published and retain its version/check evidence.

Once separately authorized, publish that reviewed archive using npm publish <archive> --access public. Use a package-specific release tag such as oxc-v0.1.0, an appropriate changelog/release note and normal semver. Breaking preset behavior or plugin/config API changes require a deliberate version decision; the alpha Oxlint plugin API requires matched tool pins and renewed tests.

Skills distribute from the repository's committed default branch through npx skills add VLK-STUDIO/tooling --skill vlk-engineering. Use a release tag or full commit when consumers need reproducibility. Private installs use existing Git/GitHub/SSH authentication; public directory indexing is a separate service behavior, not a setup step verified here. No skills.sh.json is needed for this single canonical skills/ collection, and there is no separate skills publish command.

Future packages get their own version, exports, peers, files, checks and release note. Keep publishing manual until an actual release workflow warrants additional infrastructure.
