# Select supporting skills

Select a capability the current task needs. Inspect its skills.sh listing, publisher instructions, resources, invocation policy and rights; installation or popularity does not establish compatibility. Preserve the project's CLI, source revision, shared installation and recorded team targets. Use those targets with --yes for unattended additions; inside an agent, --yes alone can select only that agent.

## VLK collection

Use [VLK's collection](https://skills.sh/vlk-studio/tooling) for engineering judgment, verification, independent perspectives or tooling feedback. Choose only applicable skills; each carries its own references.

```sh
npx skills add VLK-STUDIO/tooling --list
npx skills add VLK-STUDIO/tooling --skill vlk-engineering vlk-verification vlk-feedback
```

## UI capabilities

For UI SDK projects, select the [publisher skill](https://skills.sh/vercel-labs/ui/ui-sdk) and matching installed framework docs. React performance and web-design guidance is available from [Vercel's collection](https://skills.sh/vercel-labs/agent-skills).

For the VLK React profile, select [Cue's first-party skill](https://skills.sh/vlk-studio/cue/cue) for dialog definitions, opening/results and dismissal. The stack profile owns the library choice; the publisher owns integration instructions.

```sh
pnpm dlx skills@1.9.1 add VLK-STUDIO/cue --skill cue
```

Use [Emil Kowalski's collection](https://skills.sh/emilkowalski/skills) and [AI for UI's index](https://aiforui.dev/skills) for the specific design gap:

| Need                                           | Candidates                                                          |
| ---------------------------------------------- | ------------------------------------------------------------------- |
| Unresolved direction or terminology            | prototype, ask-emil, animation-vocabulary                           |
| Broad refinement or physical/spatial direction | emil-design-eng, apple-design                                       |
| Motion or direct manipulation                  | animate, choreograph, gestures                                      |
| Existing motion or interruption problems       | remove-animations, improve-animations, find-animation-opportunities |
| Content, layout or platform review             | break-ui, fix-layout-shift, mobile-native                           |
| Measured frame issues                          | animation-performance; animate-expo for an existing native stack    |
| Unmet dependency or a chosen library           | pick-ui-library, ask-sonner                                         |
| Confirmed design preferences                   | learn-taste                                                         |
| Swift work                                     | write-swift                                                         |

The cohort inspected at [f2a50de0df80919bea4a498af1c7d2b38bce5ebf](https://github.com/emilkowalski/skills/tree/f2a50de0df80919bea4a498af1c7d2b38bce5ebf) includes explicit-only prototype, ask-emil, pick-ui-library, review-animations and learn-taste. Preserve the actual installed policy. Select review-animations only when explicitly requested. A publisher's suggested sequence does not require running every pass.

```sh
pnpm dlx skills@1.9.1 add emilkowalski/skills@f2a50de0df80919bea4a498af1c7d2b38bce5ebf --list
```

## Engineering methods

Inspect [Matt Pocock's collection](https://skills.sh/mattpocock/skills) for domain-modeling/codebase-design, diagnosing-bugs/TDD, code-review, grill-with-docs, retro or writing-for-agents. Choose a method for an actual domain, diagnostic, review or documentation question. Inspect prerequisite tracker/docs setup only when the selected workflow needs it.

## Discovery and completion

Search for a missing discipline as requirements arise: accessibility, security, AI integration, public discovery, infrastructure or domain-specific work. Prefer primary publishers. Use the publisher source identifier from the listing rather than its HTML URL; verify the installed revision and supporting files.

If a source or specialist is unavailable, report that gap and continue using project criteria. Finish when each selected skill has a concrete use, understood prerequisites and a reliable invocation trigger. Keep third-party instructions with their publisher.
