import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  lstatSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  realpathSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { isAbsolute, join, relative, resolve, sep, win32 } from "node:path";

const root = resolve(import.meta.dirname, "..");
const collection = join(root, "skills");
const cli = join(root, "node_modules/skills/bin/cli.mjs");
const temporary = mkdtempSync(join(tmpdir(), "vlk-skills-"));

try {
  rejectCompanionReferences();
  const names = readdirSync(collection);
  const discovered = run(["add", root, "--list"]);
  for (const name of names) {
    const skill = join(collection, name);
    const entry = readFileSync(join(skill, "SKILL.md"), "utf8");
    assert(entry.startsWith("---\nname: " + name + "\ndescription: "));
    assert(/^[a-z0-9-]{1,64}$/.test(name));
    assert(discovered.includes(name));
    checkLicense({ name, entry });
    checkLinks({ directory: skill, skillRoot: skill });
    run(["add", root, "--skill", name, "--agent", "claude-code", "codex", "--yes"]);
    const installed = join(temporary, ".agents/skills", name);
    compare({ source: skill, installed });
    checkLinks({ directory: installed, skillRoot: installed });
    const claude = join(temporary, ".claude/skills", name);
    assert(lstatSync(installed).isDirectory());
    assert(lstatSync(claude).isSymbolicLink());
    assert.equal(realpathSync(claude), realpathSync(installed));
    checkLinks({ directory: claude, skillRoot: claude });
  }
  console.log(
    "Skill frontmatter, inline license notices, isolated references, real CLI discovery, shared resources and Claude Code symlinks passed.",
  );
} finally {
  rmSync(temporary, { recursive: true, force: true });
}

function checkLicense({ name, entry }: { name: string; entry: string }) {
  const block = entry.match(/^license: \|\n((?: {2}.*\n|\n)+)/m)?.[1];
  assert(block, "Missing inline license notice: " + name);
  const notice = block.replace(/^ {2}/gm, "").trim();
  assert(notice.includes("Copyright (c) 2026 VLK Studio"));
  if (["vlk-council", "vlk-engineering", "vlk-verification"].includes(name)) {
    assert(notice.includes("Copyright (c) 2026 Lauren Tan"));
  }
  const terms = readFileSync(join(root, "LICENSE"), "utf8").trim();
  const normalized = notice.replace(/^Copyright.*\n/gm, "");
  assert.equal(normalized, terms.replace(/^Copyright.*\n/gm, ""));
}

function rejectCompanionReferences() {
  const skill = join(temporary, "isolated-skill");
  const companion = join(temporary, "companion");
  mkdirSync(skill);
  mkdirSync(companion);
  writeFileSync(join(companion, "DETAILS.md"), "A resource owned by another skill.");
  writeFileSync(join(skill, "SKILL.md"), "[Details](../companion/DETAILS.md)");
  assert.throws(() => {
    checkLinks({ directory: skill, skillRoot: skill });
  }, assert.AssertionError);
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

function checkLinks({ directory, skillRoot }: { directory: string; skillRoot: string }) {
  for (const name of readdirSync(directory)) {
    const path = join(directory, name);
    if (statSync(path).isDirectory()) {
      checkLinks({ directory: path, skillRoot });
      continue;
    }
    const content = readFileSync(path, "utf8");
    assert(!content.includes("/Users/"));
    for (const match of content.matchAll(/\]\(([^)]+)\)/g)) {
      const target = match[1]!;
      assert(!isAbsolute(target) && !win32.isAbsolute(target));
      if (target.includes("://") || target.startsWith("#")) {
        continue;
      }
      const file = resolve(directory, target.split("#")[0]!);
      const local = relative(skillRoot, file);
      assert(
        !isAbsolute(local) && local !== ".." && !local.startsWith(".." + sep),
        "Reference escapes its skill distribution: " + path,
      );
      assert(statSync(file).isFile());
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
