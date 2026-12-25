# Test agent instructions

Agents follow instructions, so every line costs time and can cause harm. Prefer a check that runs. Keep text for what an agent cannot infer, a step it would skip, or a choice the maintainer made.

## Match the test to the change

- A maintainer's choice needs no trial.
- For a lint rule or configuration, run it over real repositories and read what it reports.
- For advice written by an agent, take a past request that went wrong. Collect three first replies without the advice. If they avoid the failure, do not add it. Otherwise collect three with it.

Write the pass mark before running. Keep the request, model, host, tools and starting files the same. Give each run a fresh session that cannot see the other runs or the expected answer. Add a small unrelated task to catch advice that interferes.

Label every assumption the user did not make, and show them the exact brief before an expensive trial. A trial that starts from a wrong assumption repeats the mistake in every run.

Score results without knowing which version produced them. A few runs show only large effects, and a good first reply does not prove a good delivery.

## Check what the agent receives

When instructions seem ignored, look at the session record before rewriting them. Was the skill installed for this agent, listed, opened and still current? Then look for duplicated or conflicting rules, hidden limits, and fixed procedures nobody can justify.

Give each rule an owner and the failure it prevents. Delete an agent's proposal when that failure no longer happens without it.
