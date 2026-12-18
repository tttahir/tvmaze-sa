import assert from "node:assert/strict";
import test from "node:test";
import { sessionsStore } from "store/sessions.js";
import { createServers } from "./fixtures/createServers.ts";
import { loginSession } from "./fixtures/loginSession.ts";

test("rejects invalid email and malformed JSON without creating a session", async (context) => {
  const server = await createServers(context);
  const setSession = context.mock.method(
    sessionsStore,
    "set",
    sessionsStore.set,
  );
  const bodies = [
    {},
    [],
    null,
    { email: null },
    { email: 123 },
    { email: [] },
    { email: "" },
    { email: " " },
    { email: "invalid" },
    { email: "a@@example.com" },
    { email: "a b@example.com" },
    { email: "a".repeat(255) + "@example.com" },
  ];
  for (const body of bodies) {
    const response = await server.apiRequest("/sessions/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    assert.equal(response.status, 400);
    assert.equal(await response.text(), "INVALID_PARAMS");
    assert.equal(response.headers.get("set-cookie"), null);
  }
  for (const body of ["{", "x".repeat(3000)]) {
    const response = await server.apiRequest("/sessions/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
    });
    assert.equal(response.status, 400);
    assert.equal(await response.text(), "INVALID_PARAMS");
  }
  const form = await server.apiRequest("/sessions/login", {
    method: "POST",
    body: "email=alice@example.com",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
  });
  assert.equal(form.status, 400);
  assert.equal(setSession.mock.callCount(), 0);
});

test("rejects unknown, malformed and prototype-like session IDs", async (context) => {
  const server = await createServers(context);
  for (const cookie of [
    "auth_session_id=unknown",
    "auth_session_id=",
    "auth_session_id=%ZZ",
    "auth_session_id=__proto__",
    "auth_session_id=constructor",
    "notauth_session_id=unknown",
  ]) {
    const response = await server.apiRequest("/sessions/current", {
      headers: { Cookie: cookie },
    });
    assert.equal(response.status, 401, cookie);
    assert.equal(await response.text(), "UNAUTHORIZED");
  }
});

test("a failed login leaves the existing session valid", async (context) => {
  const server = await createServers(context);
  const session = await loginSession(server, "alice@example.com");
  const failed = await server.apiRequest("/sessions/login", {
    method: "POST",
    headers: { Cookie: session.cookie, "Content-Type": "application/json" },
    body: JSON.stringify({ email: "invalid" }),
  });
  assert.equal(failed.status, 400);
  const current = await server.apiRequest("/sessions/current", {
    headers: { Cookie: session.cookie },
  });
  assert.deepEqual(await current.json(), session.data);
});
