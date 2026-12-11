# Take a change from request to handoff

Use this process for features, high-impact changes or work spanning sessions. Follow the project's records and accepted decisions. Keep the process proportionate: a small change needs no new document or specialist at every step.

## 1. State the outcome

Who needs this, what are they trying to do, and what fails or gets in their way today? Separate agreed requirements from proposals, old records and deferred work. For ambiguous or unfamiliar problems, read [problem framing](problem-framing.md).

Name the smallest complete useful workflow and what would show it failing. Consider people, product agents and coding agents. Cover security/privacy, accessibility, usability, AI usefulness and recovery where they apply; give a concrete reason when a relevant concern does not apply.

Ask only when the answer changes behavior, permission or the next step. Recommend an answer and explain what would change your recommendation. Reuse settled decisions and continue independent work while waiting.

Before designing, make the scope, accepted choices and important unknowns clear.

## 2. Settle the risky design choices

Choose which capability owns the behavior and its public contract before connecting interfaces. Define inputs, permissions, state transitions, outcomes and recovery. Use schemas. For indirect consumers, persistence or lifecycle assumptions, read [change impact](change-impact.md).

When the interaction or architecture is unsettled, compare credible alternatives on the same task, content and failure states. Check ownership, replacement cost and failure behavior. Existing technology may be the best choice. Use [product craft](product-craft.md) or [AI-native experiences](ai-native-experiences.md) when they answer the question. The user owns product preferences.

Define expected behavior independently of the implementation. Test security and external effects where they actually run. Base numerical budgets on agreed needs or measurements; keep provisional targets labeled as proposals.

Before implementation, know the contract and how you will check it.

## 3. Build and investigate failures

Use the authorized environment and disposable state where appropriate. Share validation, permission checks and accurate outcomes across interfaces. Read matching installed APIs before fragile integrations. For stale results, retries or cancellation, read [asynchronous state](asynchronous-state.md).

Run useful existing checks and fix demonstrated gaps. For a bug, show the original failure before trusting the fix. Inspect resulting state and effects as well as return values. Handle valid states where they occur; trace impossible states back to their producer.

If repeated fixes fail the same check, **test the premise** before patching again:

1. State the assumption the fixes share.
2. Find an observation that would differ if it were false.
3. Make that observation and revise the explanation from the result.

Keep a rerunnable probe when it makes diagnosis or future checks easier.

Exercise success and the denied, failed, interrupted or recovery paths the change can affect. Check which inputs, files and boundaries the tests reached. Report missing prerequisites and distinguish helper, fixture, live-host and deployment evidence.

## 4. Review and explain the result

Review the integrated change against intent, security, experience and maintainability. Use independent review when useful and authorized, with a fixed artifact and criteria. Agreement is not proof. Fix findings and rerun affected checks.

Put each lesson with its owner: code, checks, tooling, product decisions or local preferences. Prefer a code or model change that prevents a recurring failure. Keep the source, reason and scope of judgment decisions.

Lead the handoff with the problem and resulting behavior. Link the artifacts, report checks run and remaining limits, and explain recovery implications. Group status by user outcome and highlight what changed. Keep supporting detail available in existing records.

Retain or close owned artifacts and identify the next authorized action. Done when someone can review or resume the work without reconstructing the conversation.

Premise testing adapts [attack-the-premise](https://github.com/cursor/plugins/blob/e47f6af1606775691aa53350127c70f156b16fd4/pstack/skills/principle-attack-the-premise/SKILL.md). VLK keeps diagnosis within the authorized task.
