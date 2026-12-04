import assert from "node:assert/strict";
import test from "node:test";
import { createServers } from "./fixtures/createServers.ts";

test("allows credentialed cookie checks only for the configured frontend origin", async (context) => {
  const server = await createServers(context);
  const previousOrigin = process.env.FRONTEND_ORIGIN;
  process.env.FRONTEND_ORIGIN = "https://frontend.test";
  context.after(() => {
    if (previousOrigin === undefined) delete process.env.FRONTEND_ORIGIN;
    else process.env.FRONTEND_ORIGIN = previousOrigin;
  });

  for (const method of ["GET", "POST", "DELETE"]) {
    const response = await server.apiRequest("/cookie-checks", {
      method,
      headers: { Origin: "https://frontend.test" },
    });
    assert.equal(
      response.headers.get("access-control-allow-origin"),
      "https://frontend.test",
    );
    assert.equal(
      response.headers.get("access-control-allow-credentials"),
      "true",
    );
    assert.match(response.headers.get("vary") ?? "", /Origin/);
    await response.text();

    const preflight = await server.apiRequest("/cookie-checks", {
      method: "OPTIONS",
      headers: {
        Origin: "https://frontend.test",
        "Access-Control-Request-Method": method,
      },
    });
    assert.equal(preflight.status, 204);
    assert.equal(
      preflight.headers.get("access-control-allow-credentials"),
      "true",
    );
    assert.ok(
      preflight.headers.get("access-control-allow-methods")?.includes(method),
    );
  }

  const untrusted = await server.apiRequest("/cookie-checks", {
    headers: { Origin: "https://untrusted.test" },
  });
  assert.equal(untrusted.headers.get("access-control-allow-origin"), null);
  assert.equal(untrusted.headers.get("access-control-allow-credentials"), null);
});
