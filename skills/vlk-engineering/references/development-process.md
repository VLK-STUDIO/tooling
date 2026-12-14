# Take a consequential change to handoff

Use this reference for features, consequential decisions or work spanning sessions. Keep accepted requirements, proposals and deferred work distinguishable. A small understood change needs no extra artifact or specialist.

Settle decisions that could invalidate implementation: the intended complete workflow, owning capability, public contract, permissions, state transitions and recovery. For each capability the change adds or alters, write one acceptance scenario for [both people and agents](agent-interfaces.md). Name each entry point and the observable result both must produce. Expected behavior comes from the product contract. Use [problem framing](problem-framing.md) for ambiguity, [change impact](change-impact.md) for indirect consumers and [asynchronous state](asynchronous-state.md) for races or durable work.

## Get useful feedback before expensive refinement

When interaction or behavior remains uncertain, build the smallest runnable draft with realistic content and safe fixtures. Inspect the ordinary flow and actual appearance early, using focused feedback needed to make it work. Resolve consequential product choices with the user while they can still change the direction cheaply; settled requirements need no additional approval ritual. Use [product craft](product-craft.md) or [AI-native experiences](ai-native-experiences.md) for the actual unresolved question.

Once direction and behavior are stable, complete code cleanup, edge-case regressions and the relevant full checks. Keep authorization, privacy and controls needed before real side effects in place throughout. A draft is reviewable progress, not a readiness claim.

Use existing checks and inspect actual state/effects at the affected boundary. Retain a regression for a demonstrated defect. When successive fixes fail the same check, test their shared premise:

1. Name the assumption.
2. Identify an observation that would differ if it were false.
3. Make that observation and revise the explanation.

For example, after a retry shows two receipts, compare operation IDs and stored effects before changing retry timing. One write with two rendered rows points to display state. Two writes require tracing request identity through persistence. Preserve the failing observation as a regression. Change an expectation only when independent evidence establishes a different contract.

Check the finished integrated workflow against its criteria. Verify earlier when a later operation depends on the result's correctness or safety. Add independent review only when it can settle a material uncertainty and is authorized. Agreement is not evidence of correctness.

Put each lesson with its owner: code, check, tooling or contextual decision. Keep reusable evidence and close temporary artifacts. Hand off the resulting behavior, actual checks, covered boundaries, unresolved findings and next authorized action. Finish when the result is reviewable or resumable without reconstructing the conversation.

Premise testing adapts [attack-the-premise](https://github.com/cursor/plugins/blob/e47f6af1606775691aa53350127c70f156b16fd4/pstack/skills/principle-attack-the-premise/SKILL.md).
