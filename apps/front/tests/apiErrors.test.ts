import { authenticate } from "./fixtures/client";
import assert from "node:assert/strict";
import test from "node:test";
import { Api } from "lib/api/core/Api";
import { ApiError } from "lib/api/core/ApiError";
import { login } from "App/LoginPage/logic/tasks/login";
import { restoreSession } from "App/logic/tasks/restoreSession";
import { getSessionStatus } from "store/sessionStore";

const api = new Api({ baseUrl: "http://client.test/api" });

for (const [code, status] of [
  ["INVALID_PARAMS", 400],
  ["UNAUTHORIZED", 401],
  ["SERVICE_UNAVAILABLE", 503],
] as const) {
  test(`returns ${code} from an unsuccessful response`, async (context) => {
    context.mock.method(
      globalThis,
      "fetch",
      async () => new Response(code, { status }),
    );
    assert.equal(await api.request("/test"), code);
  });
}

test("unknown errors keep the HTTP response and readable body", async (context) => {
  const response = new Response("Bad Gateway", { status: 502 });
  context.mock.method(globalThis, "fetch", async () => response);
  await assert.rejects(api.request("/test"), (error: unknown) => {
    assert.ok(error instanceof ApiError);
    assert.equal(error.status, 502);
    assert.equal(error.response, response);
    return true;
  });
  assert.equal(await response.text(), "Bad Gateway");
});

test("network failures remain exceptions", async (context) => {
  const error = new TypeError("Failed to fetch");
  context.mock.method(globalThis, "fetch", async () => {
    throw error;
  });
  await assert.rejects(api.request("/test"), (actual) => actual === error);
});

test("successful JSON responses are returned unchanged", async (context) => {
  const data = { user: { email: "alice@example.com" } };
  context.mock.method(globalThis, "fetch", async () => Response.json(data));
  assert.deepEqual(await api.request("/test"), data);
});

test("204 responses return undefined", async (context) => {
  context.mock.method(
    globalThis,
    "fetch",
    async () => new Response(null, { status: 204 }),
  );
  assert.equal(await api.request<void>("/test"), undefined);
});

test("unauthorized session restoration switches to guest", async (context) => {
  authenticate();
  context.mock.method(
    globalThis,
    "fetch",
    async () => new Response("UNAUTHORIZED", { status: 401 }),
  );
  await restoreSession();
  assert.equal(getSessionStatus(), "GUEST");
});

test("login preserves the invalid parameters error", async (context) => {
  context.mock.method(
    globalThis,
    "fetch",
    async () => new Response("INVALID_PARAMS", { status: 400 }),
  );
  assert.deepEqual(await login("invalid"), { errorCode: "INVALID_PARAMS" });
});
