# Select supporting skills

Use a curated starting set and targeted discovery throughout development. Always discover and select supporting skills through skills.sh and inspect the selected listing's installation command. Review its linked publisher instructions, supporting resources, license, dependencies, invocation policy and compatibility with accepted project choices. Install using the publisher identifier shown by skills.sh and record the selected revision. If a listing is unavailable, report the gap and continue with available skills and project checks.

## VLK collection

Use `vlk-engineering` for implementation discipline, `vlk-verification` to build or improve the evaluation system, and `vlk-council` for independent alternatives or specialist evaluation. Use `vlk-feedback` to report VLK tooling problems or shared improvement opportunities, including explicitly requested session retrospectives. This startup skill establishes their project context. Select only applicable workflows; each VLK skill carries its own supporting references.

Inspect the [VLK collection on skills.sh](https://skills.sh/vlk-studio/tooling) before selecting names. Use its published CLI source identifier to inspect the collection:

```sh
npx skills add VLK-STUDIO/tooling --list
```

For example, install engineering, verification and tooling feedback for the project:

```sh
npx skills add VLK-STUDIO/tooling --skill vlk-engineering vlk-verification vlk-feedback
```

Use the project's supported skills CLI and team-selected agent targets. Keep the default shared installation and recommended symlinks so each supported agent reads the same canonical files. Record the team's target set for later additions. For unattended installation, pass that set with --yes; inside a coding agent, --yes alone can select only the running agent. Its source/revision and lock-file mechanisms should make installations reproducible. Verify that linked resources travel with the installation.

## UI behavior and design craft

Use [vercel-labs/ui: ui-sdk](https://skills.sh/vercel-labs/ui/ui-sdk) for UI SDK projects: component behavior, custom primitives, human accessibility, agent bridge, WebMCP and testing. Read its installed version-matching guidance; a dependency-owned copy can supply the matching instructions. Use the selected framework's applicable React performance or web-design guidance from [vercel-labs/agent-skills](https://skills.sh/vercel-labs/agent-skills).

For VLK React web projects, define and open every app-authored dialog and modal through Cue. Use UI SDK directly for popovers by default. Install Cue's first-party integration skill from the [Cue publisher listing](https://skills.sh/vlk-studio/cue/cue) with the project's pinned skills CLI:

```sh
pnpm dlx skills@1.9.1 add VLK-STUDIO/cue --skill cue
```

The Cue skill covers the provider, named definitions, UI SDK card, and dismissal wiring. Keep its instructions in the publisher's source; this catalog links to the skill rather than copying it.

Apply craft through the accepted component system and project tokens, preserving accessible behavior and agent actions. Cue handles every dialog and modal in the VLK React profile; UI SDK handles popovers directly. Retain accepted stack choices.

## Emil Kowalski skills

Select Emil's skills through [skills.sh](https://skills.sh/emilkowalski/skills). The linked publisher supplies the instructions; the [AI for UI index](https://aiforui.dev/skills) supplies live examples. The names below were inspected at [revision f2a50de0df80919bea4a498af1c7d2b38bce5ebf](https://github.com/emilkowalski/skills/tree/f2a50de0df80919bea4a498af1c7d2b38bce5ebf). Use the matching source rather than assuming website summaries describe every prerequisite or invocation policy.

| Skill                                                                                              | Select when                                                                         |
| -------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| [ask-emil](https://skills.sh/emilkowalski/skills/ask-emil)                                         | The task needs one suitable specialist or a short workflow recommendation.          |
| [animation-vocabulary](https://skills.sh/emilkowalski/skills/animation-vocabulary)                 | An observed motion needs a precise term before implementation or review.            |
| [pick-ui-library](https://skills.sh/emilkowalski/skills/pick-ui-library)                           | A real unmet UI capability needs dependency assessment against the installed stack. |
| [prototype](https://skills.sh/emilkowalski/skills/prototype)                                       | An unresolved interaction benefits from functioning alternatives and a user choice. |
| [emil-design-eng](https://skills.sh/emilkowalski/skills/emil-design-eng)                           | Broad component refinement needs craft beyond a narrower specialist.                |
| [animate](https://skills.sh/emilkowalski/skills/animate)                                           | Selected single-element motion needs implementation.                                |
| [choreograph](https://skills.sh/emilkowalski/skills/choreograph)                                   | Multiple transitions need coherent order, overlap, direction or interruption.       |
| [apple-design](https://skills.sh/emilkowalski/skills/apple-design)                                 | The intended experience calls for physical motion or Apple-style spatial behavior.  |
| [gestures](https://skills.sh/emilkowalski/skills/gestures)                                         | Drag, swipe, release, snap or hold behavior needs direct-manipulation craft.        |
| [mobile-native](https://skills.sh/emilkowalski/skills/mobile-native)                               | A web interface needs touch, viewport, keyboard, safe-area or scroll review.        |
| [animation-performance](https://skills.sh/emilkowalski/skills/animation-performance)               | Frame delivery or a measured animation bottleneck needs diagnosis.                  |
| [break-ui](https://skills.sh/emilkowalski/skills/break-ui)                                         | Realistic contract-backed content needs stress testing.                             |
| [fix-layout-shift](https://skills.sh/emilkowalski/skills/fix-layout-shift)                         | Loading or subsequent updates unexpectedly move content or actions.                 |
| [review-animations](https://skills.sh/emilkowalski/skills/review-animations)                       | In-scope motion needs a reasoned review verdict.                                    |
| [find-animation-opportunities](https://skills.sh/emilkowalski/skills/find-animation-opportunities) | Useful motion additions need assessment before implementation.                      |
| [improve-animations](https://skills.sh/emilkowalski/skills/improve-animations)                     | Existing motion needs an audit and concrete prioritized plans.                      |
| [remove-animations](https://skills.sh/emilkowalski/skills/remove-animations)                       | Unnecessary motion needs subtraction while preserving final state and behavior.     |
| [learn-taste](https://skills.sh/emilkowalski/skills/learn-taste)                                   | Recurring user-confirmed corrections need scoped preference records or pruning.     |
| [animate-expo](https://skills.sh/emilkowalski/skills/animate-expo)                                 | An existing Expo/React Native application needs native motion or gesture guidance.  |
| [ask-sonner](https://skills.sh/emilkowalski/skills/ask-sonner)                                     | A project using Sonner needs its setup, styling or outcome handling.                |
| [write-swift](https://skills.sh/emilkowalski/skills/write-swift)                                   | A Swift project needs matching language, concurrency or API-design guidance.        |

When relevant work needs an absent skill, inspect its skills.sh listing and use the published CLI command with the project's permitted version, scope and team targets. The CLI takes the publisher source shown by the registry, not the skills.sh HTML URL. For the inspected cohort and CLI 1.9.1, these examples use the registry's publisher identifier pinned to the reviewed commit and leave agent selection and the shared installation to the CLI:

```sh
pnpm dlx skills@1.9.1 add emilkowalski/skills@f2a50de0df80919bea4a498af1c7d2b38bce5ebf --list
pnpm dlx skills@1.9.1 add emilkowalski/skills@f2a50de0df80919bea4a498af1c7d2b38bce5ebf --skill emil-design-eng break-ui
```

Replace the selected names with those the task needs and preserve the team's installation choices. Verify the lock's recorded commit/content hashes and required supporting resources. Some publisher entries refer to companion files: inspect those prerequisites and install applicable companions from the same source when required. Retain publisher license notices when redistributing installed resources; VLK does not vendor this collection.

The inspected prototype, ask-emil, pick-ui-library, review-animations and learn-taste entries are explicit-only. Preserve each selected entry's actual invocation and mutation policy; installation or a VLK trigger does not override it. Apply VLK's own review criteria and report the gap if a specialist cannot run.

Choose a path by the work: [new interfaces](https://aiforui.dev/build-something-new) explore then implement and review; [existing motion](https://aiforui.dev/existing-app) simplifies before assessing additions; [mobile work](https://aiforui.dev/build-for-mobile) builds on accepted primitives; [product polish](https://aiforui.dev/polish) stresses content, reviews stability and platform behavior, then reviews motion and final craft. Use installed vlk-engineering for implementation and product craft, vlk-verification for review evidence and artifact closure, and vlk-council when independent reasoning adds useful evidence.

## Engineering methods

Use the current [Matt Pocock collection](https://skills.sh/mattpocock/skills):

| Skill                            | Select when                                                                                               |
| -------------------------------- | --------------------------------------------------------------------------------------------------------- |
| domain-modeling, codebase-design | Sharpening domain language, contracts, or cohesive module interfaces.                                     |
| tdd, diagnosing-bugs             | Building meaningful behavioral checks or a reliable reproduction and diagnosis loop.                      |
| code-review                      | Independently evaluating adherence to project standards and the requested behavior.                       |
| grill-with-docs                  | Resolving consequential design choices against existing domain records.                                   |
| retro                            | Reviewing how the agent's environment and feedback methods should improve.                                |
| writing-for-agents               | Maintaining skills or documents that steer agents. This is the current successor to writing-great-skills. |
| setup-matt-pocock-skills         | Selected engineering workflows need their issue-tracker, triage, or documentation configuration.          |

Review prerequisite and invocation requirements before choosing a workflow. Map configuration to the project's existing issue tracker, labels, domain records, and decisions. Establish agreed testing boundaries when a selected TDD workflow requires them. Retain explicit-only workflows as explicit-only unless the user chooses otherwise.

## Discover as needs arise

At feature design time, reassess the relevant library ecosystem and skill coverage. Inspect the TanStack suite for frontend needs and the chosen Effect integrations for backend needs. Search skills.sh when a needed discipline is missing: public SEO/AEO/GEO and structured data, AI implementation, deployment, security, accessibility, or a domain-specific workflow.

Prefer maintained primary publishers and task-specific instructions. Popularity supports discovery, not compatibility. Resolve conflicting guidance against confirmed project decisions and the user's instructions. Configure a useful small set rather than installing entire collections by default.

Completion: each selected skill has a concrete use, an understood source and prerequisite set, and a reliable pointer telling future agents when to read or invoke it.
