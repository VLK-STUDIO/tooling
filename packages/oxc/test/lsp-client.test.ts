import { afterEach, expect, it } from "vitest";
import { LanguageServer } from "./lsp-client.js";

const servers: LanguageServer[] = [];
const fixture = String.raw`
let buffer = Buffer.alloc(0);
const send = (message) => {
  const body = Buffer.from(JSON.stringify(message));
  process.stdout.write(Buffer.concat([Buffer.from('Content-Length: ' + body.length + '\r\n\r\n'), body]));
};
process.stdin.on('data', (chunk) => {
  buffer = Buffer.concat([buffer, chunk]);
  while (true) {
    const header = buffer.indexOf('\r\n\r\n');
    if (header < 0) return;
    const length = Number(/Content-Length: (\d+)/i.exec(buffer.subarray(0, header).toString())[1]);
    if (buffer.length < header + 4 + length) return;
    const message = JSON.parse(buffer.subarray(header + 4, header + 4 + length).toString());
    buffer = buffer.subarray(header + 4 + length);
    if (message.method === 'fixture/diagnostics') send({ method: 'textDocument/publishDiagnostics', params: message.params });
    if (message.method === 'fixture/malformed') process.stdout.write('Broken: header\r\n\r\n{}');
    if (message.method === 'shutdown') send({ id: message.id, result: null });
    if (message.method === 'exit') process.exit(0);
  }
});
`;

afterEach(async () => {
  const closed = await Promise.allSettled(servers.splice(0).map((server) => server.close()));
  const failures = closed
    .filter((result) => result.status === "rejected")
    .map((result) => result.reason);
  if (failures.length > 0) {
    throw new AggregateError(failures, "Protocol fixture cleanup failed.");
  }
});

it("keeps concurrent diagnostics waiters for the same URI and version", async () => {
  const server = start();
  const first = server.waitForDiagnostics({ uri: "fixture", version: 1 });
  const second = server.waitForDiagnostics({ uri: "fixture", version: 1 });
  server.notify({
    method: "fixture/diagnostics",
    params: { uri: "fixture", version: 1, diagnostics: [] },
  });
  expect(await Promise.all([first, second])).toEqual([[], []]);
});

it("preserves newer waiters and cached diagnostics when an older version arrives", async () => {
  const server = start();
  const old = server.waitForDiagnostics({ uri: "fixture", version: 1 });
  const next = server.waitForDiagnostics({ uri: "fixture", version: 2 });
  server.notify({
    method: "fixture/diagnostics",
    params: { uri: "fixture", version: 1, diagnostics: [] },
  });
  await old;
  const diagnostics = [{ code: "new", severity: 1, message: "new version" }];
  server.notify({
    method: "fixture/diagnostics",
    params: { uri: "fixture", version: 2, diagnostics },
  });
  expect(await next).toEqual(diagnostics);
  const late = server.waitForDiagnostics({ uri: "fixture", version: 1 });
  server.notify({
    method: "fixture/diagnostics",
    params: { uri: "fixture", version: 1, diagnostics: [] },
  });
  await late;
  expect(await server.waitForDiagnostics({ uri: "fixture", version: 2 })).toEqual(diagnostics);
});

it("rejects outstanding and future work after malformed input and closes idempotently", async () => {
  const server = start();
  const waiting = server.waitForDiagnostics({ uri: "fixture", version: 1 });
  server.notify({ method: "fixture/malformed" });
  await expect(waiting).rejects.toThrow();
  await expect(server.request({ method: "initialize" })).rejects.toThrow("closed");
  const closing = server.close();
  expect(server.close()).toBe(closing);
  await closing;
});

function start() {
  const server = new LanguageServer({
    command: process.execPath,
    args: ["-e", fixture],
    cwd: process.cwd(),
  });
  servers.push(server);
  return server;
}
