import assert from "node:assert/strict";
import test from "node:test";
import type { SearchShowsResponse } from "@tvmaze-sa/types/shows";
import { createServers } from "./fixtures/createServers.ts";
import { loginSession } from "./fixtures/loginSession.ts";

test("requires a valid session for every favorites operation", async (context) => {
  const server = await createServers(context);
  const session = await loginSession(server, "access@example.com");
  await server.apiRequest("/sessions/logout", {
    method: "POST",
    headers: { Cookie: session.cookie },
  });

  for (const cookie of [
    "",
    "auth_session_id=unknown",
    "auth_session_id=%ZZ",
    "auth_session_id=__proto__",
    session.cookie,
  ]) {
    for (const [method, path] of [
      ["GET", "/favorites"],
      ["PUT", "/favorites/1"],
      ["DELETE", "/favorites/1"],
    ]) {
      const response = await server.apiRequest(path, {
        method,
        headers: { Cookie: cookie },
      });
      assert.equal(response.status, 401);
      assert.equal(await response.text(), "UNAUTHORIZED");
      assert.equal(response.headers.get("cache-control"), "no-store");
    }
  }
  assert.equal(server.requests.length, 0);
});

test("keeps guest search available with invalid and missing sessions", async (context) => {
  const server = await createServers(context);
  for (const cookie of ["", "auth_session_id=unknown", "auth_session_id=%ZZ"]) {
    const response = await server.apiRequest("/shows?query=guest-access", {
      headers: { Cookie: cookie },
    });
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("cache-control"), "no-store");
    const data = (await response.json()) as SearchShowsResponse;
    assert.ok(data.items.every((show) => !show.isFavorite));
  }
  assert.equal(server.requests.length, 1);
});
