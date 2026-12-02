# AI-native product experiences

When a product includes AI capabilities, give AI a deliberate role in the user's workflow and a distinctive place in the product experience. Agent access and built-in AI capabilities are independent design concerns; evaluate each when applicable.

## Explore the interaction

Start with the user's intention, context, and desired outcome. Identify where generation, interpretation, planning, or adaptive assistance improves the task. Explore interaction models with meaningful differences before committing to a consequential direction.

Consider contextual assistance, inline editing, editable generated artifacts, intent-driven actions with previews, collaborative workflows, conversational interaction, or multimodal input where it serves the task. Explain each direction's benefit, interaction cost, and fit to the product.

Use working prototypes when the design question requires experience to judge it. Use installed `vlk-council` for independent directions or focused evaluation when uncertainty warrants it, and relevant Emil Kowalski skills for interaction craft and prototypes through their supported invocation workflow. Keep the project's UI SDK behavior, design tokens, and accepted product choices.

## Make the workflow understandable

Show useful progress and distinguish proposed, pending, confirmed, failed, and partially completed results. Give users appropriate ways to inspect, correct, refine, cancel, or confirm the work. Preserve the project's authority and operation semantics as AI moves from suggesting content to requesting actions.

Bind outputs to the input and operation that produced them. Protect newer edits from stale generated results. Support clear recovery when a provider fails, a result is unsuitable, or an action completes only partly. Select correction and fallback behavior from the actual product needs.

Choose model/provider and implementation tools against the workflow's capabilities, quality, latency, and cost requirements. Read current installed guidance for the selected SDK and integrations. Keep domain validation and authorization at the shared execution boundary.

## Evaluate the actual experience

Use representative intentions and evaluation cases for useful outcomes, clarification, errors, recovery, and any supported actions. Inspect real interactions for clarity, control, responsiveness, design consistency, and distinctive product value.

Combine meaningful contract/state checks with model-quality evaluations, measured latency, and qualitative review. Record model, prompt, tool revisions, cases, and environment so evidence can be compared. Report controlled-provider results and live-provider observations as the layers they establish.

Completion: the selected interaction improves the user's task, the workflow exposes honest state and recovery, and evidence supports its quality in representative scenarios. Refine weaknesses rather than treating the presence of an AI feature as completion.
