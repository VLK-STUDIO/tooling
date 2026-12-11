---
name: vlk-verification
description: Build or repair project checks, review agent harnesses, and assess delivered workflows. Use at setup, for delivery or product review, and when checks or agent guidance miss defects.
---

# Check that the project works

Use the project's requirements, language, stack and agreed quality criteria. Start with useful checks at setup and extend them as features grow. Review the actual experience of people, product agents and coding agents within the task's scope.

## 1. Decide what would prove or disprove the claim

Choose existing checks and runtime observations that could disprove the current claim. At setup or for an explicit full audit, establish the broader baseline; for a change, include project-required checks and the affected workflow. For each important claim, name the expected result, the requirement behind it, the version and state being checked, and an observation that would show failure. Separate missing coverage from broken or ineffective checks.

A green summary can mean nothing relevant ran. Check test discovery, readiness and the assertions. For delivery claims or review handoffs, read [evidence contract](references/evidence-contract.md).

Choose the references that answer the current question:

- Which checks or human judgments fit: [evidence methods](references/evidence.md).
- UI states, complete flows, visual review and review cleanup: [product review](references/product-review.md).
- Many inputs or operation histories: [oracle testing](references/oracle-testing.md). Derive expected results from the contract, independently of the production algorithm.
- Speed, latency, cost, regressions or evaluation comparisons: [measurement validity](references/measurement-validity.md).
- Missing or stale instructions for launching and exercising the app: [project verification](references/project-verification.md).
- Shared agent instructions, tools, routing, context handling or run limits: [agent harness review](references/agent-harness-review.md).

## 2. Make the check useful

Fix justified gaps in local checks for stable requirements that can be checked reliably. Reuse lint, types, schemas, behavior tests, dependency checks or a focused script. Use VLK lint and formatting for TypeScript; departures need a specific reason and the smallest necessary exception.

Exercise public behavior with concrete inputs. For a bug, show the original failure before trusting the fix. When detection itself is uncertain, try a known wrong outcome or controlled fault and confirm the check rejects it. A small reproduction can be enough.

Make routine checks easy to find and run through CLI and CI. Keep runtime evidence focused: interactions, API/CLI results, traces, controlled data or consumer fixtures. State what each observation proves.

For design or other judgment calls, record the intended experience, criteria and reviewable artifacts. Select relevant specialists through skills.sh and their publisher commands under project constraints. Use installed vlk-council when independent perspectives would improve the review.

## 3. Fix, rerun and report

Resolve findings and rerun the affected checks. Report what passed, what failed, what could not run and what remains untested. Name the boundary exercised: a helper test, browser fixture, real host and deployment prove different things.

Keep confirmed decisions and invariants in existing records, with their source, reason and scope. Label hypotheses as unconfirmed. Repair stale checks and discovery links before adding copies. Keep useful fixtures and findings; close owned temporary artifacts and retire their links.

For guidance experiments or repeated failures that suggest changing instructions, read [guidance trials](references/guidance-trials.md). Use installed vlk-feedback for VLK problems or shared improvements. If unavailable, keep the finding and its evidence for later reporting.

Done when current evidence supports the reported result, gaps are fixed or accounted for, and another agent can find and rerun the useful checks.
