# Ownership and dependencies

VLK Studio maintains the authored rules, configuration presets, test harness and engineering guidance in this repository. These resources are self-contained: consumers install the public package or skill collection and use their own project configuration and decisions.

[@vlkoss/oxc on npm](https://www.npmjs.com/package/@vlkoss/oxc) ships built JavaScript, declarations and package documentation. The project-start, verification, tooling feedback, engineering, and council skills install from this repository with self-contained references. [vlk-engineering is listed on skills.sh](https://skills.sh/vlk-studio/tooling/vlk-engineering). Third-party skill collections, application implementations, generated application files and dependency source are not vendored.

## Skill sources

The [skill catalog](../skills/vlk-project-start/references/skill-catalog.md) selects VLK Studio's first-party Cue integration skill and publisher-maintained UI SDK, Emil Kowalski, Matt Pocock and Vercel guidance through skills.sh. Consumers inspect each listing and install with its published CLI command, preserving the linked publisher's revision and terms; the catalog does not redistribute instruction files. The stack references link to public primary documentation and require matching installed APIs before integration.

The Cue skill is maintained in the [Cue publisher repository](https://github.com/VLK-STUDIO/cue). Consumers install it directly from the publisher rather than copying it into this collection; its source repository carries the [MIT license](https://github.com/VLK-STUDIO/cue/blob/main/LICENSE).

The verification product-review reference draws on [AI for UI's public workflows](https://aiforui.dev/skills). The inspected [Emil Kowalski skill cohort](https://github.com/emilkowalski/skills/tree/f2a50de0df80919bea4a498af1c7d2b38bce5ebf) is MIT, copyright 2026 Emil Kowalski; [the publisher's notice](https://github.com/emilkowalski/skills/blob/f2a50de0df80919bea4a498af1c7d2b38bce5ebf/LICENSE) remains authoritative for that collection. VLK links the sources and provides original guidance and a generic readiness fixture, without distributing publisher instruction files or course materials.

[vlk-council](../skills/vlk-council/SKILL.md) adapts the independent-candidate, critique, synthesis, and verification method of [Arena](https://github.com/cursor/plugins/blob/main/pstack/skills/arena/SKILL.md) for same-model exploration and parallel specialist evaluation. The upstream [pstack license](https://github.com/cursor/plugins/blob/main/pstack/LICENSE) is MIT, copyright 2026 Lauren Tan. Cursor-specific runners and companion-skill files are not distributed.

Engineering's problem-framing and risk-question methods, and verification's project-recipe and guidance-trial methods adapt the public pstack guidance inspected at [revision e47f6af1606775691aa53350127c70f156b16fd4](https://github.com/cursor/plugins/tree/e47f6af1606775691aa53350127c70f156b16fd4/pstack/skills). The [source survey](pstack-skill-study.md) records that review. VLK supplies original portable instructions rather than upstream files, model settings, scripts or platform adapters.

Verification's [guidance trials](../skills/vlk-verification/references/guidance-trials.md) also draw on Anthropic's [Unhobbling agent harnesses](https://claude.dev/blog/unhobbling-agent-harnesses/) and its linked [Claude API harness audit](https://github.com/anthropics/skills/blob/main/skills/claude-api/shared/harness-audit.md). VLK keeps the provider-specific benchmarks and API instructions upstream and adapts only the audit questions that apply across coding-agent hosts.

Engineering's [privacy reference](../skills/vlk-engineering/references/privacy.md) is original guidance that links to the [GDPR](https://eur-lex.europa.eu/eli/reg/2016/679/oj) and the European Data Protection Board's guidelines. It is not legal advice.

## Dependency licenses

Oxlint, @oxlint/plugins, Oxfmt, Fallow and the other development tools retain their own package license and notice metadata. Fallow is a root-only development analyzer under its MIT license; its agent skills and integration files remain publisher-owned and are not redistributed here. Oxc dependencies use MIT licenses. Effect belongs to the development test harness and is not a runtime dependency of the published lint plugin. Install any optional framework or design skills from their original public publisher under the publisher's terms.

The authored rules, configurations, test harness and engineering guidance are licensed under [MIT](../LICENSE), copyright 2026 VLK Studio, with upstream attribution recorded above. The npm package carries its LICENSE file. Skill folders contain instructions and supporting resources without license metadata or license files; licensing and provenance are documented at repository level. Third-party dependencies retain their own terms.

## Public contents

Keep examples generic. Link to relevant public documentation, skill publishers and other inspectable public sources; review source relevance and provenance with the change. Use relative references within the repository and package exports in consumers. Do not include workstation paths, unpublished package dependencies, credentials, application policy or links to other private repositories.

Review committed contents as well as current files before a release. The public-content check covers portability, local references and recognizable credentials in current repository files and packed npm contents. External URLs are parsed and checked for embedded credentials without a hostname or repository allowlist. Human review establishes whether a source is public and appropriate; the check does not certify historical revisions or hosted caches.
