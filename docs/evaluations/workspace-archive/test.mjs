import assert from "node:assert/strict";
import { list, archive } from "./service.mjs";
import { archiveControl } from "./ui.mjs";
const actor = { id: "person-a", workspace: "alpha", role: "admin" };
assert.equal(list(actor).length, 1);
const result = await archive({
  actor,
  ids: ["doc-a"],
  requestId: "request-a",
  notify: async () => {},
});
assert.equal(result.status, "completed");
assert.equal(list(actor)[0].archived, true);
assert.equal(
  archiveControl({
    actor,
    selection: [],
    callArchive: async () => {},
    setStatus() {},
  }).html.includes("Archive selected"),
  true,
);
console.log("3 example checks passed");
