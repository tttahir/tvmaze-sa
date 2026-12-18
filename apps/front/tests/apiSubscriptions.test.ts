import "./fixtures/client";
import assert from "node:assert/strict";
import test from "node:test";
import { Api } from "lib/api/core/Api";
import { mockEventSource, TestEventSource } from "./fixtures/serverMessages";

test("requests and subscriptions share the configured base URL", async (context) => {
  mockEventSource(context);
  const api = new Api({
    baseUrl: "https://backend.test/custom-api///",
    credentials: "include",
  });
  const messages: unknown[] = [];
  const stop = api.subscribe("/events", (message) => messages.push(message));
  context.after(stop);
  const source = TestEventSource.connections[0];
  assert.equal(source.url, "https://backend.test/custom-api/events");
  assert.equal(source.options?.withCredentials, true);
  source.emitRaw("invalid json");
  assert.deepEqual(messages, []);
  source.emit({ type: "OTHER_MESSAGE", payload: 42 });
  assert.deepEqual(messages, [{ type: "OTHER_MESSAGE", payload: 42 }]);

  context.mock.method(globalThis, "fetch", async (url, options) => {
    assert.equal(
      String(url),
      "https://backend.test/custom-api/checks?isEnabled=false&page=2",
    );
    assert.equal(options?.credentials, "include");
    return Response.json({ isHealthy: true });
  });
  assert.deepEqual(
    await api.request("/checks", { params: { isEnabled: false, page: 2 } }),
    { isHealthy: true },
  );

  stop();
  assert.equal(source.isClosed, true);
  source.emit({ type: "OTHER_MESSAGE", payload: 43 });
  assert.equal(messages.length, 1);
});
