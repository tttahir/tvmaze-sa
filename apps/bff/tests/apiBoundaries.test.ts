import assert from "node:assert/strict";
import test from "node:test";
import { createServers } from "./fixtures/createServers.ts";

test("serves the API while leaving frontend pages and assets to Nginx", async (context) => {
  const server = await createServers(context);
  const health = await server.apiRequest("/health-checks");
  assert.deepEqual(await health.json(), { isHealthy: true });

  for (const path of ["/", "/index.html", "/favicon.svg", "/assets/app.js"]) {
    const response = await fetch(`${server.baseUrl}${path}`);
    assert.equal(response.status, 404, path);
  }
});
