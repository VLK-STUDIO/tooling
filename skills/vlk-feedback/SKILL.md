---
name: vlk-feedback
description: Build or improve a project's feedback system and verify product-quality claims. Use at project setup, when feedback misses defects, or when a delivered workflow needs state, interaction, and visual evidence.
---

# Build useful feedback

Establish a working baseline at startup and expand it alongside meaningful features. Use the adopting project's requirements, vocabulary, stack, and accepted quality criteria. The system must help agents identify weaknesses and refine actual output toward excellence for the agreed scope.

## Identify claims and missing evidence

Inspect the current commands, CI, runtime access, tests, diagnostics, and project guidance. Exercise existing feedback first: a declared check that never runs or silently checks nothing is a gap to fix.

For the important workflows, record the outcome to evaluate, its acceptance criteria, the observation or check, and what failure should look like. Include people using the product, agents using it, and coding agents maintaining it. Public discovery and AI capabilities add their own claims when applicable.

Read [evidence methods](references/evidence.md) to select appropriate signals. Stable invariants belong in executable checks. Contextual judgment needs explicit criteria and inspectable artifacts; many qualities need both.

For UI delivery or product review, read [product review](references/product-review.md). It identifies the rendered states, selects relevant publisher-maintained craft passes, and closes the review's evidence and artifact lifecycle. Scope a feature to its complete affected workflow; broaden coverage for a milestone or explicit app review.

Completion: important claims have useful evidence methods, and missing coverage is distinguished from checks that are already present but ineffective.

## Implement the baseline or improvement

Autonomously add justified local checks for clear, reliably checkable requirements. Choose the appropriate mechanism: native lint, types, schemas, behavioral tests, dependency checks, or a targeted script. Reuse existing mechanisms where they express the invariant. Explain what each added check proves and choose cases that exercise behavior through public boundaries.

For TypeScript, use VLK lint and formatting defaults. Departures require specific justification and the smallest necessary exception. Fix root causes; keep checks demanding and diagnostics useful.

Make routine checks runnable through discoverable CLI commands and CI. Provide relevant runtime observations: browser interactions, API/CLI exercises, controlled data, traces, or consumer fixtures. Keep outputs actionable, bounded, and suitable for the project's agent observations.

For judgment, record the intended experience, review criteria and inspectable evidence. Select the specialist skill that answers the actual question through skills.sh; inspect its listing and install a missing relevant skill using the published CLI command under the project's installation constraints. Use installed `vlk-council` when independent evaluation or competing directions would materially improve the assessment.

Completion: the checks and observation methods run, expose relevant failures, and give an agent enough information to evaluate the targeted workflow.

## Verify and retain the learning

Exercise meaningful successful and failing cases. For a bug, establish that the signal detects the original failure before relying on the fix. Check the actual adapter or consumer boundary when the claim depends on it.

Review the delivered result against the criteria and address identified weaknesses. Record exceptional trade-offs against actual constraints; the task's size is not a reason to lower output quality. Report commands, results, artifacts, and precisely what remains unverified.

Preserve confirmed invariants and design decisions in the project's records, with a source, reason and applicable scope. Keep inferred policy and proposed generalizations visibly unconfirmed. Repair an ineffective check or discovery pointer before adding another copy. Close owned temporary artifacts and their documentation links; retain the permanent fixtures and findings needed to reproduce the evidence.

Read [tooling proposals](references/tooling-proposals.md) when a local improvement could belong in the shared VLK suite.

Completion: current evidence supports the reported outcome, the feedback gap is closed or explicitly accounted for, and future agents can discover the improved method.
