import assert from "node:assert/strict";
import { readFileSync, realpathSync, statSync } from "node:fs";
import { isAbsolute, relative, resolve, sep, win32 } from "node:path";

export function localReferences({
  file,
  root,
  text = readFileSync(file, "utf8"),
}: {
  file: string;
  root: string;
  text?: string;
}) {
  const references: string[] = [];
  for (const match of prose(text).matchAll(
    /!?\[[^\]]*\]\((<[^>]+>|[^)\s]+)(?:\s+["'][^)]*["'])?\)/g,
  )) {
    const target = match[1]!.replace(/^<|>$/g, "");
    assert(
      !isAbsolute(target) && !win32.isAbsolute(target) && !/^(?:[a-z]:|file:)/i.test(target),
      "Absolute reference in " + file,
    );
    if (/^[a-z][a-z\d+.-]*:/i.test(target)) {
      continue;
    }
    const [name, fragment] = target.split("#");
    assert(!isAbsolute(name!) && !win32.isAbsolute(name!), "Absolute reference in " + file);
    const destination = name ? resolve(file, "..", decodeURIComponent(name)) : file;
    inside({ root, destination });
    assert(statSync(destination).isFile(), "Missing reference: " + target + " in " + file);
    inside({ root: realpathSync(root), destination: realpathSync(destination) });
    if (fragment) {
      assert(destination.endsWith(".md"), "Fragment on non-Markdown reference: " + target);
      assert(
        anchors(readFileSync(destination, "utf8")).has(decodeURIComponent(fragment)),
        "Missing anchor: " + target + " in " + file,
      );
    }
    references.push(destination);
  }
  return references;
}

function inside({ root, destination }: { root: string; destination: string }) {
  const local = relative(root, destination);
  assert(
    !isAbsolute(local) && local !== ".." && !local.startsWith(".." + sep),
    "Reference escapes its distribution: " + destination,
  );
}

function prose(text: string) {
  let fence: string | undefined;
  return text
    .split("\n")
    .filter((line) => {
      const marker = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
      if (marker) {
        if (!fence) {
          fence = marker[1]!;
          return false;
        }
        if (marker[1]![0] === fence[0] && marker[1]!.length >= fence.length && !marker[2]!.trim()) {
          fence = undefined;
        }
        return false;
      }
      return !fence;
    })
    .join("\n");
}

function anchors(text: string) {
  const result = new Set<string>();
  const counts = new Map<string, number>();
  const body = prose(text);
  for (const match of body.matchAll(/^ {0,3}#{1,6}\s+(.+?)(?:\s+#+)?\s*$/gm)) {
    const heading = match[1]!.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
    const slug = heading
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\p{M}_\s-]/gu, "")
      .replace(/\s/g, "-");
    const count = counts.get(slug) ?? 0;
    counts.set(slug, count + 1);
    result.add(count ? slug + "-" + count : slug);
  }
  for (const match of body.matchAll(/<(?:a|h[1-6])\b[^>]*\b(?:id|name)=["']([^"']+)["']/gi)) {
    result.add(match[1]!);
  }
  return result;
}
