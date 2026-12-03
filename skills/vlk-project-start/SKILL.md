---
name: vlk-project-start
description: Guide a new project's setup by choosing its stack, agent skills, project guidance, and initial feedback system. Use when starting a project or establishing its development foundation.
---

# Start a VLK project

Run a short guided setup. Resolve the choices that affect this project, then configure the agreed foundation. For a planning-only request, deliver the decisions and setup plan. Preserve an existing project's stack, vocabulary, and accepted decisions.

## Establish the project

Inspect the repository and existing guidance first. Ask a few focused questions about information that cannot be inferred:

- What is the product or capability, who uses it, and which workflows matter first? Include agents using the product and coding agents developing it.
- Which project profile and constraints apply: web application, backend service, library, CLI, or another kind?
- Is there public content that needs search and answer-engine discovery? Which AI capabilities belong in the product?
- Which agents will work here, and which existing deployment, documentation, or contribution choices must be retained?

Ask the next question only when its answer changes setup. Recommend a choice with its reason, record the answer, and continue with independent work while clarification is pending.

Completion: the initial workflows, project profile, material constraints, and unresolved choices are explicit.

## Select the foundation

Read [stack profiles](references/stack-profiles.md) for the relevant project type. Apply preferred defaults and document concrete reasons for departures. Read matching installed docs and types before composing integrations; select a compatible version cohort rather than copying this tooling repository's contributor pins.

Read the [skill catalog](references/skill-catalog.md). Discover and select supporting skills through skills.sh, inspect each selected listing and its linked publisher instructions, then install using the listing's CLI command under the project's installation constraints. Prefer project-local installations and retain source/revision records. The CLI fetches the publisher source shown by skills.sh; preserve its invocation policy and prerequisites.

Record concise triggers for the selected capabilities, including supporting skills to install when later work needs them. A recommendation should name the next useful skill and why it fits. Keep stack selection, specialist installation and invocation as distinct choices; a skill's presence does not make every workflow applicable.

Use shared canonical skill files and the CLI's recommended symlinks for the team's selected agents. Record that target set for unattended additions; use it with --yes rather than narrowing installation to the agent currently running.

Completion: the selected stack and skills fit the workflows, their dependencies and invocation requirements are understood, and each departure is justified.

## Configure and verify

Set up the agreed project with its package manager. Keep application dependencies owned by the modules that need them. Create a runnable foundation when initialization is requested, and verify it with the real build or execution path.

Adopt VLK lint and formatting presets for TypeScript. Omitting, replacing, or relaxing these defaults is exceptional and requires a specific project or interoperability reason. Fix root causes and retain the smallest necessary exception.

Use installed `vlk-feedback` to establish a working baseline now and extend it with features. Make checks callable from the CLI and CI, and give agents access to the runtime evidence needed for the initial workflows. Use installed `vlk-engineering` for implementation discipline and `vlk-council` when independent exploration or evaluation improves the decisions. If a companion is unavailable, report it and establish the baseline using the project's own criteria and tools.

Use the project's existing documentation structure for domain terms, accepted decisions, design principles, and feedback methods. Give `AGENTS.md` concise, conditional pointers to those records and installed skills. Record confirmed decisions distinctly from proposals. Create documents when they have concrete content to preserve.

For Railway infrastructure, define the agreed resources through its supported IaC and inspect the plan before applying within the project's deployment authorization. Skill installation and stack selection do not grant external contribution or deployment permission.

Completion: the agreed foundation runs, selected skills and references are available to the intended agents, guidance is discoverable, and the baseline checks execute with useful diagnostics. Report actual commands, results, and remaining setup needs.
