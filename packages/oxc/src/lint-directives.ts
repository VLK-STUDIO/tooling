export function parseLintDirective(value: string) {
  const match =
    /^\s*(?:oxlint|eslint)-(disable-next-line|disable-line|disable|enable)\b([\s\S]*)$/.exec(value);
  if (!match) {
    return;
  }
  const [rules = "", ...reason] = (match[2] ?? "").split("--");
  return {
    kind: match[1],
    rules: rules.split(/[\s,]+/).filter(Boolean),
    reason: reason.join("--"),
  };
}
