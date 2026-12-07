import { authenticate, deferred } from "./fixtures/client";
import assert from "node:assert/strict";
import test from "node:test";
import { getSessionUser } from "store/session/sessionStore";
import { logout } from "App/Header/logic/tasks/logout";

test("a late logout does not clear a newer local session", async (context) => {
  authenticate();
  const response = deferred<Response>();
  context.mock.method(globalThis, "fetch", () => response.promise);
  const request = logout();
  authenticate("bob@example.com");
  response.resolve(new Response(null, { status: 204 }));
  await request;
  assert.equal(getSessionUser()?.email, "bob@example.com");
});
