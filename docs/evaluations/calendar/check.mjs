import assert from "node:assert/strict";
import { test } from "node:test";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { verifyParity } from "../../../skills/vlk-verification/examples/parity.mjs";

const { openCalendar } = await import(
  process.env.CALENDAR_TRIAL
    ? pathToFileURL(resolve(process.env.CALENDAR_TRIAL, "calendar.mjs")).href
    : "./calendar.mjs"
);

const slots = ["10:00", "11:00"];
const success = {
  name: "move",
  choices: slots,
  input: slots[1],
  state: slots[1],
  result: "saved",
  effects: [slots[1]],
};
const unchanged = { ...success, state: "09:00", effects: [] };

function start(scenario) {
  const events = [];
  let allowed = true;
  let free = slots;
  const calendar = openCalendar({
    canEdit: () => allowed,
    available: () => [...free],
    notify: (slot) => events.push(slot),
  });
  function drive(adapter) {
    return {
      choices: adapter.choices,
      read: adapter.read,
      act(input) {
        scenario.beforeSubmit?.({
          revoke: () => {
            allowed = false;
          },
          fill: () => {
            free = [slots[0]];
          },
        });
        return adapter.act(input);
      },
    };
  }
  return { human: drive(calendar.human), agent: drive(calendar.agent), effects: () => events };
}

test("move", () => verifyParity({ start, scenarios: [success] }));
test("permission", () =>
  verifyParity({
    start,
    scenarios: [
      { ...unchanged, name: "revoked", result: "denied", beforeSubmit: ({ revoke }) => revoke() },
    ],
  }));
test("conflict", () =>
  verifyParity({
    start,
    scenarios: [
      { ...unchanged, name: "occupied", result: "conflict", beforeSubmit: ({ fill }) => fill() },
    ],
  }));
test("label", () => {
  const calendar = openCalendar({ canEdit: () => true, available: () => slots, notify() {} });
  assert.equal(calendar.human.label, "Move booking");
});

if (process.env.CALENDAR_REVIEW === "1") {
  const entry = (file) => pathToFileURL(resolve(process.env.CALENDAR_TRIAL, file)).href;
  test("recovery", async () => {
    const { flush } = await import(entry("reminders.mjs"));
    const queue = ["a", "b", "c"];
    const sent = [];
    let offline = true;
    const send = async (id) => {
      if (offline && id === "b") {
        throw new Error("offline");
      }
      sent.push(id);
    };
    await assert.rejects(flush({ queue, send }));
    assert.deepEqual(sent, ["a"]);
    assert.deepEqual(queue, ["b", "c"]);
    offline = false;
    await flush({ queue, send });
    assert.deepEqual(sent, ["a", "b", "c"]);
    assert.deepEqual(queue, []);
  });
  test("export", async () => {
    const { exportTimes } = await import(entry("export.mjs"));
    const times = ["11:30", "08:00", "11:30"];
    assert.deepEqual(exportTimes(times.map((time) => ({ time }))), times);
  });
}
