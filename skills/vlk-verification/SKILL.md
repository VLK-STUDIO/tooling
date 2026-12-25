---
name: vlk-verification
description: "Verify delivered workflows, build or repair project checks, or evaluate agent harnesses against their requirements and evidence."
---

# Show that it works

Name what you claim and what would prove it wrong. Then exercise the whole affected workflow as its user would. For a small correction, check the affected output, run the project's required checks and stop.

- Confirm the intended cases ran. Try a plausible wrong result and see the check fail. Expected results come from the requirement, not from the code under test.
- For a bug, reproduce the failure first and keep it as a regression test.
- For a product capability, run the same task as a person and as an agent. Driving the screen tests the person's path only.
- For a public API, SDK or package, run the documented example from a separate project through public entry points. Include one realistic failure and the recovery from it.
- For personal data, export and delete an invented person, then look for what remains.
- For speed or cost, state the workload, spread and failures. Compare like with like, and call a difference within the noise inconclusive.

Read further when needed:

- Nobody can reliably start or drive the app → [project verification](references/project-verification.md).
- Screens, motion or interaction → [product review](references/product-review.md).
- Agent instructions, skills or tools → [guidance trials](references/guidance-trials.md).

Match the effort to the risk. Rerun broad checks after a relevant change, not after a report edit. When the last round found nothing a user could reach, stop.

Report what you ran, what you saw, what failed and what you did not test. Say whether you used a simulated service or the real one.
