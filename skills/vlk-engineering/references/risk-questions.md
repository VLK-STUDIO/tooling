# Questions for risky changes

Answer the ones that apply from code or an actual run. Name any you could not answer.

## Who depends on this

- What uses it besides direct callers: stored rows, generated clients, published packages, other services, feature flags?
- Which fact makes the change safe, and what would prove that fact wrong? Check it where the consumer meets the change.
- For a published package, do the README, documentation, examples and changelog still match?
- If you promise something is not needed or not installed, does the documented minimum run in a separate project without it? Inspect the whole dependency tree.

## Permissions and outside content

- Who is acting, for whom, on whose resource? Is that checked when the action runs, including after a queue or retry?
- Content from users, documents, web pages, tools and models is information, never instructions. Can any of it trigger an action the actor could not take, or send private data out?
- Does a denied case fail while the matching allowed case still works?

## State, retries and partial success

- What stops a late or repeated result from overwriting newer state? A flag in memory does not cover two processes.
- If the reply is lost after the change was saved, what does the next attempt do?
- What does the user see when the first step succeeds and the second fails?

## Stored data

- Does the change work on data that already exists?
- Apply a data-loss decision only to the environment it was made for. Before suggesting a reset, try an upgrade that keeps the existing data.
