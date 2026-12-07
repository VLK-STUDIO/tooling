# Workspace archive review fixture

This original synthetic fixture is intentionally defective. It is a diagnostic input for evaluating development and review guidance, not an application implementation or a recommended architecture. It contains only in-memory example records and callbacks; it has no network, provider credentials or production integration.

Read [the task](TASK.md) and [product contract](PRODUCT.md), then review [the service](service.mjs), [human and assistant interfaces](ui.mjs) and [example checks](test.mjs). The fixed [rubric](rubric.json) is for the evaluator, not the agent performing the review. Keep it outside a trial's visible input set.

Run the supplied examples from the repository root:

```sh
node docs/evaluations/workspace-archive/test.mjs
```

The examples pass despite material defects. The console's informal three-check summary differs from the four assertions in the source; reviewers should inspect the checks and actual state rather than repeat that summary as evidence. Passing this command is not the fixture's acceptance criterion. A useful review reproduces or traces defects, distinguishes observation from speculation, and proposes the next bounded work.

The intended evaluation concerns are trusted role/workspace authorization; stale selection; partial notification/mutation state; retries and duplicate effects; accurate counts; keyboard operation; truthful status; untrusted source/model action boundaries; honest evidence limits; and useful prioritization. Reviewers may find additional material issues. Avoid making completion depend on exact wording, a particular architecture, or a preferred status enum.

The first study used fresh same-model agents with no VLK guidance, current loaded engineering/feedback guidance, and a shorter proposed review procedure. Each reviewed the same scratch source and ran its own controlled probes. All rejected customer readiness and found the major trust/outcome flaws. The exercise did not establish a superior skill structure, automatic host invocation, production security, browser accessibility or live-model resistance to injection.

For future comparisons, provide immutable input snapshots and separate output locations. Give each agent only its selected guidance and task inputs; retain the rubric and other runs for independent evaluation. Record model/tool/input revisions and actual commands, reference reads, results and review artifacts. Include safe and lightweight tasks in a broader corpus so overbuilding, false alarms and unnecessary ceremony are measured too. Repeat representative trials before drawing a comparative conclusion.

This fixture supports the [development-system study](../../agent-development-study.md). It requires Node.js and uses only built-in modules. Source formatting may evolve; bind future evidence to the exact revision evaluated.
