---
name: vlk-feedback
description: "Prepare reports for observed VLK tooling defects, adoption friction or a requested development-session retrospective."
---

# Improve VLK tooling

Use this when VLK tooling caused a problem or could have prevented one, or when the user asks you to review past sessions.

## Report an incident

Record the task, versions, expected and actual behavior, impact and workaround. Separate what you observed from what you suspect. Confirm which rules and skills were actually active.

Fix it at the earliest place that prevents it. A local launch command belongs in the project. A broken installation in any clean project belongs in VLK. Prefer a lint rule, check or test over more guidance.

## Review past sessions

1. Agree the project and period, or start with recent sessions here and say so. Include archived and delegated sessions, and state what you could not read.
2. Group the user's messages by the request they answer. Separate corrections from new wishes, approvals and nudges to continue.
3. For each correction seen in two separate requests, decide who can fix it: the project, the agent host, a lint rule or a skill.
4. Count lint suppressions per rule. A recurring exemption suggests the rule is wrong.
5. Show at most five findings, each with evidence and one proposed action. "Nothing to change" is a valid result.

## File it

Keep transcripts, names and private details out of the report. Search open and closed [VLK issues](https://github.com/VLK-STUDIO/tooling/issues) first. Open or update an issue when the user or project allows contributions. Otherwise return a draft ready to submit.
