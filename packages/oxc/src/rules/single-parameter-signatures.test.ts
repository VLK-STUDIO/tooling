import { createRuleTester } from "../../test/rule-tester.ts";
import { singleParameterSignatures } from "./single-parameter-signatures.ts";

createRuleTester().run("single-parameter-signatures", singleParameterSignatures, {
  valid: [
    "interface Port { read(): void; write(input: { key: string; value: string }): void; }",
    "interface Callable { (input: string): string; }",
    "interface Factory { new (input: string): object; }",
    "interface WithReceiver { read(this: WithReceiver, input: string): void; }",
    "interface WithReceiver { (this: WithReceiver, input: string): void; }",
  ],
  invalid: [
    {
      code: "interface Port { read(this: Port, key: string, environment: string): void; }",
      errors: [{ messageId: "encapsulate" }],
    },
    {
      code: "interface Port { read(key: string, environment: string): void; }",
      errors: [{ messageId: "encapsulate" }],
    },
    {
      code: "interface Callable { (left: number, right: number): number; }",
      errors: [{ messageId: "encapsulate" }],
    },
    {
      code: "interface Factory { new (left: number, right: number): object; }",
      errors: [{ messageId: "encapsulate" }],
    },
  ],
});
