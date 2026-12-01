import { createRuleTester } from "../../test/rule-tester.ts";
import { justifiedSuppressions } from "./justified-suppressions.ts";

createRuleTester().run("justified-suppressions", justifiedSuppressions, {
  valid: [
    "// oxlint-disable-next-line rule-to-test/no-comments -- Records external provider behavior.\n// A timeout may follow a committed mutation.",
    "// oxlint-enable rule-to-test/no-comments",
    "// oxlint-disable-next-line max-params -- Array.sort requires two arguments.\nconst compare = (left, right) => left - right;",
    "if (a) { one(); } else { two(); } // oxlint-disable-line rule-to-test/no-else -- Both branches are protocol outcomes.",
    "// eslint-disable-next-line max-params, curly -- An external fixture exercises these forms.\nfunction fixture(a, b) {}",
    "/* oxlint-disable max-lines -- A recorded interoperability fixture is intentionally complete. */",
    "const text = 'oxlint-disable'; // Discuss oxlint-disable in ordinary prose.",
  ],
  invalid: [
    {
      code: "/* oxlint-disable rule-to-test/no-comments -- This entire file needs comments. */",
      errors: [{ messageId: "localComment" }],
    },
    {
      code: "/* eslint-disable rule-to-test/no-else, rule-to-test/no-comments -- Broad exception. */",
      errors: [{ messageId: "localElse" }, { messageId: "localComment" }],
    },
    {
      code: "// oxlint-disable-next-line max-params\nfunction compare(a, b) {}",
      errors: [{ messageId: "explain" }],
    },
    {
      code: "// oxlint-disable-next-line max-params --    \nfunction compare(a, b) {}",
      errors: [{ messageId: "explain" }],
    },
    {
      code: "// oxlint-disable-next-line -- The entire file is special.\nconst value = 1;",
      errors: [{ messageId: "specifyRules" }],
    },
    {
      code: "/* oxlint-disable rule-to-test/no-else -- This entire module is special. */",
      errors: [{ messageId: "localElse" }],
    },
    {
      code: "/* eslint-disable rule-to-test/no-else */",
      errors: [{ messageId: "explain" }, { messageId: "localElse" }],
    },
  ],
});
