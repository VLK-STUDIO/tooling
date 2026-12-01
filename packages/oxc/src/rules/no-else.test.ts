import { createRuleTester } from "../../test/rule-tester.ts";
import { noElse } from "./no-else.ts";

createRuleTester().run("no-else", noElse, {
  valid: [
    "function read(input) { if (!input) { return; } return input; }",
    "const state = active ? 'active' : 'inactive';",
    "const message = 'else'; // else is just text",
  ],
  invalid: [
    { code: "if (enabled) { start(); } else { stop(); }", errors: [{ messageId: "preferGuard" }] },
    { code: "if (a) { one(); } else if (b) { two(); } else { three(); }", errors: 2 },
    { code: "if (enabled) start(); else stop();", errors: [{ messageId: "preferGuard" }] },
  ],
});
