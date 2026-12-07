# Select model-based evidence

Use independent model-based property testing when a public promise spans many inputs or operation sequences: ordering, retries, state transitions, synchronization, limits or recovery. Ordinary examples and integration/browser checks can remain the most useful evidence for other claims.

A model computes expected behavior independently of production's algorithm. Generated histories exercise combinations; constructed histories reach important boundaries reliably. Compare the model with observable production results. Reduce and retain a failure so another agent can reproduce it. Deliberate faults or mutation testing evaluate what the checks miss.

Expected behavior comes from the adopting project's contract and decisions. Production output is evidence about current behavior, not automatic authority for a new law. Separate an implementation defect, inconsistent sources, untested behavior and an undecided requirement. Resolve new guarantees under the project's policy before enforcing them.

## TanStack Oracles integration

[TanStack Oracles](https://tanstack.com/oracles/latest) packages the method and a gap check. Its [publisher exploration skill](https://github.com/TanStack/oracles/blob/main/packages/oracles/skills/oracles-explore/SKILL.md) is an entry to the workflow; use the installed package's matching skills/docs for actual design, setup and review. Keep publisher instructions upstream rather than copy them into this collection.

Inspect the project's current release, peer dependencies, test runner, TypeScript, lint and package-manager policy before integration. Preserve accepted tooling and exact compatible dependencies. An experimental package or a latest-install suggestion does not authorize changing the project's stack or weakening checks. Record unavailable upstream lint/host support explicitly.

Make oracle files discoverable and typechecked. If they have a separate runner configuration, verify that the intended command and CI invoke it. Run Oracles through its matching supported gap-check workflow. Completion of the command, passing laws and a report with no unresolved gaps are different facts; inspect the actual result and the project's acceptance policy.

For a surviving mutation, investigate the reachable behavior and the law/observation it challenges. A healthy temporary database or sampled history cannot establish that an error path is unreachable. Exercise a concrete counterexample before labeling dead or redundant behavior. Preserve meaningful defensive code and fast paths unless the actual contract and evidence justify a change.

Record owned boundaries, generated dimensions, constructed cases, calibrations, reproducible failures and limits. Model/store tests do not establish HTTP authorization, live provider quality, browser behavior, concurrency or deployment recovery outside the exercised boundary. Required project reviews remain required.

Completion: adopted laws have independent executable expectations, useful failure detection and reproducible current results; integration and coverage limits are explicit.
