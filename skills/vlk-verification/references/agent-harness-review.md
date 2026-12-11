# Review an agent harness

Use this when shared agent instructions, tools, routing, context handling, run limits or verification flow change, or when repeated work shows that they confuse or slow an agent. For a controlled comparison of instruction variants, read [guidance trials](guidance-trials.md).

## Scope the review

Name the project, affected workflows, supported agent hosts and providers, and the model or version where known. State what source code and runtime evidence are available. A prompt or tool description may behave differently across hosts and models; a static review cannot establish what a running agent sees or does.

Inspect only the configuration needed to understand the behavior. Keep credentials, private content and raw user transcripts out of the report. Use existing traces, corrections and failures when available; otherwise label conclusions from code alone as hypotheses.

## Inventory what shapes the run

List the relevant components by owner and entry point:

- Instructions and skills: what loads, when it loads, and what behavior it asks for.
- Tools: which actions are available, what code enforces, what the agent sees on success or failure, and how long-running work completes.
- Routing and collaboration: when work moves to another model or agent, what context is handed over, and whether reviews run on every step or once at completion.
- Context and lifecycle: preloaded content, session resets, compaction, retries, interruptions and resume behavior.
- Resources and completion: effort controls, turn or time limits, spend controls, visible countdowns, partial-work reporting and recovery.
- Product and security boundaries: accepted requirements, permissions, approvals, validation and deterministic checks.

Use a recent, representative sample when there are many traces. Record which host and model each observation covers. Do not infer behavior from a skill name, configuration field or agent self-report alone.

## Separate requirements from model assumptions

Classify each component before changing it:

- **Project contract:** an accepted product requirement, workflow or compatibility constraint. Preserve it unless the task changes that decision.
- **Enforced boundary:** code that checks permissions, validates data, constrains reachable resources, or blocks actions required by policy. Keep the enforcement when agent capability changes; prompts cannot replace it.
- **Host capability:** information or behavior only the runtime can provide, such as actual elapsed time, tool completion, visible state, interruption handling or durable resume. Keep truthful signals and report gaps.
- **Agent-specific setting:** provider, model, effort, delegation, context or tool-selection behavior. Tie it to the host/model and revisit it when either changes.
- **Model-facing procedure:** reminders, fixed steps, repeated checks or reviewers that supply judgment. Treat simplification as a candidate to evaluate, not a conclusion from a model release or another provider's benchmark.
- **Measured limit:** token, time, retry, concurrency or spend values. Keep values tied to the workload and evidence that selected them; change them only from an authorized measurement or a confirmed compatibility requirement.

## Look for friction and missing feedback

Check whether evidence points to repeated planning or verification instructions, rigid stages for open-ended tasks, mandatory delegation or review on routine work, overlapping always-loaded tools, excessive preloaded context, hidden limits, retries that duplicate work, or output that masks truncation, failure or partial completion. Check unattended workflows for a clear way to report a missing file, unavailable service or broken tool.

These are investigation leads, not findings by themselves. Retain a step, tool, review or limit when the project requires it, a security boundary depends on it, or a current measurement shows it helps. Distinguish a completion check against written criteria from a second model judging work at every intermediate step.

## Evaluate a change

For a proposed behavioral change, keep the current version as the baseline and change one cause at a time. Use representative tasks that include both the failure the component addresses and legitimate work it might obstruct. Keep the host, model, task, settings and environment comparable.

Assess completed outcomes, correctness and quality, policy violations, partial or false completion, recovery, repeated calls, human correction, latency and resource cost as they apply. A better average cannot offset a hard security or privacy failure. If the task set, traces or runtime are unavailable, report what should be measured and leave consequential changes unclaimed. Get the project's authorization before using paid live-provider runs or external side effects.

## Report what the evidence supports

For each finding, state the component and owner, its intended purpose or apparent assumption, the host/model and failure it was tuned for when known, supporting observations, confidence and a concrete action: keep, rewrite, simplify, remove, measure or investigate. Separate observed behavior from static inference, identify untested hosts and versions, and link to any evaluation rather than copying raw traces.

Review again when the host or model changes, a repeated failure exposes a mismatch, or a harness change affects a protected workflow. Routine tasks do not need a full harness audit.
