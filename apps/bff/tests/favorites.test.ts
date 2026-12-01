import assert from "node:assert/strict";
import test from "node:test";
import type { FavoritesResponse } from "@tvmaze-sa/types/favorites";
import { favoritesStore } from "store/favorites.js";
import { createServers } from "./fixtures/createServers.ts";
import { shows } from "./fixtures/shows.ts";

const emptyFavorites = {
  items: [],
  pagination: { page: 1, size: 3, totalElements: 0, totalPages: 0 },
};

test.beforeEach(() => {
  for (const show of favoritesStore.getAll()) favoritesStore.remove(show.id);
});

test("keeps favorites on the server and returns cards only when reading", async (context) => {
  const server = await createServers(context);
  const empty = await server.apiRequest("/favorites");
  assert.deepEqual(await empty.json(), emptyFavorites);

  const added = await server.apiRequest("/favorites/1", { method: "PUT" });
  assert.equal(added.status, 204);
  assert.equal(await added.text(), "");
  const expected = {
    items: [{ ...shows[0], isFavorite: true }],
    pagination: { page: 1, size: 3, totalElements: 1, totalPages: 1 },
  };
  assert.equal(server.requests[0].pathname, "/shows/1");

  const secondClient = await server.apiRequest("/favorites");
  assert.deepEqual(await secondClient.json(), expected);

  const repeated = await server.apiRequest("/favorites/1", { method: "PUT" });
  assert.equal(repeated.status, 204);
  assert.equal(await repeated.text(), "");
  assert.equal(server.requests.length, 1);
  const removed = await server.apiRequest("/favorites/1", { method: "DELETE" });
  assert.equal(removed.status, 204);
  assert.equal(await removed.text(), "");
  const afterRemoval = await server.apiRequest("/favorites");
  assert.deepEqual(await afterRemoval.json(), emptyFavorites);
  assert.equal(server.requests.length, 1);
});

test("rejects invalid IDs and does not store missing or unavailable shows", async (context) => {
  const server = await createServers(context);
  for (const showId of ["0", "-1", "1.5", "abc", "9007199254740992"]) {
    for (const method of ["PUT", "DELETE"]) {
      const response = await server.apiRequest(`/favorites/${showId}`, {
        method,
      });
      assert.equal(response.status, 400);
      assert.equal(await response.text(), "INVALID_PARAMS");
    }
  }
  assert.equal(server.requests.length, 0);

  const missing = await server.apiRequest("/favorites/999", { method: "PUT" });
  assert.equal(missing.status, 404);
  assert.equal(await missing.text(), "SHOW_NOT_FOUND");
  server.setStatus(503);
  const failed = await server.apiRequest("/favorites/1", { method: "PUT" });
  assert.equal(failed.status, 502);
  assert.equal(await failed.text(), "SERVICE_UNAVAILABLE");
  const response = await server.apiRequest("/favorites");
  const result = (await response.json()) as FavoritesResponse;
  assert.equal(result.pagination.totalElements, 0);
});

test("allows cross-origin favorite mutations from the configured frontend", async (context) => {
  const server = await createServers(context);
  const previousOrigin = process.env.FRONTEND_ORIGIN;
  process.env.FRONTEND_ORIGIN = "https://frontend.test";
  context.after(() => {
    if (previousOrigin === undefined) delete process.env.FRONTEND_ORIGIN;
    else process.env.FRONTEND_ORIGIN = previousOrigin;
  });

  for (const method of ["PUT", "DELETE"]) {
    const preflight = await server.apiRequest("/favorites/1", {
      method: "OPTIONS",
      headers: {
        Origin: "https://frontend.test",
        "Access-Control-Request-Method": method,
      },
    });
    assert.equal(preflight.status, 204);
    assert.equal(
      preflight.headers.get("access-control-allow-origin"),
      "https://frontend.test",
    );
    assert.ok(
      preflight.headers.get("access-control-allow-methods")?.includes(method),
    );
  }
});
