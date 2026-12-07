# Trace the change's impact

Use this method when changing public behavior, persistence, wire formats, lifecycle ordering, shared primitives or compatibility assumptions. The **blast radius** is the set of consumers and workflows a change can affect, including those outside its immediate diff. Scope the investigation to the changed contract and plausible dependencies.

## Follow contracts beyond callers

Read the diff and current implementation. Identify the externally observable change and the contracts it preserves or replaces. Trace direct callers, then the indirect boundaries a symbol search can miss: serialized fields, stored data, other-language consumers, generated clients, feature flags, teardown timing and downstream effects. Inspect matching installed dependency source/types and local patches where the conclusion depends on them.

Distinguish internal coordinated migrations from public consumer changes. Existing published behavior may need compatibility, versioning or migration decisions; removing an internal legacy path does not establish that external consumers can move together.

## Test the critical assumptions

State the facts that make the change safe. For each, identify its source and a counterexample that would invalidate it. Prefer a focused check at the relevant boundary: a packed consumer, actual library call, controlled lifecycle sequence or observed persisted/wire result. Several assumptions may be needed; do not force the analysis into one convenient fact.

Keep evidence levels distinct: an inference, cited implementation, static argument, executable probe and live observation. A runnable probe is useful when available, but a well-grounded static compatibility or security risk remains actionable. Mark an untested assumption as untested.

Record each material risk as a trigger, affected consumer, consequence and current evidence. Separate confirmed risks, checked-and-cleared concerns and unresolved questions. Avoid fabricated likelihoods or lists of hypothetical problems without a concrete path.

## Close the impact review

Resolve in-scope findings, then verify the integrated change through the affected boundaries. The smallest useful regression should reject the actual failure, not mirror private call order. Keep required project reviews and release authority intact.

Completion: affected contracts and consumers are accounted for; critical safety assumptions have appropriate evidence or explicit limits; remaining risks identify a concrete next action.

This method adapts [blast-radius](https://github.com/cursor/plugins/blob/e47f6af1606775691aa53350127c70f156b16fd4/pstack/skills/blast-radius/SKILL.md), with proportionate scope and evidence suited to each claim.
