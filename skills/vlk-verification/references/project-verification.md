# Make a project easy to verify

Write the shortest recipe that lets a fresh agent run and check the app. Reuse the project's commands and documents, and point AGENTS.md to it.

- **Start:** the command, required migrations, test data and sign-in. Say which optional features are off without credentials. An open port does not mean the app is ready.
- **Identify:** how to confirm which checkout and build is running.
- **Drive:** the steps a real user or consumer takes, with stable names for controls. Avoid internal shortcuts that skip the behavior under test.
- **Observe:** the result that proves success, read from a fresh session or the stored state.
- **Clean up:** stop only the processes and remove only the data this run created. Isolate ports, profiles and data when runs overlap.

Run the recipe once from start to cleanup before calling it usable.

## One scenario, two paths

For an application, keep one scenario that a person and an agent can both complete. The optional [parity example](../examples/parity.mjs) compares both paths, a denial and the state each leaves behind. Take expected results from the requirement, so a shared mistake still fails.

## When the reply disappears

An action can navigate away or disconnect before it answers. Prepare another way to observe the result before acting. Read the state back before considering a retry, and never repeat a change only because its reply was lost.

## When the recipe fails

Decide which is wrong before editing it: the recipe is outdated, the test setup is broken, the product regressed, or something it needs is missing. Do not change an expectation just to make it pass. A test that fails on unchanged code is a defect to fix.
