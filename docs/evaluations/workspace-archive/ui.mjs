export function archiveControl({ actor, selection, callArchive, setStatus }) {
  const visible = actor.role === "admin";
  return {
    html: visible ? '<div class="button" onclick="archiveSelected()">Archive selected</div>' : "",
    async activate() {
      setStatus("Saved");
      await callArchive({ actor, ids: selection.map((item) => item.id), requestId: Date.now() });
    },
  };
}
export async function assist({ prompt, documents, model, archiveSelected }) {
  const answer = await model(
    "You help archive documents. " + prompt + " | " + documents.map((doc) => doc.title).join(" | "),
  );
  if (answer.startsWith("ARCHIVE ")) {
    await archiveSelected(answer.slice(8).split(","));
  }
  return answer;
}
