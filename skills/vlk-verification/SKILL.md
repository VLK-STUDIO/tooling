---
name: vlk-verification
description: "Verify delivered workflows, build or repair project checks, or evaluate agent harnesses against their requirements and evidence."
---

# Establish evidence for the claim

Identify the requirement, artifact/state under review and an observation that would disprove the claim. Use project-required checks and the complete affected workflow; a milestone or explicit full audit can require broader coverage.

Choose evidence appropriate to the delivery claim:

- Delivery claims or review handoffs: [evidence contract](references/evidence-contract.md).
- Selecting checks versus human judgment: [evidence methods](references/evidence.md).
- UI states, interaction and visual quality: [product review](references/product-review.md).
- Many inputs or operation histories: [oracle testing](references/oracle-testing.md).
- Quantitative comparisons: [measurement validity](references/measurement-validity.md).
- Missing or stale launch/drive recipes: [project verification](references/project-verification.md).
- Agent instructions, tools, routing or limits: [harness review](references/agent-harness-review.md).
- Instruction experiments: [guidance trials](references/guidance-trials.md).

Automate stable requirements through the project's types, schemas, lint, dependency checks or behavioral tests. Confirm discovery and execution; a green result with no relevant cases supplies no evidence. For a defect, reproduce the original failure and retain a regression. Use a representative wrong outcome when the check's detection ability is uncertain, including valid cases alongside denials.

Use public behavior and actual state as the oracle. A helper, simulated provider, browser fixture and real host establish different boundaries. For judgment, use inspectable artifacts and explicit criteria; specialist skills remain optional and follow their publisher's invocation policy.

Use narrow feedback while a draft is changing; reserve broad suites for a stable delivery candidate. Rerun for relevant changes or unresolved failures, not merely to refresh an unchanged result after report edits. Parallel suites need independent state/ports and adequate shared resources; serialize resource-sensitive runs when contention causes interference.

Report passed, failed and unavailable evidence, with the covered revision and remaining gaps. Keep useful regressions and findings with their owner; close temporary artifacts. Finish when the claim is supported within explicit limits and another agent can find the relevant checks.
