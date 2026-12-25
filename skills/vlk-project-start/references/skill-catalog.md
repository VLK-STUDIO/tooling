# Select supporting skills

Choose a skill for a need the project has now, and look again as features bring new ones. Read its instructions, license and invocation rules first. Popularity proves nothing about fit. Install through skills.sh for every agent the team uses. Inside an agent, `--yes` alone can select only that agent.

## VLK collection

```sh
npx skills add VLK-STUDIO/tooling --list
npx skills add VLK-STUDIO/tooling --skill vlk-engineering vlk-verification vlk-feedback
```

## Interface skills

- [UI SDK](https://skills.sh/vercel-labs/ui/ui-sdk) for projects that use it.
- [Cue](https://skills.sh/vlk-studio/cue/cue) for dialogs and modals: `pnpm dlx skills@1.9.1 add VLK-STUDIO/cue --skill cue`.
- [Vercel's collection](https://skills.sh/vercel-labs/agent-skills) for React performance and web design guidance.
- [Emil Kowalski's collection](https://skills.sh/emilkowalski/skills) and the [AI for UI index](https://aiforui.dev/skills) for a specific design gap:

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

Some of these must be invoked explicitly, including prototype, ask-emil, pick-ui-library, review-animations and learn-taste. Respect that. Running every one is not a goal.

## Engineering skills

[Matt Pocock's collection](https://skills.sh/mattpocock/skills) covers domain modeling, codebase design, diagnosing bugs, TDD, code review, grilling a plan against documentation, and writing for agents.

## Finding others

Search skills.sh when a need is not covered, such as accessibility, security or privacy. Prefer the primary publisher, and leave their instructions with them.
