import { Deferred, Effect } from "effect";
import { spawn } from "node:child_process";
import type { ChildProcessWithoutNullStreams } from "node:child_process";

export interface Position {
  line: number;
  character: number;
}
export interface TextEdit {
  range: { start: Position; end: Position };
  newText: string;
}
export interface Diagnostic {
  code: string;
  severity: number;
  message: string;
}

export class LanguageServer {
  private readonly child: ChildProcessWithoutNullStreams;
  private buffer = Buffer.alloc(0);
  private sequence = 0;
  private state: "running" | "closing" | "closed" = "running";
  private closing: Promise<void> | undefined;
  private readonly stopped = Deferred.makeUnsafe<void>();
  private readonly pending = new Map<number, Deferred.Deferred<unknown, Error>>();
  private readonly diagnostics = new Map<string, { version?: number; diagnostics: Diagnostic[] }>();
  private readonly waiting = new Map<
    string,
    Map<number, Set<Deferred.Deferred<Diagnostic[], Error>>>
  >();

  constructor({ command, args, cwd }: { command: string; args: string[]; cwd: string }) {
    this.child = spawn(command, args, { cwd, stdio: "pipe" });
    this.child.stdout.on("data", (chunk: Buffer) => {
      try {
        this.receive(chunk);
      } catch {
        this.failPending();
        this.child.kill("SIGKILL");
      }
    });
    this.child.stderr.resume();
    this.child.stdin.on("error", () => this.failPending());
    this.child.on("error", () => this.failPending());
    this.child.on("close", () => {
      this.failPending();
      Deferred.doneUnsafe(this.stopped, Effect.void);
    });
  }

  request({ method, params }: { method: string; params?: unknown }): Promise<unknown> {
    if (this.state === "closed" || (this.state === "closing" && method !== "shutdown")) {
      return Promise.reject(new Error("Language server is closed."));
    }
    const id = ++this.sequence;
    const deferred = Deferred.makeUnsafe<unknown, Error>();
    this.pending.set(id, deferred);
    const waiting = Deferred.await(deferred).pipe(
      Effect.timeout("10 seconds"),
      Effect.ensuring(Effect.sync(() => this.pending.delete(id))),
    );
    this.send({ jsonrpc: "2.0", id, method, params });
    return Effect.runPromise(waiting);
  }

  notify({ method, params }: { method: string; params?: unknown }) {
    if (this.state === "closed") {
      return;
    }
    this.send({ jsonrpc: "2.0", method, params });
  }

  waitForDiagnostics({ uri, version }: { uri: string; version: number }) {
    if (this.state !== "running") {
      return Promise.reject(new Error("Language server is closed."));
    }
    const saved = this.diagnostics.get(uri);
    if (saved?.version === version) {
      return Promise.resolve(saved.diagnostics);
    }
    const deferred = Deferred.makeUnsafe<Diagnostic[], Error>();
    const versions =
      this.waiting.get(uri) ?? new Map<number, Set<Deferred.Deferred<Diagnostic[], Error>>>();
    const waiters = versions.get(version) ?? new Set<Deferred.Deferred<Diagnostic[], Error>>();
    waiters.add(deferred);
    versions.set(version, waiters);
    this.waiting.set(uri, versions);
    return Effect.runPromise(
      Deferred.await(deferred).pipe(
        Effect.timeout("10 seconds"),
        Effect.ensuring(
          Effect.sync(() => {
            waiters.delete(deferred);
            if (waiters.size === 0) {
              versions.delete(version);
            }
            if (versions.size === 0 && this.waiting.get(uri) === versions) {
              this.waiting.delete(uri);
            }
          }),
        ),
      ),
    );
  }

  close() {
    this.closing ??= this.closeProcess();
    return this.closing;
  }

  private async closeProcess() {
    if (this.state === "closed") {
      await this.waitForStop();
      return;
    }
    this.state = "closing";
    await this.request({ method: "shutdown" }).catch(() => {});
    this.notify({ method: "exit" });
    this.child.stdin.end();
    await this.waitForStop();
    this.failPending();
  }

