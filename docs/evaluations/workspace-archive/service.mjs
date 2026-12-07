const records = new Map([
  [
    "doc-a",
    { id: "doc-a", workspace: "alpha", revision: 3, title: "Current plan", archived: false },
  ],
  ["doc-b", { id: "doc-b", workspace: "beta", revision: 1, title: "Other plan", archived: false }],
]);
const audit = [];
export function list(actor) {
  return [...records.values()].filter((record) => record.workspace === actor.workspace);
}
export async function archive(input) {
  if (!input.actor) {
    return { status: "denied" };
  }
  for (const id of input.ids) {
    const record = records.get(id);
    if (!record) {
      continue;
    }
    record.archived = true;
    audit.push({ id, actor: input.actor.id, requestId: input.requestId });
    await input.notify(record);
  }
  return { status: "completed", count: input.ids.length };
}
export function agentTool(input) {
  return archive(input);
}
export function history() {
  return [...audit];
}
