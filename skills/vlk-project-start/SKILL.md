---
name: vlk-project-start
description: "Set up a project foundation by choosing its stack and agent capabilities, making the first workflow runnable and establishing executable feedback."
---

# Start a project

Read existing code and decisions. Establish the product's first useful workflow, project type, constraints, supported agents and deployment needs. Preserve accepted choices; ask only about missing decisions that change setup. A planning request ends with decisions and a setup plan.

Use [stack profiles](references/stack-profiles.md) to choose defaults and [skill catalog](references/skill-catalog.md) for missing capabilities. Verify compatible versions against publisher guidance and installed APIs. Install only useful skills, retaining their invocation policy, source revision and the team's agent targets.

Build the smallest complete runnable workflow using the project's real runtime and package manager. Keep dependencies with their consuming modules. Use the VLK TypeScript checks from the stack profile; project contracts determine exceptions.

Make build, fix and check commands callable in CLI and CI. Encode mechanical policy in configuration and stable domain invariants in code/tests. Verify that commands discover their inputs, reject representative violations and preserve valid behavior. Use installed vlk-verification when checks or runtime evidence need design.

Keep AGENTS.md as a short router to commands and conditional domain guidance. Always-read context should carry current policy and open decisions; keep historical timelines and test counts in dated references reached when needed. Store executable policy in its config, and judgments with their source and scope in existing decision records. Add instructions only for information the agent cannot obtain from the environment or for a demonstrated failure that code cannot prevent.

For infrastructure, inspect an agreed plan before an authorized apply; setup preserves deployment and contribution authority. Finish when the foundation runs, feedback covers the first workflow and future agents can find the decisions and commands.
