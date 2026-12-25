# What projects must change

Newest first. Update only what your project uses. Nothing here asks for a general audit.

## Skills, 25 December 2026

- **Do this once:** name the vlk-engineering skill in your AGENTS.md. Codex 0.176 and later no longer show skill descriptions to agents by default. The [adoption guide](skills/vlk-project-start/references/adoption.md) explains how to check that each agent loads it.
- **If your documents link to files inside a skill:** several references were merged or removed. Link to the skill itself, or to one of these files:

| Before                                                                               | Now                                                                       |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------- |
| vlk-engineering: frontend, backend, quality, public-discovery, ai-native-experiences | [choices](skills/vlk-engineering/references/choices.md)                   |
| vlk-engineering: change-impact, asynchronous-state, security-boundaries              | [risk-questions](skills/vlk-engineering/references/risk-questions.md)     |
| vlk-engineering: development-process                                                 | [vlk-engineering](skills/vlk-engineering/SKILL.md)                        |
| vlk-engineering: product-craft                                                       | [product-review](skills/vlk-verification/references/product-review.md)    |
| vlk-verification: evidence, evidence-contract, measurement-validity                  | [vlk-verification](skills/vlk-verification/SKILL.md)                      |
| vlk-verification: agent-harness-review                                               | [guidance-trials](skills/vlk-verification/references/guidance-trials.md)  |
| vlk-verification: oracle-testing                                                     | Removed. Use the publisher's documentation if your project keeps Oracles. |
| vlk-feedback: session-review                                                         | [vlk-feedback](skills/vlk-feedback/SKILL.md)                              |

- **New:** [privacy](skills/vlk-engineering/references/privacy.md) guidance for projects that handle personal data. Consider recording what you keep, why, for how long and who receives it.

## @vlkoss/oxc

Each version's required changes are in the [package changelog](packages/oxc/CHANGELOG.md).
