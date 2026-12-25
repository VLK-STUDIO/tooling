import { createRuleTester } from "../../test/rule-tester.ts";
import { singleParameterFunctions } from "./single-parameter-functions.ts";

createRuleTester().run("single-parameter-functions", singleParameterFunctions, {
  valid: [
    "function empty() {}",
    "function read(input: { key: string; environment: string }) {}",
    "function read(this: Store, key: string) {}",
    "items.sort((left, right) => left - right);",
    "items.map(function (item, index) { return index; });",
    "new Proxy(target, { get(object, key) { return object[key]; } });",
    "const server = serve({ fetch: (request, environment) => respond(request) });",
    "const store = create<State>()((set, get) => ({ value: 1 }));",
    'it.each([[1, 2]])("adds", (left, right) => {});',
    "const read = vi.fn((key: string, environment: string) => key);",
    "const compare: Comparator = (left, right) => left - right;",
    "const compare = ((left, right) => left - right) satisfies Comparator;",
    "export default { fetch(request, environment) {} } satisfies Handler;",
    "function closing(input: Input): CloseHandler { if (input) { return (open, details) => {}; } return ignore; }",
    "const closing = (input: Input): CloseHandler => (open, details) => {};",
    'const read = Effect.fn("read")(function* (key: string) {}, (effect, key) => effect);',
    "const read = Effect.fn(function* (key: string) {}, (effect, key) => effect, (effect, key) => effect);",
    "const read = Effect.fnUntraced(function* (key: string) {}, (effect, key) => effect);",
    "socket.onclose = (code, reason) => {};",
    "class Local extends Base { override read(key: string, environment: string) {} }",
    "class Local { compare: Comparator = (left, right) => left - right; }",
    "function open(...inputs: string[]) {}",
    "open((...inputs: [Input]) => {});",
    "open((...inputs: readonly [Input]) => {});",
    "function open(...inputs: readonly string[]) {}",
    "function forward(...inputs: Parameters<typeof open>) {}",
    "declare function external(left: string, right: string): void;",
    {
      filename: "view.tsx",
      code: "const view = <List render={(item, index) => index} />;",
    },
  ],
  invalid: [
    {
      code: "function read(key: string, environment: string) {}",
      errors: [{ messageId: "encapsulate" }],
    },
    {
      code: "function read(this: Store, key: string, environment: string) {}",
      errors: [{ messageId: "encapsulate" }],
    },
    {
      code: "export const read = (key: string, environment: string) => key;",
      errors: [{ messageId: "encapsulate" }],
    },
    {
      code: "const read: (key: string, environment: string) => string = (key, environment) => key;",
      errors: [{ messageId: "encapsulate" }],
    },
    {
      code: "function closing(input: Input) { return (open: boolean, details: Details) => {}; }",
      errors: [{ messageId: "encapsulate" }],
    },
    {
      code: "const closing = (input: Input) => (open: boolean, details: Details) => {};",
      errors: [{ messageId: "encapsulate" }],
    },
    {
      code: "function read(): (key: string, environment: string) => string { return (key, environment) => key; }",
      errors: [{ messageId: "encapsulate" }],
    },
    {
      code: "class Store { read(key: string, environment: string) {} }",
      errors: [{ messageId: "encapsulate" }],
    },
    {
      code: "class Store { constructor(key: string, environment: string) {} }",
      errors: [{ messageId: "encapsulate" }],
    },
    {
      code: "abstract class Store { abstract read(key: string, environment: string): void; }",
      errors: [{ messageId: "encapsulate" }],
    },
    {
      code: "const store = { read(key: string, environment: string) {} };",
      errors: [{ messageId: "encapsulate" }],
    },
    {
      code: "const save = useCallback((key: string, value: string) => {}, []);",
      errors: [{ messageId: "encapsulate" }],
    },
    {
      code: "const save = React.useCallback((key: string, value: string) => {}, []);",
      errors: [{ messageId: "encapsulate" }],
    },
    {
      code: 'const read = Effect.fn("read")(function* (key: string, environment: string) {});',
      errors: [{ messageId: "encapsulate" }],
    },
    {
      code: 'const read = Effect.fn("read")(function* (key: string, environment: string) {}, (effect, key) => effect);',
      errors: [{ messageId: "encapsulate" }],
    },
    {
      code: "const read = Effect.fn({ self: this }, function* (key: string, environment: string) {});",
      errors: [{ messageId: "encapsulate" }],
    },
    {
      code: "const total = ((left: number, right: number) => left + right)(1, 2);",
      errors: [{ messageId: "encapsulate" }],
    },
    {
      code: "function read(...inputs: [key: string, environment: string]) {}",
      errors: [{ messageId: "declareDirectly" }],
    },
    {
      code: "function read(...inputs: readonly [key: string, environment: string]) {}",
      errors: [{ messageId: "declareDirectly" }],
    },
    {
      code: "open((...inputs: [Input, Context]) => {});",
      errors: [{ messageId: "declareDirectly" }],
    },
  ],
});
