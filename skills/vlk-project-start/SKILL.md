---
name: vlk-project-start
description: "Set up a new project, adopt VLK in an existing repository, audit configuration drift or update an installation while preserving local decisions."
---

# Establish and maintain VLK

Identify the intended workflow, project constraints, team agents and requested scope. Planning ends with a plan. An audit reports findings without modifying the project.

- New project → use [stack profiles](references/stack-profiles.md) for undecided choices. Build the smallest complete workflow in the real runtime. Keep dependencies with their consumers.
- Existing project or upgrade → follow [adoption and drift checks](references/adoption.md). Preserve accepted choices, working commands and local overrides.
- Missing specialist capability → select from the [skill catalog](references/skill-catalog.md). Verify compatibility, publisher, revision, invocation policy and team targets.

For applications, establish one scenario a person can complete directly and an agent can complete through a discoverable structured operation. Verify equivalent outcomes and permission checks. Route future feature changes to that example in a short AGENTS.md alongside build, fix and check commands.

Prove the checks run on relevant inputs locally and in CI where available. Keep policy in configuration and contextual decisions with their owner. Inspect infrastructure plans before authorized apply. Setup preserves deployment and publication boundaries.
