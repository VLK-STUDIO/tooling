---
name: vlk-verification
description: Build, repair or maintain project checks and runtime evidence. Use at setup, when checks miss defects, for delivery or product review, or when verification has drifted from the application.
license: |
  MIT License

  Copyright (c) 2026 VLK Studio
  Copyright (c) 2026 Lauren Tan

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

# Verify project outcomes

Use the adopting project's requirements, vocabulary, stack and accepted quality criteria. Establish useful evidence at startup and extend it with meaningful features. Evaluate human use, agent use and coding-agent DX; review and refine actual output for the agreed scope.

## Identify the claim and its observation

Exercise existing commands, CI and runtime access first. Separate missing coverage from a check that runs ineffectively. For each material claim, identify the expected outcome, authoritative criterion, observation that could reject it and artifact/state being evaluated.

Read [evidence contract](references/evidence-contract.md) for delivery claims or review handoffs. Guard against **vacuous passes**: success because no relevant cases or assertions ran. Confirm discovery, readiness and the actual assertions before trusting a green summary.

Select the method from the claim:

- Choose executable checks and contextual judgment with [evidence methods](references/evidence.md).
- For UI states, complete affected flows, visual review and artifact closure, read [product review](references/product-review.md).
- For many inputs or operation histories, read [oracle testing](references/oracle-testing.md). An **independent oracle** derives expectations from the contract rather than production's algorithm.
- For a speedup, regression, latency, cost or evaluation comparison, read [measurement validity](references/measurement-validity.md).
- When agents lack a usable launch/drive recipe, or recipes have drifted, read [project verification](references/project-verification.md).

Completion: material claims have useful evidence methods, with ineffective checks and missing coverage identified separately.

## Implement or repair the evidence

Autonomously strengthen justified local checks for stable, reliably checkable requirements. Reuse native lint, types, schemas, behavioral tests, dependency checks or a focused script. For TypeScript, use VLK lint and formatting defaults; departures need specific justification and the smallest necessary exception.

Drive public behavior with concrete inputs. Use a **negative control**, a representative wrong outcome or controlled fault, when the check's ability to detect failure matters. For a bug, demonstrate the original failure before relying on the fix. A practical reproduction can be more useful than an expensive new harness.

Make routine checks discoverable through CLI and CI. Provide bounded, actionable runtime observations: actual interactions, API/CLI results, traces, controlled data or consumer fixtures. Explain what each method proves.

For contextual judgment, record the intended experience, criteria and inspectable artifacts. Select relevant specialists through skills.sh and their publisher commands under project constraints. Use installed vlk-council when independent perspectives materially improve the assessment.

Completion: the relevant methods run, detect meaningful failures and expose enough evidence to assess the targeted workflow.

## Review, maintain and report

Resolve weaknesses against the criteria, then rerun affected evidence. Keep verified success, failure, unavailable prerequisites and untested claims distinct. A helper test, browser fixture, real host and deployment establish different properties; report the boundary actually exercised.

Retain confirmed invariants and decisions with source, reason and scope in existing project records. Keep hypotheses and generalizations visibly unconfirmed. Repair stale checks or discovery pointers before adding copies. Retain permanent fixtures and findings; close owned temporary artifacts and retire their links.

For explicit guidance experiments or repeated failures suggesting a guidance change, read [guidance trials](references/guidance-trials.md). Use installed vlk-feedback for VLK problems and shared opportunities; if unavailable, retain a concise evidence-backed finding for later reporting.

Completion: current evidence supports the reported outcome, verification gaps are closed or accounted for, and future agents can find and rerun the useful methods.
