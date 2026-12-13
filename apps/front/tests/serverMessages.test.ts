import "./fixtures/client";
import assert from "node:assert/strict";
import test from "node:test";
import { serverMessagesApi } from "lib/api";
import { getFeatureFlag, setFeatureFlags } from "lib/featureFlags";
import { handleServerMessage } from "App/ServerMessageListener/logic/tasks/handleServerMessage";
import { mockEventSource, TestEventSource } from "./fixtures/serverMessages";

test.beforeEach((context) => {
  mockEventSource(context);
  setFeatureFlags({});
});

test("the subscription accepts arbitrary message types and payloads", (context) => {
  const messages: unknown[] = [];
  const stop = serverMessagesApi.subscribe((message) => messages.push(message));
  context.after(stop);
  const source = TestEventSource.connections[0];
  const message = { type: "OTHER_MESSAGE", payload: 42 };

  source.emit(message);
  assert.deepEqual(messages, [message]);

  for (const invalidMessage of [
    null,
    [],
    {},
    { type: 42, payload: {} },
    { type: "OTHER_MESSAGE" },
    { payload: {} },
  ]) {
    source.emit(invalidMessage);
  }
  assert.deepEqual(messages, [message]);
});

test("the subscription dispatches messages and closes its connection on cleanup", (context) => {
  let cleanup = serverMessagesApi.subscribe(handleServerMessage);
  context.after(() => cleanup());

  assert.equal(TestEventSource.connections.length, 1);
  const source = TestEventSource.connections[0];
  assert.equal(source.url, "http://client.test/api/events");
  source.emit({
    type: "FEATURE_FLAGS_UPDATED",
    payload: { isNewShowCardsEnabled: true, isCompactSearchEnabled: true },
  });
  assert.equal(getFeatureFlag("isNewShowCardsEnabled"), true);
  assert.equal(getFeatureFlag("isCompactSearchEnabled"), true);

  cleanup();
  assert.equal(source.isClosed, true);
  source.emit({
    type: "FEATURE_FLAGS_UPDATED",
    payload: { isNewShowCardsEnabled: false },
  });
  assert.equal(getFeatureFlag("isNewShowCardsEnabled"), true);

  // StrictMode can start the effect again after its first cleanup.
  cleanup = serverMessagesApi.subscribe(handleServerMessage);
  assert.equal(
    TestEventSource.connections.filter((connection) => !connection.isClosed)
      .length,
    1,
  );
  TestEventSource.connections[1].emit({
    type: "FEATURE_FLAGS_UPDATED",
    payload: { isNewShowCardsEnabled: false },
  });
  assert.equal(getFeatureFlag("isNewShowCardsEnabled"), false);
  assert.equal(getFeatureFlag("isCompactSearchEnabled"), false);
});

test("invalid and unknown messages preserve the last valid flags", (context) => {
  const stop = serverMessagesApi.subscribe(handleServerMessage);
  context.after(stop);
  const source = TestEventSource.connections[0];
  source.emit({
    type: "FEATURE_FLAGS_UPDATED",
    payload: { isNewShowCardsEnabled: true },
  });
  for (const message of [
    null,
    [],
    {},
    { type: "UNKNOWN", payload: {} },
    { type: "FEATURE_FLAGS_UPDATED", payload: null },
    { type: "FEATURE_FLAGS_UPDATED", payload: [] },
    {
      type: "FEATURE_FLAGS_UPDATED",
      payload: { isNewShowCardsEnabled: "false" },
    },
  ]) {
    source.emit(message);
    assert.equal(getFeatureFlag("isNewShowCardsEnabled"), true);
  }
  source.emitRaw("invalid json");
  assert.equal(getFeatureFlag("isNewShowCardsEnabled"), true);
});
