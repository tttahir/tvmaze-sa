import assert from "node:assert/strict";
import test from "node:test";
import { createServers } from "./fixtures/createServers.ts";
import { loginSession } from "./fixtures/loginSession.ts";

test("rotates the cookie on login and revokes the previous session", async (context) => {
  const server = await createServers(context);
  const first = await loginSession(server, "alice@example.com");
  const second = await loginSession(server, "bob@example.com", first.cookie);
  assert.notEqual(first.cookie, second.cookie);
  const old = await server.apiRequest("/sessions/current", {
    headers: { Cookie: first.cookie },
  });
  assert.equal(old.status, 401);
  const current = await server.apiRequest("/sessions/current", {
    headers: { Cookie: second.cookie },
  });
  assert.deepEqual(await current.json(), second.data);
});

test("logout is idempotent and expires the cookie with matching attributes", async (context) => {
  const server = await createServers(context);
  const session = await loginSession(server, "alice@example.com");
  for (const cookie of [
    session.cookie,
    session.cookie,
    "auth_session_id=unknown",
    "",
  ]) {
    const response = await server.apiRequest("/sessions/logout", {
      method: "POST",
      headers: { Cookie: cookie },
    });
    assert.equal(response.status, 204);
    const expired = response.headers.get("set-cookie") ?? "";
    assert.match(expired, /^auth_session_id=;/);
    assert.match(expired, /; Path=\/api(?:;|$)/);
    assert.match(expired, /; HttpOnly(?:;|$)/);
    assert.match(expired, /; SameSite=Lax(?:;|$)/);
    assert.match(expired, /; Expires=Thu, 01 Jan 1970 00:00:00 GMT(?:;|$)/);
  }
});

test("uses Secure in production and supports local HTTP development", async (context) => {
  const server = await createServers(context);
  const previous = process.env.NODE_ENV;
  context.after(() => {
    if (previous === undefined) delete process.env.NODE_ENV;
    else process.env.NODE_ENV = previous;
  });
  for (const environment of ["development", "production"]) {
    process.env.NODE_ENV = environment;
    const session = await loginSession(server, "alice@example.com");
    const isSecure = /; Secure(?:;|$)/.test(session.setCookie);
    assert.equal(isSecure, environment === "production");
    const logout = await server.apiRequest("/sessions/logout", {
      method: "POST",
      headers: { Cookie: session.cookie },
    });
    assert.equal(
      /; Secure(?:;|$)/.test(logout.headers.get("set-cookie") ?? ""),
      isSecure,
    );
  }
});
