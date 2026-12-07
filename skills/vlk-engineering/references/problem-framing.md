# Frame the problem precisely

Use this method when a request admits materially different interpretations, repeated workarounds suggest a missing concept, or an unfamiliar pattern could change the implementation. An understood small task needs no vocabulary exercise.

## Name the observable problem

Start from the user's words and raw evidence: current code, actual interactions, failures and relevant decisions. State the actor, desired outcome, observed friction and smallest complete affected workflow. If multiple problems fit, name the plausible interpretations and the observation that distinguishes them before choosing a design.

Use established vocabulary when it changes what can be requested or tested. Define the term in plain words at its point of use and connect it to the actual event. For example:

- **Perceived latency** is the delay a user experiences; faster feedback can help even when computation time is unchanged.
- **Optimistic UI** presents a provisional result before confirmation; reconcile rejection and keep irreversible business completion distinct.
- **Graceful degradation** retains useful optional behavior when a dependency fails; unavailable authorization still fails closed.
- **Liveness** means the promised progress eventually occurs under stated assumptions; specify deadlines, fairness or dependency availability rather than promise unconditional completion.
- **Linearizability** makes operations appear atomic in an order consistent with real-time completion. Select this guarantee only when required, with an actual storage/protocol mechanism and evidence.

Borrow a pattern from another field only when its mechanism fits. Explain what transfers and where the analogy breaks. Timing treatments from game feel can inspire responsive interactions; they do not automatically justify delaying productive controls. For cited patterns or unfamiliar terms, inspect a public primary source and retain the source only if it uses the concept as claimed.

## Deepen the method within scope

Identify the raw evidence a practitioner would inspect, the uncertainty an experiment can settle and the observation that would reject the result. Improve that method before expanding features. Prototypes can settle behavior or feasibility; the user retains product and preference choices that evidence cannot decide.

Restate the request using the useful terms, explicit constraints and acceptance evidence. Distinguish clarified meaning from proposed requirements. A framing-only request ends with that reviewable statement; implementation continues only within the existing assignment.

Completion: the problem and acceptance are distinguishable from plausible alternatives, and every introduced concept changes a concrete decision or check.

The vocabulary and scope-preserving methods adapt [reframe](https://github.com/cursor/plugins/blob/e47f6af1606775691aa53350127c70f156b16fd4/pstack/skills/reframe/SKILL.md) and [sharpen](https://github.com/cursor/plugins/blob/e47f6af1606775691aa53350127c70f156b16fd4/pstack/skills/sharpen/SKILL.md). VLK preserves project intent and execution authority; upstream instruction files are not distributed.
