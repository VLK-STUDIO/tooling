---
name: vlk-verification
description: "Verify delivered workflows, build or repair project checks, or evaluate agent harnesses against their requirements and evidence."
---

# Establish evidence for the claim

Identify the requirement, artifact/state under review and an observation that would disprove the claim. Use project-required checks and the complete affected workflow; a milestone or explicit full audit can require broader coverage.

For each changed product capability, verify the same task through the human interface and a discoverable structured agent operation. Report any missing or untested path. Screen automation covers the human interface only.

For a local correction with unchanged behavior, verify the affected output and run required project checks. Expand coverage when the change or a failure warrants it.

For a changed public API, SDK or integration, run the documented example from a separate consumer using public entries and explicit fixtures. Type-check it where applicable. Observe a useful result, trigger a realistic failure, verify the diagnostic and retry after correction. For missing required configuration, check that validation precedes external calls and reveals no secrets. Keep existing public consumer tests intact and distinguish them from tests coupled to private wiring.

Choose evidence appropriate to the delivery claim:

- Broad audit or cleanup → [coverage and scope](references/evidence-contract.md#check-review-coverage).
- Delivery claims or review handoffs: [evidence contract](references/evidence-contract.md).
- Selecting checks versus human judgment: [evidence methods](references/evidence.md).
- UI states, interaction and visual quality: [product review](references/product-review.md).
- Many inputs or operation histories: [oracle testing](references/oracle-testing.md).
- Quantitative comparisons: [measurement validity](references/measurement-validity.md).
- Missing or stale launch/drive recipes: [project verification](references/project-verification.md).
- Agent instructions, tools, routing or limits: [harness review](references/agent-harness-review.md).
- Instruction experiments: [guidance trials](references/guidance-trials.md).

Confirm the intended cases ran. For a bug, reproduce the failure and keep a regression. If detection is uncertain, try a plausible wrong result alongside a valid case. Preserve the original criterion when repairing checks.

Run resource-intensive suites separately when contention can distort results. Reuse earlier evidence only when subsequent changes preserve the tested boundary.

Report the revision, observed outcomes, failures and untested boundaries. Distinguish fixtures, public consumers and live hosts. Keep reusable evidence with its owner and close temporary resources.
