import assert from "node:assert/strict";
import test from "node:test";
import type { FavoritesResponse } from "@tvmaze-sa/types/favorites";
import { favoritesStore } from "store/favorites.js";
import { createAuthenticatedServer as createServers } from "./fixtures/createAuthenticatedServer.ts";
import { shows } from "./fixtures/shows.ts";

const emptyFavorites = {
  items: [],
  pagination: { page: 1, size: 3, totalElements: 0, totalPages: 0 },
};

test.beforeEach(() => {
  for (const email of Object.keys(favoritesStore)) delete favoritesStore[email];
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
  assert.equal(await missing.text(), "NOT_FOUND");
  server.setStatus(503);
  const failed = await server.apiRequest("/favorites/1", { method: "PUT" });
  assert.equal(failed.status, 503);
  assert.equal(await failed.text(), "SERVICE_UNAVAILABLE");

  const response = await server.apiRequest("/favorites");
  const result = (await response.json()) as FavoritesResponse;
  assert.equal(result.pagination.totalElements, 0);
});

test("adds a cached show without an upstream request when TVmaze is unavailable", async (context) => {
  const server = await createServers(context);
  const search = await server.search("query=cached-favorite");
  const show = search.items[0];
  server.setStatus(503);

  const added = await server.apiRequest(`/favorites/${show.id}`, {
    method: "PUT",
  });
  assert.equal(added.status, 204);
  const response = await server.apiRequest("/favorites");
  const result = (await response.json()) as FavoritesResponse;
  assert.deepEqual(result.items, [{ ...show, isFavorite: true }]);
  assert.equal(server.requests.length, 1);
});
