import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const fixture = mkdtempSync(join(tmpdir(), "vlk-versioning-"));
const original = readVersion(root);

try {
  const paths = run({
    command: "git",
    args: ["ls-files", "--cached", "--others", "--exclude-standard", "-z"],
    cwd: root,
  })
    .stdout.split("\0")
    .filter(Boolean);
  for (const path of new Set(paths)) {
    if (/^\.changeset\/[^/]+\.md$/.test(path) && path !== ".changeset/README.md") {
      continue;
    }
    const target = join(fixture, path);
    mkdirSync(dirname(target), { recursive: true });
    copyFileSync(join(root, path), target);
  }
  const manifest = readFileSync(join(fixture, "package.json"), "utf8");
  run({ command: "git", args: ["init", "-b", "main"], cwd: fixture });
  run({ command: "git", args: ["add", "."], cwd: fixture });
  run({
    command: "git",
    args: [
      "-c",
      "commit.gpgsign=false",
      "-c",
      "user.name=Fixture",
      "-c",
      "user.email=fixture@example.test",
      "commit",
      "-m",
      "Fixture",
    ],
    cwd: fixture,
  });
  run({ command: "pnpm", args: ["install", "--frozen-lockfile"], cwd: fixture });
  run({ command: "pnpm", args: ["build"], cwd: fixture });
  writeFileSync(
    join(fixture, ".changeset/fixture.md"),
    '---\n"@vlkoss/oxc": patch\n---\n\nPreserve a consumer-visible fixture guarantee.\n',
  );
  run({ command: "pnpm", args: ["version-packages"], cwd: fixture });
  const [major, minor, patch] = original.split(".");
  assert.equal(readVersion(fixture), major + "." + minor + "." + (Number(patch) + 1));
  assert(
    readFileSync(join(fixture, "packages/oxc/CHANGELOG.md"), "utf8").includes(
      "Preserve a consumer-visible fixture guarantee.",
    ),
  );
  assert.equal(readFileSync(join(fixture, "package.json"), "utf8"), manifest);
  assert.equal(
    run({ command: "git", args: ["rev-list", "--count", "HEAD"], cwd: fixture }).stdout.trim(),
    "1",
  );
  assert.equal(run({ command: "git", args: ["tag", "--list"], cwd: fixture }).stdout.trim(), "");
  const version = readVersion(fixture);
  const empty = run({ command: "pnpm", args: ["version-packages"], cwd: fixture, status: 1 });
  assert((empty.stdout + empty.stderr).includes("No unreleased changesets found."));
  assert.equal(readVersion(fixture), version);
  run({ command: "pnpm", args: ["install", "--frozen-lockfile"], cwd: fixture });
  assert.equal(readVersion(root), original);
  console.log(
    "Versioning fixture passed: package bump, changelog, frozen lockfile, private root and no automatic commits/tags.",
  );
} finally {
  rmSync(fixture, { recursive: true, force: true });
}

function readVersion(directory: string) {
  return (
    JSON.parse(readFileSync(join(directory, "packages/oxc/package.json"), "utf8")) as {
      version: string;
    }
  ).version;
}

function run({
  command,
  args,
  cwd,
  status = 0,
}: {
  command: string;
  args: string[];
  cwd: string;
  status?: number;
}) {
  const result = spawnSync(command, args, { cwd, encoding: "utf8", timeout: 60_000 });
  if (result.error) {
    throw result.error;
  }
  assert.equal(result.status, status, result.stdout + result.stderr);
  return result;
}
