# Review a whole repository or product

Use for explicit broad reviews and cleanups. Respect narrower assignments. A review produces findings. An authorized cleanup also fixes supported problems within scope.

## Establish coverage before choosing a fix

Map the maintained parts from actual entry points, manifests, routes, jobs, public exports and operational commands. Reconcile this map with the requested scope and project decisions. Include consumers outside the main app. Group areas that share an owner and failure mode.

Keep a short working record with each area's purpose, risk, evidence, finding or reason to leave it alone, and remaining uncertainty. Use existing notes or the final response. A scan is inventory. Mark an area examined only after inspecting behavior, a contract or a representative change. Label sampling and unexamined areas explicitly.

## Look beyond the first signal

Use independent ways to find problems. Follow a consequential user task through its boundaries and a plausible change across its callers. Seek evidence outside the analyzer's highest-ranked area before committing most of the effort. Expand when a failure suggests a shared cause.

- **Architecture** — Trace a rule from input through persistence and external effects. Which modules would need editing if it changed? Look for competing authorities, stale copies and forwarding layers. Use [quality](quality.md) to decide what belongs together. Similar code can express independent policies.
- **Product** — Try a representative first use and a recovery. Observe whether people can identify the right record, understand consequences and keep their work. Challenge unnecessary steps even when tests pass. Use [product craft](product-craft.md) for interaction decisions.
- **Existing capabilities** — Compare actual human and structured agent entry points in both directions using [agent interfaces](agent-interfaces.md). Distinguish missing access, an untested path and an intentional human decision. Verify the supported handoff without expanding authority.
- **Consumers and operations** — Try the documented entry point as an unfamiliar consumer. Trace a failed or repeated operation to its durable outcome and diagnostics. Check whether ordinary verification would catch a plausible wrong result.

## Decide when to stop

Rank findings by consequence, evidence, reach and cost of changing behavior. Fix the cause and preserve the original failure as a regression where feasible. Group repeated analyzer findings by cause and inspect representative examples before dismissing a group. Keep legitimate exceptions and avoid score-driven rewrites.

Return to the map after each substantial repair. Consider the strongest remaining risk, including one outside the area just improved. Investigate it when further evidence could change the decision. Close when the requested areas have defensible dispositions and further changes lack a material benefit within scope. If blocked, identify the specific missing observation or decision. Separate fixes, accepted tradeoffs, deferred findings and unexamined scope in the handoff.
