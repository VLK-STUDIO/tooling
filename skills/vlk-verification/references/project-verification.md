# Establish and maintain usable verification

Use this method when agents cannot reliably launch and exercise a workflow, or when the existing verification recipe has drifted from the product. Reuse the project's harness and documentation before generating another tool or skill. A short command recipe can be enough; create a project-local skill only when a recurring workflow needs independent discovery.

## Establish the runnable recipe

Inspect the actual public surface: browser, CLI/TUI, desktop, API or library. Find startup/build commands, readiness, authentication, seed state, driving methods and observable outcomes from source and existing checks. Ask only for prerequisites that cannot be inferred.

Record the details a fresh agent needs, using the project's own names and commands:

- **Launch:** reach a usable initial state, including required migrations or seed data. A listening port or healthy database alone does not establish application readiness.
- **Health check:** confirm the artifact or instance belongs to the run, has the intended build/version and uses the relevant data/port scope and access. A library or short-lived CLI may need a build/configuration check rather than a server. After surprising behavior, check health and restore a known state before continuing.
- **Drive:** use the real user or public consumer path and stable semantic handles. Avoid internal setters or test-only shortcuts that bypass the behavior under review.
- **Evidence:** capture the action, resulting state and relevant side effects. Identify the workflow, fixture, revision and environment. A dry-run name does not prove which effects are skipped; inspect them.
- **Cleanup:** stop the specific resources this run created and clean disposable state, including after failed attempts. Keep retained evidence outside cleanup targets and confirm it survives. A process name does not establish ownership.

For applications, keep one scenario with two drivers. The optional [Node parity example](../examples/parity.mjs) takes fresh sessions for each path. Adapt real controls and structured operations to choices, act and read. Normalize only presentation differences. Supply expected results from the product contract, including denials and recovery. Check independent readback and side effects even when both paths agree. Wire repeatable cases into existing checks and extend them whenever either path gains a choice.

When submission can replace the document or disconnect the caller, arrange an independent observation before acting. A request proves dispatch. Check the destination and read back the intended state to establish completion. If the original callback disappears, reconcile through a fresh session or operation receipt before considering a retry. Never repeat a mutation solely because the reply was lost. Report unresolved effects separately from whether the host returned a result.

When concurrent verification is possible, isolate ports, profiles and data. Otherwise serialize driving an owned instance rather than corrupting another session. Keep necessary credentials and private records out of shared evidence.

Exercise one complete affected workflow using the recipe before calling it usable. Verify startup, health, actual behavior, cleanup and evidence retention. Report unavailable steps or a stand-in environment accurately; an unexercised recipe remains a draft.

## Maintain workflow coverage

Use the existing feature/test index or a compact workflow map when coverage spans multiple entry points. For each relevant workflow, record preconditions, public entry points, actions, observable outcomes and known limitations. A new map is useful only when it prevents missing or duplicate coverage.

On a relevant change or an explicit maintenance audit, compare the recipe with current code and actual behavior. Identify moved entry points, new writers, changed state transitions and unsupported prerequisites. Separate:

- **Documentation drift:** accepted behavior or commands changed; update the recipe from evidence of the intended contract.
- **Harness gap:** useful behavior works but the harness cannot exercise it; repair and rerun the harness.
- **Product regression:** current behavior breaks the accepted contract; report or fix within the task's authorization. Do not rewrite expectations merely to match the failure.
- **Unavailable prerequisite:** the path cannot be reached in this environment; record the attempted route and concrete missing condition.

Scope a feature change to its complete affected workflow. An explicit full verification audit needs coverage of every selected workflow, with gaps visible. Recheck changed recipes on the real target and retain the covered revision and results.

For formal models, inspect correspondence between each modeled action and the implementation's actual atomic steps, bounds and assumptions. A passing stale model does not verify current code. Update from code and intended contract changes, then demonstrate sensitivity with a relevant broken variant. Treat a replayable counterexample as a code finding; an impossible model step requires a model correction. Use [oracle testing](oracle-testing.md) for independent model-based expectations; specialist tools remain optional and require matching guidance.

Completion: the recipe is runnable, covered behavior matches the current accepted contract, retained evidence survives cleanup and unavailable paths remain explicit.

This method adapts pstack's [verification generation](https://github.com/cursor/plugins/blob/e47f6af1606775691aa53350127c70f156b16fd4/pstack/skills/create-verification-skill/SKILL.md) and [maintenance](https://github.com/cursor/plugins/blob/e47f6af1606775691aa53350127c70f156b16fd4/pstack/skills/maintain-verification-skill/SKILL.md), using project-owned records and runtime-independent recipes.
