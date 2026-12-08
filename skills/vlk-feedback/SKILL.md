---
name: vlk-feedback
description: Turn observed VLK tooling problems or a requested session retrospective into useful issues or proposals. Use vlk-verification for project checks.
---

# Improve VLK tooling

Turn problems with VLK packages or skills into useful reports: defects, unclear instructions, adoption friction or missing shared capabilities. Evidence of the problem is enough to report a defect; proposing a fix or lint rule is optional.

Keep the project's work moving with an in-scope fix or workaround where possible. A locally resolved problem can still deserve a VLK report. Preserve the project's intent and contribution permissions. Use installed vlk-verification for project checks and product review.

## 1. Record what happened

Capture the task, affected tooling, expected result, actual result and impact. Include the command, configuration or guidance passage, plus relevant tool versions or skill revisions.

For a requested review of past sessions, read [session review](references/session-review.md).

Separate what you observed, what the evidence says caused it and what might improve it. Check whether VLK configuration was active or the guidance was read. Inspect or reproduce the failure where it happens. If it is intermittent or cannot be reproduced, say so.

## 2. Find who should fix it

- **VLK package or distribution:** identify the public entry point and configuration.
- **VLK guidance:** identify the instruction and its consequence. Guidance that was missed may need a clearer link or trigger. Guidance that was followed and failed may need rewriting.
- **Missing shared capability:** explain how VLK could prevent, detect or simplify the observed problem for other users.
- **Application, dependency or product decision:** route it to that owner. Propose a VLK change only if you can explain how it would help prevent or detect the problem.

Keep local policies and one-off preferences local. Before proposing a general check, identify the invariant, valid cases, exceptions and likely false positives. Consider better diagnostics, configuration, docs or runtime integration too. Label unsupported generalizations as proposals.

Prioritize impact, confidence and benefit to consumers. Combine incidents with the same cause; keep independent problems separate. A defect need not recur to be worth reporting. No actionable VLK finding is a valid result.

## 3. Prepare the report and check for duplicates

Search open and closed [VLK issues](https://github.com/VLK-STUDIO/tooling/issues) by symptoms, package or skill and related approaches. Read closed decisions. Reuse a covering discussion, but distinguish a confirmed duplicate from a related issue or new regression. If search is unavailable, mark duplicate checking incomplete.

Write a short title and a body with:

- The problem, impact and expected/actual behavior, or the gap and proposed benefit.
- A minimal public reproduction, or a sanitized account and its reproduction limits.
- Versions, revisions, relevant configuration or guidance, and checks actually run.
- Known cause, confidence, workaround, related issues and any proposed improvement.
- Compatibility and false-positive concerns for proposed enforcement.

Use generic examples and public entry points. Replace private code, identifiers, links, records, paths and credentials with minimal synthetic evidence. Keep raw transcripts local. Preserve enough detail to explain the failure.

## 4. Submit within the user's authorization

File or update an issue when the request or existing contribution permission allows it. Otherwise deliver a complete draft. Installing this skill or asking it to find opportunities does not authorize submission.

Done when each finding has evidence, an owner, a duplicate-check result and either an issue URL or a ready-to-submit draft. If submission failed, report the failure and keep the draft.