  private waitForStop() {
    return Effect.runPromise(
      Deferred.await(this.stopped).pipe(
        Effect.timeout("1 second"),
        Effect.catch(() =>
          Effect.sync(() => this.child.kill("SIGKILL")).pipe(
            Effect.andThen(Deferred.await(this.stopped)),
            Effect.timeout("1 second"),
            Effect.catch(() => Effect.void),
          ),
        ),
      ),
    );
  }

  private send(message: object) {
    const body = Buffer.from(JSON.stringify(message));
    this.child.stdin.write(
      Buffer.concat([Buffer.from("Content-Length: " + body.length + "\r\n\r\n"), body]),
    );
  }

  private receive(chunk: Buffer) {
    this.buffer = Buffer.concat([this.buffer, chunk]);
    while (true) {
      const header = this.buffer.indexOf("\r\n\r\n");
      if (header < 0) {
        return;
      }
      const match = /Content-Length: (\d+)/i.exec(this.buffer.subarray(0, header).toString());
      if (!match) {
        throw new Error("Language server message has no content length.");
      }
      const length = Number(match[1]);
      const end = header + 4 + length;
      if (this.buffer.length < end) {
        return;
      }
      const message = JSON.parse(this.buffer.subarray(header + 4, end).toString()) as RpcMessage;
      this.buffer = this.buffer.subarray(end);
      this.handle(message);
    }
  }

  private handle(message: RpcMessage) {
    if (message.method === "textDocument/publishDiagnostics") {
      const data = message.params as { uri: string; version?: number; diagnostics: Diagnostic[] };
      const saved = this.diagnostics.get(data.uri);
      if (
        saved?.version === undefined ||
        (data.version !== undefined && data.version >= saved.version)
      ) {
        this.diagnostics.set(data.uri, data);
      }
      if (data.version !== undefined) {
        for (const waiting of this.waiting.get(data.uri)?.get(data.version) ?? []) {
          Deferred.doneUnsafe(waiting, Effect.succeed(data.diagnostics));
        }
      }
      return;
    }
    if (message.method && message.id !== undefined) {
      this.send({ jsonrpc: "2.0", id: message.id, result: null });
      return;
    }
    if (typeof message.id === "number") {
      const pending = this.pending.get(message.id);
      if (pending) {
        Deferred.doneUnsafe(
          pending,
          message.error
            ? Effect.fail(new Error(message.error.message))
            : Effect.succeed(message.result),
        );
      }
    }
  }

  private failPending() {
    this.state = "closed";
    for (const deferred of this.pending.values()) {
      Deferred.doneUnsafe(
        deferred,
        Effect.fail(new Error("Language server exited before completing the request.")),
      );
    }
    for (const versions of this.waiting.values()) {
      for (const waiters of versions.values()) {
        for (const waiting of waiters) {
          Deferred.doneUnsafe(
            waiting,
            Effect.fail(new Error("Language server exited before publishing diagnostics.")),
          );
        }
      }
    }
  }
}

export function applyTextEdits({ text, edits }: { text: string; edits: TextEdit[] }) {
  const replacements = edits.map((edit) => ({
    start: offset({ text, position: edit.range.start }),
    end: offset({ text, position: edit.range.end }),
    text: edit.newText,
  }));
  // oxlint-disable-next-line max-params -- Array.sort compares two edits to apply replacements from the end.
  replacements.sort((left, right) => right.start - left.start);
  for (const edit of replacements) {
    text = text.slice(0, edit.start) + edit.text + text.slice(edit.end);
  }
  return text;
}

export function documentEnd(text: string): Position {
  const lines = text.split("\n");
  return { line: lines.length - 1, character: lines.at(-1)?.length ?? 0 };
}

interface RpcMessage {
  id?: number | string;
  method?: string;
  params?: unknown;
  result?: unknown;
  error?: { message: string };
}

function offset({ text, position }: { text: string; position: Position }) {
  const lines = text.split("\n");
  let start = 0;
  for (const line of lines.slice(0, position.line)) {
    start += line.length + 1;
  }
  return start + position.character;
}
