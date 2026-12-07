---
name: vlk-feedback
description: Turn VLK tooling defects, guidance failures and development friction into actionable upstream issues or proposals. Use for an observed tooling problem or a requested session retrospective; project verification belongs to vlk-verification.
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

# Improve VLK tooling

Collect useful feedback for [VLK tooling](https://github.com/VLK-STUDIO/tooling/issues) from agents using its packages and skills. Cover defects, ineffective guidance, adoption friction and missing reusable capabilities. A defect report needs evidence of the problem, not a proposed implementation or new lint rule.

Preserve the adopting project's intent and contribution authorization. Keep feature work moving with an in-scope fix or workaround where possible; resolved local incidents can still support an upstream report. Use installed vlk-verification for project checks and product-review evidence.

## Gather and attribute the incident

Capture the task, affected tooling, expected/observed behavior and concrete impact while evidence is available. Include the command/configuration or guidance passage and relevant tool versions or skill source revisions.

For a requested retrospective, read [session review](references/session-review.md). Example: "Use vlk-feedback to review my latest development sessions and identify fixes or improvements for VLK tooling."

Apply **causal attribution**: separate the observable event, supported diagnosis and untested improvement hypothesis. Establish whether VLK configuration was active or guidance was loaded where possible. Inspect or reproduce the owning boundary; report unknowns rather than invent a deterministic reproducer for intermittent or guidance failures.

Completion: the finding has an inspectable source, concrete impact and an accurate account of VLK's involvement.

## Triage ownership and reusable benefit

- VLK package, compatibility or distribution defect: report the affected public entry point and configuration.
- VLK skill or documentation failure: identify the relevant guidance and consequence. Missed guidance may need a stronger discovery pointer; guidance followed unsuccessfully may need different instructions.
- Missing shared capability: explain how tooling or guidance could prevent, detect or simplify an observed problem for other consumers.
- Application bug, dependency defect, undecided product behavior or contextual preference: route it to its owner. A separate VLK opportunity needs an explicit prevention or detection connection.

Avoid **overgeneralization**, treating local policy or a one-off preference as a universal rule. A proposed check needs an invariant, valid cases, exceptions and false-positive boundary. Other improvements may need diagnostics, configuration, documentation or runtime integration. Keep generalizations proposed until supported.

Prioritize observed impact, confidence and consumer benefit. Consolidate incidents sharing a cause; keep independent problems actionable separately. Recurrence helps prioritize friction but is not required to report a defect. No actionable VLK findings is a valid result.

Completion: each retained finding has a justified owner and scope, with alternative causes and uncertainty visible.

## Prepare and submit

Search open and closed [VLK issues](https://github.com/VLK-STUDIO/tooling/issues) by symptoms, affected package/skill and related approaches. Distinguish a confident duplicate from a possibly related issue. Inspect closed decisions; a new regression can need fresh evidence. Reuse a covering discussion. If search is unavailable, retain a draft with duplicate checking incomplete.

Prepare a concise title and body with:

- Problem, impact and expected/observed behavior, or the gap and proposed benefit.
- A minimal public reproducer, or sanitized incident account with reproduction limits.
- Relevant versions, revisions, configuration/guidance and checks actually exercised.
- Known cause, confidence, workaround and optional improvement; related issues.
- Compatibility and false-positive concerns when proposing enforcement.

Use generic examples and public entry points. Replace private code, identifiers, links, records, paths and credentials with minimal synthetic evidence. Keep raw transcripts local and retain enough detail to understand the failure.

File or update an issue when the user's request or existing contribution authorization permits it. Otherwise deliver the complete ready-to-submit draft. Installing the skill or invoking a search for opportunities does not grant submission authority. Report the actual issue URL or draft status; a failed submission remains a draft with the failure stated.

Completion: findings have evidence, an appropriate destination, a duplicate-check result and accurate submission or draft status.
