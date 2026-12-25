# People and agents complete the same task

Whatever a person can do in the product, an agent can do too, and the other way around. A visual change alone needs no agent operation.

## Design both paths

- Reuse an API, CLI, MCP tool or WebMCP action when it covers the task. An endpoint only its author knows about does not count.
- Give the operation a domain name, an input schema and a structured result. Let the agent find valid choices and identifiers, not only submit them.
- Send both paths through the same domain rules, and check permissions when the action runs.
- If a person must approve, let the agent request approval, see the decision and continue within it.
- Make the code easy for agents too: clear names, explicit public exports, and commands whose errors say what to fix.

For example, a person moves a booking on a calendar. An agent finds the booking, lists free times and submits one. If the time fills, both learn about the conflict and can choose again.

## Check both paths

Run one scenario through each path from the same starting state. Read each change back through the other. Include a denial and a conflict. Use two similar records and confirm the neighbor is unchanged.

Driving the screen tests the human path only. Report a missing path as a gap and name the task it blocks.

## Browser agents and MCP

Route state changes and validation through UI SDK change callbacks, because agent actions can skip pointer and keyboard handlers. Say whether you ran a simulated bridge or a real WebMCP host. Read the installed SDK types and the current [MCP specification](https://modelcontextprotocol.io/specification/latest) before relying on protocol behavior.
