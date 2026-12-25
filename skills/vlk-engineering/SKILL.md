---
name: vlk-engineering
description: "Investigate, plan, design, implement, debug or review features, APIs, SDKs, integrations and refactors involving domain rules, public contracts, architecture or product experience. Audit or clean up a codebase. Load before proposing an implementation plan."
---

# Deliver a software change

Aim for an excellent result, whatever the size of the task. Passing checks is where quality starts. A small fix needs no research, council or extra documents: make it, run the project's required checks and stop.

## Before building

Before building something people will call or operate, show the user the smallest real use with every optional part left out. Point out anything they or their users must supply or do that the closest comparable product does not require. Include an optional part only if this release needs it, and say what waiting costs. Continue unless a wrong guess would mean a rebuild.

Keep the documented example executable through public entry points and preserve existing consumer contracts.

- Get a working draft confirmed first. Then clean up, cover edge cases, polish and run the full checks. Security and privacy apply from the first draft.
- When you delegate, pass on the user's request, exclusions and target. List your own assumptions as assumptions, apart from decisions the user made.
- When a decision is costly to reverse, say what an established product or the library's documentation does, with a link, and where you differ.

## Load what the change needs

- Stack, code structure, interface, public page or AI feature → [studio choices](references/choices.md). The project's accepted decisions come first.
- Any new or changed product capability → [agent interfaces](references/agent-interfaces.md). People and agents must both be able to complete it.
- Personal data → [privacy](references/privacy.md). An email address, a log line or an analytics event can be personal data.
- Permissions, untrusted content, stored data, retries or anything other code depends on → [risk questions](references/risk-questions.md).
- A vague request, or fixes that keep failing → [problem framing](references/problem-framing.md).
- A repository-wide review or cleanup → [comprehensive review](references/comprehensive-review.md).

## Before calling it done

- Finished means the checks pass, you reviewed the actual result, and each weak point is fixed or explained.
- Keep exploratory implementations out of the delivered change.
- When a clear requirement can be checked automatically, add the check to the project. Prefer a check to another written rule.
- Start the handoff with where the change is, how to try it and what remains untested. Follow the project's rules for pushing and releasing. Ask if it has none.
