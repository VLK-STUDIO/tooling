---
name: vlk-project-start
description: Establish a project's development foundation by selecting its profile, stack, agent skills, guidance and initial verification. Use for project startup or a guided foundation setup.
license: |
  MIT License

  Copyright (c) 2026 VLK Studio

  Permission is hereby granted, free of charge, to any person obtaining a copy
  of this software and associated documentation files (the "Software"), to deal
  in the Software without restriction, including without limitation the rights
  to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
  copies of the Software, and to permit persons to whom the Software is
  furnished to do so, subject to the following conditions:

  The above copyright notice and this permission notice shall be included in all
  copies or substantial portions of the Software.

  THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
  IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
  FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
  AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
  LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
  OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
  SOFTWARE.
---

# Start a VLK project

Resolve the choices that affect this project, then configure the agreed foundation. A planning-only request produces decisions and a setup plan. Preserve an existing project's stack, vocabulary and accepted choices.

## Establish intent

Inspect the repository and guidance before asking. Resolve only information that cannot be inferred and changes setup:

- Product or capability, initial workflows and users, including product agents and coding agents.
- Project profile and constraints: web application, service, library, CLI or another kind.
- Public content requiring search/answer-engine discovery and useful AI capabilities.
- Supported agents and existing deployment, documentation and contribution choices.

Recommend each choice with its consequence. Continue independent work while clarification is pending; reuse answers already given.

Completion: initial workflows, profile, material constraints and unresolved decisions are explicit.

## Select the foundation

Read [stack profiles](references/stack-profiles.md) for the selected project type. Apply preferred defaults with concrete reasons for departures. Consult matching installed docs/types and select a compatible cohort rather than copying contributor pins.

Read the [skill catalog](references/skill-catalog.md). Select capabilities from skills.sh listings and inspect their publisher instructions, prerequisites, invocation policy and installation command. Install under the project's constraints, prefer project-local scope and retain source/revision records.

Separate stack selection, skill installation and invocation. A skill's presence does not make every workflow applicable. Use shared canonical files and recommended symlinks for the team's supported agents; record those targets for unattended additions with --yes.

Completion: stack and skills fit the workflows, with understood prerequisites and justified departures.

## Build and verify the foundation

For initialization, establish a **walking skeleton**, the smallest runnable path through the necessary components that demonstrates an initial workflow. Use the project's package manager and real build/execution path. Keep dependencies owned by their modules; a library or CLI needs no application stack.

Adopt VLK lint and formatting for TypeScript. Omitting, replacing or relaxing them needs a specific interoperability or project justification. Fix root causes and retain the smallest necessary exception.

Use installed vlk-verification for the initial checks and a usable runtime recipe. Keep CLI/CI checks callable and establish evidence of the initial workflow. Use vlk-engineering for implementation, vlk-council for meaningful independent evaluation, and vlk-feedback for concrete VLK adoption problems. If a companion is unavailable, use project criteria directly and report the limit.

For Railway infrastructure, define agreed resources through supported IaC and inspect the plan before an authorized apply. Skill or stack setup does not authorize deployment or external contribution.

## Make guidance discoverable

Use existing records for domain terms, accepted decisions, design principles and verification methods. Keep confirmed policy distinct from proposals; create documents only for concrete content.

Apply **progressive disclosure**: keep immediate decisions in AGENTS.md and reach detailed methods through conditional pointers. Give each pointer **information scent**, wording that states the problem it answers and when to read it. For example, "When a save can race a newer edit, read the asynchronous-state guidance" is more useful than "Read engineering docs."

Completion: the agreed foundation runs with meaningful evidence; future agents can find the owning decisions, applicable skills and verification methods.
