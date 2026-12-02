# Ownership and dependencies

VLK Studio maintains the authored rules, configuration presets, test harness and engineering guidance in this repository. These resources are self-contained: consumers install the public package or skill collection and use their own project configuration and decisions.

[@vlkoss/oxc on npm](https://www.npmjs.com/package/@vlkoss/oxc) ships built JavaScript, declarations and package documentation. The project-start, feedback, engineering, and council skills install from this repository with self-contained references and license notices. [vlk-engineering is listed on skills.sh](https://skills.sh/vlk-studio/tooling/vlk-engineering). Third-party skill collections, application implementations, generated application files and dependency source are not vendored.

## Skill sources

The [skill catalog](../skills/vlk-project-start/references/skill-catalog.md) points to publisher-maintained UI SDK, Emil Kowalski, Matt Pocock, and Vercel guidance. Consumers inspect and install selected skills from those publishers under their terms; the catalog does not redistribute their instruction files. The stack references link to public primary documentation and require matching installed APIs before integration.

[vlk-council](../skills/vlk-council/SKILL.md) adapts the independent-candidate, critique, synthesis, and verification method of [Arena](https://github.com/cursor/plugins/blob/main/pstack/skills/arena/SKILL.md) for same-model exploration and parallel specialist evaluation. The upstream [pstack license](https://github.com/cursor/plugins/blob/main/pstack/LICENSE) is MIT, copyright 2026 Lauren Tan. The [council license](../skills/vlk-council/LICENSE) retains that copyright and permission notice alongside VLK Studio's authorship. Cursor-specific runners and companion-skill files are not distributed.

## Dependency licenses

Oxlint, @oxlint/plugins, Oxfmt and the other development tools retain their own package license and notice metadata. Oxc dependencies use MIT licenses. Effect belongs to the development test harness and is not a runtime dependency of the published lint plugin. Install any optional framework or design skills from their original public publisher under the publisher's terms.

The authored rules, configurations, test harness and engineering guidance are licensed under [MIT](../LICENSE), copyright 2026 VLK Studio, with the additional upstream council notice described above. The npm package and each skill include license notices so they travel with their distributions. Third-party dependencies retain their own terms.

## Public contents

Keep examples generic and links limited to this repository, public dependency documentation and reserved example domains. Use relative references within the repository and package exports in consumers. Do not include workstation paths, unpublished package dependencies, credentials, application policy or links to other private repositories.

Review committed contents as well as current files before a release. The public-content check covers current repository files and packed npm contents; it does not certify historical revisions or hosted caches.
