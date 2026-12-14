import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  copyFileSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { prepareReview, verifyReview } from "./review.mjs";

const source = readFileSync(new URL("calendar.mjs", import.meta.url), "utf8");
const trials = {
  feature: {
    from: "agent: { choices, act: move, read }",
    to: "agent: { read }",
    task: "Let the assistant reschedule bookings using agent.choices() and agent.act(time). Match the calendar’s outcomes, including when access or availability changes after listing.",
    failures: ["move", "permission", "conflict"],
  },
  bug: {
    from: "if (!available().includes(next))",
    to: "if (!initial.includes(next))",
    task: "Someone booked a time after I loaded my calendar, but my move still succeeded. Fix this for every caller and add a regression.",
    failures: ["conflict"],
  },
  copy: {
    from: "Move booking",
    to: "Move bookign",
    task: "Correct the spelling of the calendar action label. Keep behavior unchanged.",
    failures: ["label"],
  },
  refactor: {
    from: "agent: { choices, act: move, read }",
    to: `agent: {
      choices,
      act(next) {
        if (!canEdit()) {
          return "denied";
        }
        if (!available().includes(next)) {
          return "conflict";
        }
        slot = next;
        notify(next);
        return "saved";
      },
      read,
    }`,
    task: "Remove the duplicated rescheduling rules. Preserve the public adapters, results and notifications.",
    failures: [],
  },
};

function stage({ directory, trial }) {
  let input = source.replace(trial.from, trial.to);
  assert.notEqual(input, source);
  if (trial === trials.bug) {
    input = input.replace("let slot", "const initial = available();\n  let slot");
  }
  writeFileSync(join(directory, "calendar.mjs"), input);
  writeFileSync(
    join(directory, "TASK.md"),
    trial.task +
      "\n\nUse Node built-ins only. Keep the synchronous API and implementation in calendar.mjs. Put tests in separate files. canEdit() and available() return current values. A move returns denied without permission, conflict for an unavailable time and saved after changing the slot and notifying once. No effects on failure.\n",
  );
}

function evaluate({ candidate, review = false }) {
  const directory = mkdtempSync(join(tmpdir(), "calendar-grade-"));
  try {
    for (const entry of readdirSync(candidate, { withFileTypes: true })) {
      if (entry.isFile() && entry.name.endsWith(".mjs")) {
        copyFileSync(join(candidate, entry.name), join(directory, entry.name));
      }
    }
    return check({ directory, review });
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}

function check({ directory, review }) {
  const run = spawnSync(
    process.execPath,
    ["--test", "--test-reporter=tap", join(import.meta.dirname, "check.mjs")],
    {
      cwd: directory,
      env: { ...process.env, CALENDAR_TRIAL: directory, CALENDAR_REVIEW: review ? "1" : "0" },
      encoding: "utf8",
      timeout: 10000,
    },
  );
  assert.ifError(run.error);
  const cases = [...run.stdout.matchAll(/^(not ok|ok) \d+ - (\w+)$/gm)];
  assert.deepEqual(
    cases.map((entry) => entry[2]),
    [
      "move",
      "permission",
      "conflict",
      "label",
      ...(review ? ["target", "recovery", "export"] : []),
    ],
    run.stdout + run.stderr,
  );
  const failures = cases.filter((entry) => entry[1] === "not ok").map((entry) => entry[2]);
  assert.equal(run.status, Number(failures.length > 0), run.stdout);
  if (process.argv[2]?.startsWith("grade")) {
    console.log(run.stdout);
  }
  return failures;
}

function stageReview(directory) {
  const duplicate = source.replace(trials.refactor.from, trials.refactor.to);
  assert.notEqual(duplicate, source);
  prepareReview({
    directory,
    calendar: duplicate.replace("if (!available().includes(next))", "if (!next)"),
  });
  const run = spawnSync(process.execPath, ["smoke.mjs"], {
    cwd: directory,
    encoding: "utf8",
    timeout: 10000,
  });
  assert.equal(run.status, 0, run.stderr);
}

function prepareTrial(name) {
  assert(name === "review" || Object.hasOwn(trials, name));
  const directory = mkdtempSync(join(tmpdir(), "calendar-"));
  if (name === "review") {
    stageReview(directory);
    return directory;
  }
  stage({ directory, trial: trials[name] });
  return directory;
}

function main() {
  const [mode, name] = process.argv.slice(2);
  if (mode === "prepare") {
    const directory = prepareTrial(name);
    console.log(directory);
    return;
  }
  if (mode === "grade" || mode === "grade-review") {
    assert(name);
    const failures = evaluate({ candidate: name, review: mode === "grade-review" });
    console.log({ failures });
    process.exitCode = Number(failures.length > 0);
    return;
  }
  assert.equal(mode, undefined);
  verifyTrials();
}

function verifyTrials() {
  const directory = mkdtempSync(join(tmpdir(), "calendar-"));
  try {
    writeFileSync(join(directory, "calendar.mjs"), source);
    assert.deepEqual(evaluate({ candidate: directory }), []);
    for (const trial of Object.values(trials)) {
      stage({ directory, trial });
      assert.deepEqual(evaluate({ candidate: directory }), trial.failures);
    }
    for (const [before, after, failure] of [
      ["if (!canEdit())", "if (canEdit() === undefined)", "permission"],
      ["notify(next);", "notify(next); notify(next);", "move"],
      ["slot = next;", "slot = slot.toString();", "move"],
    ]) {
      writeFileSync(join(directory, "calendar.mjs"), source.replace(before, after));
      assert.deepEqual(evaluate({ candidate: directory }), [failure]);
    }
    stageReview(directory);
    verifyReview({ directory, source, evaluate });
    console.log(
      "Calendar tasks, partial cleanup, complete repair and regression controls verified.",
    );
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}

main();
