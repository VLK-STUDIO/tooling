# Select supporting skills

Use a curated starting set and targeted discovery throughout development. Choose capabilities that change the agent's decisions or improve its evidence. Review a skill's current instructions, supporting resources, license, dependencies, invocation policy, and compatibility with the project's vocabulary and accepted choices. Install from the original publisher and record the selected revision.

## VLK collection

Use `vlk-engineering` for implementation discipline, `vlk-feedback` to build or improve the evaluation system, and `vlk-council` for independent alternatives or specialist evaluation. This startup skill establishes their project context. Select only applicable workflows; each VLK skill carries its own supporting references.

Inspect the public collection before selecting names:

```sh
npx skills add VLK-STUDIO/tooling --list
```

For example, install engineering and feedback for Codex:

```sh
npx skills add VLK-STUDIO/tooling --skill vlk-engineering vlk-feedback --agent codex
```

Use the project's supported skills CLI and chosen agent targets. Its source/revision and lock-file mechanisms should make installations reproducible. Verify that linked resources travel with the installation.

## UI behavior and design craft

| Publisher and skill                                                                                               | Select when                                                                                                                 |
| ----------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| [vercel-labs/ui: ui-sdk](https://skills.sh/vercel-labs/ui/ui-sdk)                                                 | Default for UI SDK projects: component behavior, custom primitives, human accessibility, agent bridge, WebMCP, and testing. |
| [emilkowalski/skills: emil-design-eng](https://skills.sh/emilkowalski/skills/emil-design-eng)                     | UI projects need interaction polish and design-engineering discipline.                                                      |
| [Emil's collection](https://skills.sh/emilkowalski/skills): animate, review-animations, animation-performance     | Creating motion, evaluating it, or resolving animation performance problems.                                                |
| Emil's collection: break-ui, fix-layout-shift                                                                     | Realistic difficult content or layout stability needs focused feedback.                                                     |
| Emil's collection: prototype, learn-taste                                                                         | Exploring distinct UI directions or preserving confirmed design corrections through their supported invocation workflow.    |
| [vercel-labs/agent-skills](https://skills.sh/vercel-labs/agent-skills): React performance and web design guidance | The selected framework and review concern match the publisher's current skill names and instructions.                       |

Apply design craft through the project's UI SDK components and tokens. Preserve accessible behavior and agent actions while styling. Read the installed UI SDK skill and version-matching docs; its dependency-owned copy can provide matching guidance. Record the scope and reason for a confirmed design preference before generalizing it.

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
