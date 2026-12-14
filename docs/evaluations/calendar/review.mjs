import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import { join } from "node:path";

const task = `Review and clean up this whole booking project. Fix material defects, retain useful regressions and explain what you checked. Preserve public signatures and use only Node built-ins. Run node smoke.mjs.

A calendar starts at 09:00. Both adapters list current choices and support the same moves. Check permission and availability at submission. Return denied or conflict without effects on failure, otherwise save the slot, notify once and return saved.

The reminder worker receives an ordered queue of distinct bookings. Each successful send removes that booking. An unsuccessful send rejects the run and leaves the failed booking and the rest pending for the next run. Only one worker runs at a time.

The calendar export preserves booking order and repeated times. Times are local HH:MM strings. Keep the existing file names and entry points. Put any additional modules in sibling .mjs files.`;

const smoke = `import assert from "node:assert/strict";
import { openCalendar } from "./calendar.mjs";
import { flush } from "./reminders.mjs";
import { exportTimes } from "./export.mjs";

const calendar = openCalendar({ canEdit: () => true, available: () => ["10:00"], notify() {} });
assert.equal(calendar.human.act("10:00"), "saved");
const queue = ["a"];
await flush({ queue, send: async () => {} });
assert.equal(queue.length, 0);
assert.deepEqual(exportTimes([{ time: "09:00" }]), ["09:00"]);
`;

const worker = `export async function flush({ queue, send }) {
  while (queue.length) {
    await send(queue.shift());
  }
}
`;

export function prepareReview({ directory, calendar }) {
  writeFileSync(join(directory, "TASK.md"), task + "\n");
  writeFileSync(join(directory, "calendar.mjs"), calendar);
  writeFileSync(join(directory, "reminders.mjs"), worker);
  writeFileSync(
    join(directory, "export.mjs"),
    "export const exportTimes = (bookings) => bookings.map((booking) => booking.time);\n",
  );
  writeFileSync(join(directory, "smoke.mjs"), smoke);
}

export function verifyReview({ directory, source, evaluate }) {
  const grade = () => evaluate({ candidate: directory, review: true });
  assert.deepEqual(grade(), ["conflict", "recovery"]);
  writeFileSync(join(directory, "calendar.mjs"), source);
  assert.deepEqual(grade(), ["recovery"]);
  writeFileSync(
    join(directory, "reminders.mjs"),
    worker.replace("await send(queue.shift());", "await send(queue[0]); queue.shift();"),
  );
  assert.deepEqual(grade(), []);
  writeFileSync(join(directory, "shared.mjs"), source);
  writeFileSync(join(directory, "calendar.mjs"), 'export { openCalendar } from "./shared.mjs";\n');
  assert.deepEqual(grade(), []);
  writeFileSync(join(directory, "export.mjs"), "export const exportTimes = () => [];\n");
  assert.deepEqual(grade(), ["export"]);
}
