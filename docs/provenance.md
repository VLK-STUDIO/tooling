# Ownership and dependencies

VLK Studio maintains the authored rules, configuration presets, test harness and engineering guidance in this repository. These resources are self-contained: consumers install the public package or skill collection and use their own project configuration and decisions.

[@vlkoss/oxc on npm](https://www.npmjs.com/package/@vlkoss/oxc) ships built JavaScript, declarations and package documentation. The project-start, feedback, engineering, and council skills install from this repository with self-contained references and license notices. [vlk-engineering is listed on skills.sh](https://skills.sh/vlk-studio/tooling/vlk-engineering). Third-party skill collections, application implementations, generated application files and dependency source are not vendored.

## Skill sources

The [skill catalog](../skills/vlk-project-start/references/skill-catalog.md) selects publisher-maintained UI SDK, Emil Kowalski, Matt Pocock and Vercel guidance through skills.sh. Consumers inspect each listing and install with its published CLI command, preserving the linked publisher's revision and terms; the catalog does not redistribute instruction files. The stack references link to public primary documentation and require matching installed APIs before integration.

The engineering product-craft and feedback product-review references compose [AI for UI's public workflows](https://aiforui.dev/skills) with VLK's contracts, evidence and artifact-closure discipline. Their inspected [Emil Kowalski skill cohort](https://github.com/emilkowalski/skills/tree/f2a50de0df80919bea4a498af1c7d2b38bce5ebf) is MIT, copyright 2026 Emil Kowalski; [the publisher's notice](https://github.com/emilkowalski/skills/blob/f2a50de0df80919bea4a498af1c7d2b38bce5ebf/LICENSE) remains authoritative for that collection. VLK links the sources and provides original guidance and a generic readiness fixture, without distributing publisher instruction files or course materials.

[vlk-council](../skills/vlk-council/SKILL.md) adapts the independent-candidate, critique, synthesis, and verification method of [Arena](https://github.com/cursor/plugins/blob/main/pstack/skills/arena/SKILL.md) for same-model exploration and parallel specialist evaluation. The upstream [pstack license](https://github.com/cursor/plugins/blob/main/pstack/LICENSE) is MIT, copyright 2026 Lauren Tan. The [council license](../skills/vlk-council/LICENSE) retains that copyright and permission notice alongside VLK Studio's authorship. Cursor-specific runners and companion-skill files are not distributed.

## Dependency licenses

Oxlint, @oxlint/plugins, Oxfmt and the other development tools retain their own package license and notice metadata. Oxc dependencies use MIT licenses. Effect belongs to the development test harness and is not a runtime dependency of the published lint plugin. Install any optional framework or design skills from their original public publisher under the publisher's terms.

The authored rules, configurations, test harness and engineering guidance are licensed under [MIT](../LICENSE), copyright 2026 VLK Studio, with the additional upstream council notice described above. The npm package and each skill include license notices so they travel with their distributions. Third-party dependencies retain their own terms.

## Public contents

Keep examples generic. Link to relevant public documentation, skill publishers and other inspectable public sources; review source relevance and provenance with the change. Use relative references within the repository and package exports in consumers. Do not include workstation paths, unpublished package dependencies, credentials, application policy or links to other private repositories.

Review committed contents as well as current files before a release. The public-content check covers portability, local references and recognizable credentials in current repository files and packed npm contents. External URLs are parsed and checked for embedded credentials without a hostname or repository allowlist. Human review establishes whether a source is public and appropriate; the check does not certify historical revisions or hosted caches.
