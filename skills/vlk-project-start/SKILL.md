---
name: vlk-project-start
description: Set up a new project or guide foundation setup in an existing one. Choose the stack and agent skills, then make the first workflow and checks run.
---

# Start a project

Choose what this project needs, then build the agreed foundation. Preserve its existing stack, language and accepted choices. For a planning-only request, deliver decisions and a setup plan.

## 1. Find the choices that matter

Read the repository and its guidance first. Establish:

- What the product does, who uses it and the first workflow, including product and coding agents.
- Whether it is an app, service, library, CLI or another kind of project, and its constraints.
- Whether public content needs search/answer-engine discovery, and where AI could help.
- Which agents the team supports and its deployment, documentation and contribution choices.

Ask only for missing answers that change setup. Recommend a choice and explain its consequence. Reuse settled decisions and continue independent work while an answer is pending.

## 2. Choose the stack and skills

Read [stack profiles](references/stack-profiles.md) for the project type. Use the preferred defaults unless there is a concrete reason to depart. Check matching installed docs/types and choose compatible versions; this repository's contributor pins are not an application template.

Read the [skill catalog](references/skill-catalog.md). Inspect skills.sh listings, publisher instructions, prerequisites, invocation policy and installation commands. Prefer project-local installation under the project's constraints. Record sources and revisions.

Choose the stack, install the needed skills, then invoke each only when its workflow applies. Use shared canonical files and recommended symlinks for the team's agents. Record those agent targets for unattended additions with --yes.

## 3. Make the first workflow run

Build the smallest runnable path through the necessary components using the project's package manager and real build/runtime. Keep dependencies with the modules that use them. A library or CLI needs no application stack.

Use VLK lint and formatting for TypeScript. Omitting, replacing or relaxing them needs a specific project or interoperability reason. Fix causes and keep exceptions as small as possible.

Use installed vlk-verification for initial checks and instructions to run and exercise the project. Make CLI/CI checks callable and verify the first workflow. Use vlk-engineering for implementation, vlk-council when independent evaluation helps, and vlk-feedback for VLK adoption problems. If a companion is unavailable, use project criteria directly and report the limit.

For Railway, define agreed infrastructure through supported IaC and inspect the plan before an authorized apply. Setup does not authorize deployment or external contribution.

## 4. Leave clear instructions

Keep domain terms, decisions, design principles and verification methods in the project's existing records. Separate confirmed policy from proposals. Add a document only when it has useful content.

Keep immediate guidance in AGENTS.md. Link to details with a clear trigger, such as "When a save can race a newer edit, read the asynchronous-state guidance." Load those details when needed.

Done when the agreed foundation runs, checks support the first workflow, and future agents can find the decisions, skills and verification instructions.
