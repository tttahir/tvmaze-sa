import assert from "node:assert/strict";
import test from "node:test";
import { createServers } from "./fixtures/createServers.ts";

test("sets a fresh HTTPS HttpOnly cookie and reads it only from the Cookie header", async (context) => {
  const server = await createServers(context);
  const initial = await server.apiRequest("/cookie-checks");
  assert.deepEqual(await initial.json(), { checkId: null });

  const created = await server.apiRequest("/cookie-checks", { method: "POST" });
  assert.equal(created.status, 201);
  assert.equal(created.headers.get("cache-control"), "no-store");
  const { checkId } = (await created.json()) as { checkId: string };
  const cookie = created.headers.get("set-cookie")!;
  assert.ok(checkId);
  assert.ok(cookie.startsWith(`tvmazeCookieCheck=${checkId};`));
  assert.match(cookie, /; Path=\/api\/cookie-checks(?:;|$)/);
  assert.match(cookie, /; Max-Age=300(?:;|$)/);
  assert.match(cookie, /; HttpOnly(?:;|$)/);
  assert.match(cookie, /; Secure(?:;|$)/);
  assert.match(cookie, /; SameSite=None(?:;|$)/);
  assert.doesNotMatch(cookie, /; Domain=/);

  const returned = await server.apiRequest("/cookie-checks", {
    headers: { Cookie: `unrelated=1; ${cookie.split(";")[0]}; another=2` },
  });
  assert.deepEqual(await returned.json(), { checkId });
  assert.equal(returned.headers.get("cache-control"), "no-store");

  const missing = await server.apiRequest(`/cookie-checks?checkId=${checkId}`, {
    headers: { Cookie: `pretvmazeCookieCheck=${checkId}` },
  });
  assert.deepEqual(await missing.json(), { checkId: null });

  const repeated = await server.apiRequest("/cookie-checks", {
    method: "POST",
  });
  assert.notEqual(
    ((await repeated.json()) as { checkId: string }).checkId,
    checkId,
  );
  assert.equal(server.requests.length, 0);
});

test("expires the same cookie and returns an empty uncached response", async (context) => {
  const server = await createServers(context);
  const response = await server.apiRequest("/cookie-checks", {
    method: "DELETE",
  });
  assert.equal(response.status, 204);
  assert.equal(await response.text(), "");
  assert.equal(response.headers.get("cache-control"), "no-store");
  const cookie = response.headers.get("set-cookie")!;
  assert.ok(cookie.startsWith("tvmazeCookieCheck=;"));
  assert.match(cookie, /; Path=\/api\/cookie-checks(?:;|$)/);
  assert.match(cookie, /; Expires=Thu, 01 Jan 1970 00:00:00 GMT(?:;|$)/);
  assert.match(cookie, /; HttpOnly(?:;|$)/);
  assert.match(cookie, /; Secure(?:;|$)/);
  assert.match(cookie, /; SameSite=None(?:;|$)/);
});
