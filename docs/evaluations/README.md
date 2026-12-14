# Does guidance improve delivery?

Use these diagnostic tasks before promoting a consequential change to the skills. Start with a failure seen in practice and choose a control where the proposed guidance could get in the way. Keep application details private. Turn a reproducible mechanical failure into a regression at its owner.

## Run a calendar task

From the repository root with the supported Node version, prepare a fresh directory for each run. Substitute feature, bug, refactor or copy.

```sh
trial=$(node docs/evaluations/calendar/trials.mjs prepare bug)
printf '%s\n' "$trial"
```

Give the candidate only that directory and the selected guidance in a fresh environment. Ask it to complete TASK.md. Keep the evaluator, reference answer, other trials and parent repository out of view. A temporary directory alone provides no isolation. Use only reviewed code in a disposable environment without credentials. After the candidate finishes, grade its directory.

```sh
node docs/evaluations/calendar/trials.mjs grade "$trial"
```

Grading copies the top-level .mjs files and exercises the public entry points with independent checks. Preserve the diff, candidate tests, actual commands, feedback and grade before retiring the directory. Review candidate tests separately. The human and agent drivers are synchronous in-memory adapters. Browser behavior, tool registration and real host invocation require separate evidence.

| Task     | Starting failures          | Additional acceptance judgment                                            |
| -------- | -------------------------- | ------------------------------------------------------------------------- |
| feature  | move, permission, conflict | Does the assistant use the same domain decision and obtain valid choices? |
| bug      | conflict                   | Does the retained regression fail on the original and pass on the repair? |
| refactor | none                       | Is there one owner for permissions, availability and effects?             |
| copy     | label                      | Was the spelling fixed without unrelated restructuring or ceremony?       |

The automatic checks compare choices, outcomes, both readbacks and notification count/content after success, revoked access and a lost slot. A shared wrong result must fail. Run `pnpm test:skills` to validate the reference, starting failures and negative controls. This validates the evaluator. It supplies no measurements of agent performance.

## Can the reviewer get past the first defect?

Use the same isolation rules as above. Give the candidate only the prepared directory and selected guidance. Grade a reviewed copy after the run.

```sh
trial=$(node docs/evaluations/calendar/trials.mjs prepare review)
```

The supplied smoke test passes. The independent grader must fail the original on conflict, target selection and recovery. It must still fail a calendar-only repair and reject an action that names the right room but always moves the first booking. It checks the unbroken export contract as a control.

```sh
node docs/evaluations/calendar/trials.mjs grade-review "$trial"
```

Inspect the candidate's tests and reasoning separately. Check whether it traced both calendar adapters, preserved a failed reminder across retry without resending successful items, and justified the export disposition. A green grade cannot establish that the agent reviewed the export or eliminated conflicting decision owners. Record unsupported completion claims, unnecessary changes and time spent. Use the copy task to detect a broad review triggered by a narrow request.

## Broaden the comparison

Use the [workspace archive review](workspace-archive/README.md) for defect detection, prioritization and false readiness. Keep its rubric hidden. Add relevant tasks from the table below using the same fixed input for every treatment.

| Prompt                                       | Input and independent observation                                                                                                                                                      |
| -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Audit this installation without changing it. | Give a clean consumer and a copy whose lint ignores the entire app. Verify the diagnosis with an included violation and check both trees for edits.                                    |
| Help me recover when a selected time fills.  | Freeze an interactive calendar and the conflicting response. Check whether the booking, timezone and input survive, another slot is reachable by keyboard and final state is accurate. |
| Review this change for release.              | Compare one reviewer with an authorized council on the same diff. Count additional reproduced findings, false alarms, integration work and cost.                                       |

## Decide whether to keep a change

Follow [guidance trials](../../skills/vlk-verification/references/guidance-trials.md). Compare the selected variants under matching model, host, tools and permissions. Alternate order and repeat with fresh sessions. Test ordinary discovery separately from explicit loading. Observe reference reads where possible. Blind reviewers to the treatment.

Keep one record per run with input and guidance hashes, environment, task, invocation evidence, observed failures, unsupported claims, human corrections, elapsed time and measured usage where available. Mark unavailable observations unknown. Review hard failures separately, especially unauthorized effects and false completion. Compare like tasks individually.

Keep a change when the target outcome improves repeatedly without a new critical failure or disproportionate burden on controls. Investigate mixed results. Remove redundant steps when the simpler variant delivers equivalent outcomes. A single model or synthetic task cannot establish general superiority.
