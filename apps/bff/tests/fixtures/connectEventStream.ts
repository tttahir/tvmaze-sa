import assert from "node:assert/strict";
import type { TestContext } from "node:test";
import type { ServerMessage } from "@tvmaze-sa/types/serverMessages";

export async function connectEventStream(
  baseUrl: string,
  context: TestContext,
) {
  const controller = new AbortController();
  const close = () => controller.abort();
  context.after(close);
  const response = await fetch(baseUrl + "/api/events", {
    signal: controller.signal,
  });
  assert.equal(response.status, 200);
  assert.match(
    response.headers.get("content-type") ?? "",
    /text\/event-stream/,
  );
  assert.ok(response.body);
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  return {
    close,
    async nextMessage(): Promise<ServerMessage> {
      while (true) {
        const end = buffer.indexOf("\n\n");
        if (end !== -1) {
          const message = buffer.slice(0, end);
          buffer = buffer.slice(end + 2);
          if (!message.startsWith("data: ")) continue;
          return JSON.parse(message.slice("data: ".length)) as ServerMessage;
        }
        const chunk = await reader.read();
        assert.equal(chunk.done, false, "The event stream ended unexpectedly");
        buffer += decoder.decode(chunk.value, { stream: true });
      }
    },
  };
}
