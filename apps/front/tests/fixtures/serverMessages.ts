import type { TestContext } from "node:test";

export class TestEventSource {
  static connections: TestEventSource[] = [];
  readonly url: string;
  readonly options?: EventSourceInit;
  isClosed = false;
  onmessage: ((event: Pick<MessageEvent<string>, "data">) => void) | null =
    null;

  constructor(url: string | URL, options?: EventSourceInit) {
    this.url = String(url);
    this.options = options;
    TestEventSource.connections.push(this);
  }

  emit(message: unknown): void {
    this.emitRaw(JSON.stringify(message));
  }

  emitRaw(data: string): void {
    this.onmessage?.({ data });
  }

  close(): void {
    this.isClosed = true;
  }
}

export function mockEventSource(context: TestContext): void {
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, "EventSource");
  TestEventSource.connections = [];
  Object.defineProperty(globalThis, "EventSource", {
    value: TestEventSource,
    configurable: true,
  });
  context.after(() => {
    if (descriptor)
      Object.defineProperty(globalThis, "EventSource", descriptor);
    else Reflect.deleteProperty(globalThis, "EventSource");
  });
}
