---
name: vlk-project-start
description: "Set up a new project, adopt VLK in an existing repository, audit configuration drift or update an installation while preserving local decisions."
---

# Set up and maintain a VLK project

Ask only the few questions that change the setup. A plan ends with a plan, and an audit changes no files.

- New project → choose defaults from [stack profiles](references/stack-profiles.md). Deliver something that runs, with skills, guidance and checks configured.
- Existing project, audit or update → follow [adoption](references/adoption.md). Keep accepted choices, working commands and local overrides.
- Missing specialist knowledge → choose from the [skill catalog](references/skill-catalog.md).

For a new application, include:

- One real scenario that a person can complete and an agent can complete through a structured operation, with the same permissions and result.
- Checks that run locally and in CI, proven to fail on a deliberate mistake. Extend them with each feature.
- If it handles personal data, a short record of what is kept, why, for how long, who receives it and how a person is deleted.
- A short AGENTS.md that names the installed engineering skill, the commands to run, fix and check the project, and the documents that hold its decisions.

Review infrastructure plans before applying them. Deploying and publishing follow the project's own rules.
