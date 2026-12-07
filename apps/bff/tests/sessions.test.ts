import assert from "node:assert/strict";
import test from "node:test";
import { createServers } from "./fixtures/createServers.ts";
import { loginSession } from "./fixtures/loginSession.ts";

test("logs in through BFF and restores the normalized user from an HttpOnly session", async (context) => {
  const server = await createServers(context);
  const guest = await server.apiRequest("/sessions/current");
  assert.equal(guest.status, 401);
  assert.equal(await guest.text(), "UNAUTHORIZED");
  assert.equal(guest.headers.get("cache-control"), "no-store");

  const session = await loginSession(server, " Alice@Example.COM ");
  assert.deepEqual(session.data, { user: { email: "alice@example.com" } });
  assert.match(session.setCookie, /^auth_session_id=[\da-f-]+;/);
  assert.match(session.setCookie, /; HttpOnly(?:;|$)/);
  assert.match(session.setCookie, /; SameSite=Lax(?:;|$)/);
  assert.match(session.setCookie, /; Path=\/api(?:;|$)/);
  assert.doesNotMatch(session.setCookie, /; (?:Max-Age|Expires|Domain)=/);

  const current = await server.apiRequest("/sessions/current", {
    headers: { Cookie: `other=1; ${session.cookie}; another=2` },
  });
  assert.equal(current.status, 200);
  assert.equal(current.headers.get("cache-control"), "no-store");
  assert.deepEqual(await current.json(), session.data);
  assert.equal((await server.apiRequest("/sessions/current")).status, 401);
  assert.equal(server.requests.length, 0);
});

test("keeps independent client sessions and logs out only the current one", async (context) => {
  const server = await createServers(context);
  const alice = await loginSession(server, "alice@example.com");
  const bob = await loginSession(server, "bob@example.com");
  assert.notEqual(alice.cookie, bob.cookie);

  const logout = await server.apiRequest("/sessions/logout", {
    method: "POST",
    headers: { Cookie: alice.cookie },
  });
  assert.equal(logout.status, 204);
  assert.equal(await logout.text(), "");
  assert.match(logout.headers.get("set-cookie") ?? "", /^auth_session_id=;/);
  const expired = await server.apiRequest("/sessions/current", {
    headers: { Cookie: alice.cookie },
  });
  assert.equal(expired.status, 401);
  const currentBob = await server.apiRequest("/sessions/current", {
    headers: { Cookie: bob.cookie },
  });
  assert.deepEqual(await currentBob.json(), bob.data);
});
