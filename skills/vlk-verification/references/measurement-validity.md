# Validate the measurement

Use this method for performance, latency, resource cost or evaluation comparisons that influence a decision. A number needs a workload, unit, method and demonstrated connection to the claimed outcome. A requested ballpark can use limited sampling if its uncertainty is explicit; it cannot establish a comparative winner.

## Establish the claim before measuring

State the decision and result that would change it. Choose a representative dataset, history, concurrency and environment. Inspect the harness: what it times or counts, excluded work, setup/warmup and expected output. Confirm the intended implementation and revision actually run.

Compare like conditions: production/debug modes, versions, data, configuration, cache state, connection pools and machine load. Interleave or randomize sides when drift or warmup can favor one. If meaningful settings differ, describe a configuration comparison; do not imply an intrinsic implementation advantage. Untested tuning limits an adoption recommendation.

## Reject misleading results

- **Work and correctness:** verify that the intended requests, rows, bytes or evaluated tasks completed inside the measured region. Count failures, timeouts, retries and dropped cases. Fast errors, cached work and unconsumed lazy results can look like speedups.
- **Limiting mechanism:** use a separate profile, counters or traces where needed to identify the resource or code path bounding the result. The load generator can be the bottleneck. Instrumentation overhead belongs outside reported timing unless it is part of the workload.
- **Plausibility:** compare the result with relevant bandwidth, CPU or component-time limits. Removing a small fraction of total work cannot remove most of the end-to-end wait; an impossible gain suggests a measurement defect.
- **Repeatability:** sample enough to assess variability and report the distribution or spread. A difference within observed noise is inconclusive. Select statistical methods from the question and harness; no fixed run count establishes significance by itself.
- **Relevance:** measure the complete path the consumer experiences alongside a microbenchmark. For perceived latency, observe responsiveness and workflow interruption as well as elapsed computation.

For agent or AI evaluations, separate task correctness from stylistic judgment. Check case selection, actual guidance access and whether every assigned run completed the task. Track hard failures independently; a favorable aggregate score cannot offset privacy or authorization failures. Read [guidance trials](guidance-trials.md) for controlled instruction comparisons.

For coding interactions, distinguish time to the first useful runnable draft from time to verified delivery. Count repeated checks, failures, tool/setup waits and human decision gaps separately. A faster draft with more corrective work is not necessarily a faster delivery; command durations alone cannot explain the entire interaction.

## Report the supported conclusion

Give the outcome as improved, regressed, no measurable difference or inconclusive, with the unit, workload, revisions, sample, spread and known limiting mechanism. Link detailed runs rather than overloading the summary. State unavailable checks and alternative explanations; neither a plausible story nor a single good run establishes a general improvement.

Completion: the number represents correct completed work under understood conditions, and the evidence supports the stated decision within its limits.

This method adapts [benchmark-checklist](https://github.com/cursor/plugins/blob/e47f6af1606775691aa53350127c70f156b16fd4/pstack/skills/benchmark-checklist/SKILL.md) and [explain-the-number](https://github.com/cursor/plugins/blob/e47f6af1606775691aa53350127c70f156b16fd4/pstack/skills/principle-explain-the-number/SKILL.md), without universal sample counts or platform-specific commands.
