# Adopt, audit or update an existing project

Follow one real package from its scripts and configuration through CI. Report each gap with evidence, its likely effect and the smallest fix. Separate deliberate differences from mistakes. Installing only the skills, or only the lint package, is a valid setup.

## Make sure agents load the skills

1. Name the installed engineering skill in the project's AGENTS.md, for example: "For investigation, planning, implementation and review, use the vlk-engineering skill." Codex 0.176 and later show agents only a skill's name and path by default, so its description cannot trigger it. Claude Code 2.1.277 and later reads AGENTS.md by default when no CLAUDE.md or CLAUDE.local.md exists in the working directory or above it. If one does, import AGENTS.md from it. See [how Claude loads AGENTS.md](https://code.claude.com/docs/en/memory).
2. Run `npx skills list --json` and confirm each skill lists every agent the team uses. Codex reads .agents/skills. Claude Code needs links in .claude/skills.
3. Give each agent one ordinary task that does not mention a skill, and confirm from the session that it opens the file.

## Make sure checks run

- Compare installed versions with the package guide. Trace the presets through local overrides and ignore patterns to a real source file.
- In a disposable copy, add a deliberate violation, such as an explicit any, and run the project's own command. Confirm it fails and that CI covers the same files.
- For a package boundary, confirm that a public import works and a private one is rejected.

## Update

- Read what changed since the installed revision and apply only what affects this project. An update is not a reason for a general audit.
- Compare skill sources before replacing local edits. Update packages that must match together, then review the lockfile.
- Count lint suppressions per rule. If the same exemption keeps recurring, report it upstream instead of suppressing it again.
- Run the affected checks and the loading check above. Report what changed, what the project still has to do and how to undo it.
