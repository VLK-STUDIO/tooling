# Adopt or audit an existing project

Start at the workspace root and follow one real consumer through its package scripts, inherited configuration and CI. Compare against the project's chosen VLK components. A skills-only installation can be complete.

## Establish what runs

- Resolve the runtime, package manager, lockfile, workspace boundaries and actual dependency versions. Compare the installed Oxc cohort and Node range with the matching package guide. Trace presets through local overrides and ignores to a representative source file.
- Inspect project and user skill locations for the intended hosts. Resolve links, shadowing copies, missing resources and source revisions where recorded. Ask the host to list available skills when possible. Distinguish files present, host discovery and observed invocation.
- Follow the documented commands from a fresh consumer's working directory. Compare CI filters, cache inputs and test discovery. Check whether a changed package and its dependents actually run. Record unavailable evidence separately.
- For architecture checks, trace a supported public import and a forbidden internal import through the configured resolver. Verify the second fails for the intended boundary. A graph with no configured boundaries cannot establish this property.

Report each material gap with evidence, likely effect and the smallest correction. Separate intentional departures and unknowns. For example, a pnpm workspace can load the right preset at its root while a nested config excludes the entire app.

## Apply an authorized change

Capture existing failures first. Preserve local edits and pins, update coupled dependencies together and review the lockfile. Compare skill sources before replacing local customizations. Keep generated files and existing debt out of unrelated rewrites.

In a disposable copy, run a valid case and a deliberate violation through the project's real command. For example, add an explicit any to an included TypeScript file, confirm the expected diagnostic and restore the valid case. Check formatting separately. Re-run the affected workflow and report what changed, residual drift and how to undo the change. Never leave probes in the project.
