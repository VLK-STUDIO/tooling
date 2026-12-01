import { RuleTester } from "oxlint/plugins-dev";
import { describe, it } from "vitest";

export function createRuleTester() {
  RuleTester.describe = describe;
  RuleTester.it = it;
  return new RuleTester({
    languageOptions: { sourceType: "module", parserOptions: { lang: "ts" } },
  });
}
