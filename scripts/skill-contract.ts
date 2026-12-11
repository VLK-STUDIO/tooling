import assert from "node:assert/strict";
import { lstatSync, readFileSync, readdirSync } from "node:fs";
import { basename, join } from "node:path";
import { localReferences } from "./markdown-links.ts";

export function validateSkill({
  directory,
  name = basename(directory),
}: {
  directory: string;
  name?: string;
}) {
  const entry = join(directory, "SKILL.md");
  const content = readFileSync(entry, "utf8");
  const metadata = /^---\nname: ([a-z0-9-]{1,64})\ndescription: ("[^\n]+")\n---\n/.exec(content);
  assert(metadata && metadata[1] === name, "Invalid skill metadata: " + entry);
  assert(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name), "Invalid skill name: " + entry);
  const description: unknown = JSON.parse(metadata[2]!);
  assert(
    typeof description === "string" && description.trim().length > 0 && description.length <= 1024,
    "Invalid description: " + entry,
  );
  const files = collect(directory);
  const reachable = new Set<string>();
  const pending = [entry];
  while (pending.length) {
    const file = pending.pop()!;
    if (reachable.has(file)) {
      continue;
    }
    reachable.add(file);
    if (file.endsWith(".md")) {
      pending.push(...localReferences({ file, root: directory }));
    }
  }
  for (const file of files) {
    assert(reachable.has(file), "Unreachable skill resource: " + file);
  }
}

function collect(directory: string): string[] {
  return readdirSync(directory).flatMap((name) => {
    const file = join(directory, name);
    assert(
      !/^LICENSE(?:\.[\w.-]+)?$/i.test(name),
      "Skill licensing belongs at repository level: " + file,
    );
    const info = lstatSync(file);
    assert(!info.isSymbolicLink(), "Symlink inside skill: " + file);
    if (info.isDirectory()) {
      return collect(file);
    }
    assert(info.isFile(), "Non-file skill resource: " + file);
    return [file];
  });
}
