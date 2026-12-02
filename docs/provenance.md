# Ownership and dependencies

VLK Studio maintains the authored rules, configuration presets, test harness and engineering guidance in this repository. These resources are self-contained: consumers install the public package or skill collection and use their own project configuration and decisions.

[@vlkoss/oxc on npm](https://www.npmjs.com/package/@vlkoss/oxc) ships built JavaScript, declarations and package documentation. [vlk-engineering on skills.sh](https://skills.sh/vlk-studio/tooling/vlk-engineering) installs authored instructions and their relative references from this public repository. Third-party skills, application implementations, generated application files and dependency source are not vendored.

## Dependency licenses

Oxlint, @oxlint/plugins, Oxfmt and the other development tools retain their own package license and notice metadata. Oxc dependencies use MIT licenses. Effect belongs to the development test harness and is not a runtime dependency of the published lint plugin. Install any optional framework or design skills from their original public publisher under the publisher's terms.

The authored rules, configurations, test harness and engineering guidance are licensed under [MIT](../LICENSE), copyright 2026 VLK Studio. The npm package and skill collection include copies of that license so the notice travels with their distributions. Third-party dependencies retain their own terms.

## Public contents

Keep examples generic and links limited to this repository, public dependency documentation and reserved example domains. Use relative references within the repository and package exports in consumers. Do not include workstation paths, unpublished package dependencies, credentials, application policy or links to other private repositories.

Review committed contents as well as current files before a release. The public-content check covers current repository files and packed npm contents; it does not certify historical revisions or hosted caches.
