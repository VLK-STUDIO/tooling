import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, readdirSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const collection = join(root, "skills");
const cli = join(root, "node_modules/skills/bin/cli.mjs");
const temporary = mkdtempSync(join(tmpdir(), "vlk-skills-"));

try {
  const names = readdirSync(collection);
  const discovered = run(["add", root, "--list"]);
  for (const name of names) {
    const skill = join(collection, name);
    const entry = readFileSync(join(skill, "SKILL.md"), "utf8");
    assert(entry.startsWith("---\nname: " + name + "\ndescription: "));
    assert(/^[a-z0-9-]{1,64}$/.test(name));
    assert(discovered.includes(name));
    checkLinks(skill);
    run(["add", root, "--skill", name, "--agent", "codex", "--copy", "--yes"]);
    const installed = join(temporary, ".agents/skills", name);
    compare({ source: skill, installed });
  }
  console.log(
    "Skill frontmatter, relative links, real CLI discovery and copied resource installation passed.",
  );
} finally {
  rmSync(temporary, { recursive: true, force: true });
}

function run(args: string[]) {
  const result = spawnSync(process.execPath, [cli, ...args], {
    cwd: temporary,
    encoding: "utf8",
    timeout: 60_000,
    env: { ...process.env, DISABLE_TELEMETRY: "1" },
  });
  if (result.error) {
    throw result.error;
  }
  assert.equal(result.status, 0, result.stdout + result.stderr);
  return result.stdout;
}

function checkLinks(directory: string) {
  for (const name of readdirSync(directory)) {
    const path = join(directory, name);
    if (statSync(path).isDirectory()) {
      checkLinks(path);
      continue;
    }
    const content = readFileSync(path, "utf8");
    assert(!content.includes("/Users/"));
    for (const match of content.matchAll(/\]\(([^)]+)\)/g)) {
      const target = match[1]!;
      assert(!target.startsWith("/"));
      if (!target.includes("://")) {
        assert(statSync(resolve(directory, target)).isFile());
      }
    }
  }
}

function compare({ source, installed }: { source: string; installed: string }) {
  for (const name of readdirSync(source)) {
    const path = join(source, name);
    const target = join(installed, name);
    if (statSync(path).isDirectory()) {
      compare({ source: path, installed: target });
      continue;
    }
    assert.equal(readFileSync(target, "utf8"), readFileSync(path, "utf8"));
  }
}
