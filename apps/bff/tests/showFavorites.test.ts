import assert from "node:assert/strict";
import test from "node:test";
import { favoritesStore } from "store/favorites.js";
import { createAuthenticatedServer as createServers } from "./fixtures/createAuthenticatedServer.ts";

test.beforeEach(() => {
  for (const email of Object.keys(favoritesStore)) delete favoritesStore[email];
});

test("returns current favorite flags in cached searches across favorites pages", async (context) => {
  const server = await createServers(context);
  const query = "query=favorite-flags&page=3";
  const initial = await server.search(query);
  assert.deepEqual(
    initial.items.map(({ id, isFavorite }) => ({ id, isFavorite })),
    [{ id: 7, isFavorite: false }],
  );

  for (const id of [7, 1, 3, 6]) {
    const response = await server.apiRequest(`/favorites/${id}`, {
      method: "PUT",
    });
    assert.equal(response.status, 204);
  }

  const added = await server.search(query);
  assert.deepEqual(
    added.items.map(({ id, isFavorite }) => ({ id, isFavorite })),
    [{ id: 7, isFavorite: true }],
  );
  const first = await server.search("query=favorite-flags");
  assert.deepEqual(
    first.items.map(({ id, isFavorite }) => ({ id, isFavorite })),
    [
      { id: 1, isFavorite: true },
      { id: 2, isFavorite: false },
      { id: 3, isFavorite: true },
    ],
  );

  await server.apiRequest("/favorites/7", { method: "DELETE" });
  const removed = await server.search(query);
  assert.deepEqual(
    removed.items.map(({ id, isFavorite }) => ({ id, isFavorite })),
    [{ id: 7, isFavorite: false }],
  );
  assert.equal(server.requests.length, 1);
});
