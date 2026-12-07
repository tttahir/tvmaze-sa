import assert from "node:assert/strict";
import test from "node:test";
import type { FavoritesResponse } from "@tvmaze-sa/types/favorites";
import { favoritesStore } from "store/favorites.js";
import { createAuthenticatedServer as createServers } from "./fixtures/createAuthenticatedServer.ts";

test.beforeEach(() => {
  for (const email of Object.keys(favoritesStore)) delete favoritesStore[email];
});

test("paginates newest favorites first and marks each show as favorite", async (context) => {
  const server = await createServers(context);
  let now = Date.now();
  context.mock.method(Date, "now", () => now++);
  await server.search("query=favorites-pagination");
  for (const id of [7, 1, 3, 6]) {
    await server.apiRequest(`/favorites/${id}`, { method: "PUT" });
  }
  const first = (await (
    await server.apiRequest("/favorites")
  ).json()) as FavoritesResponse;
  assert.deepEqual(
    first.items.map(({ id }) => id),
    [6, 3, 1],
  );
  assert.ok(first.items.every((show) => show.isFavorite === true));
  assert.deepEqual(first.pagination, {
    page: 1,
    size: 3,
    totalElements: 4,
    totalPages: 2,
  });
  assert.equal("genres" in first, false);

  await server.apiRequest("/favorites/7", { method: "PUT" });
  const last = (await (
    await server.apiRequest("/favorites?page=999")
  ).json()) as FavoritesResponse;
  assert.deepEqual(
    last.items.map(({ id }) => id),
    [7],
  );
  assert.equal(last.pagination.page, 2);
  assert.equal(last.items[0].isFavorite, true);
  assert.equal(server.requests.length, 1);

  const removed = await server.apiRequest("/favorites/7", {
    method: "DELETE",
  });
  assert.equal(removed.status, 204);
  const afterRemoval = (await (
    await server.apiRequest("/favorites?page=2")
  ).json()) as FavoritesResponse;
  assert.equal(afterRemoval.pagination.page, 1);
  assert.equal(afterRemoval.pagination.totalPages, 1);
  assert.deepEqual(
    afterRemoval.items.map(({ id }) => id),
    [6, 3, 1],
  );

  await server.apiRequest("/favorites/7", { method: "PUT" });
  const afterReadd = (await (
    await server.apiRequest("/favorites")
  ).json()) as FavoritesResponse;
  assert.deepEqual(
    afterReadd.items.map(({ id }) => id),
    [7, 6, 3],
  );
});

test("validates pagination only when reading favorites", async (context) => {
  const server = await createServers(context);
  for (const query of [
    "page=0",
    "page=1.5",
    "page=1&page=2",
    "size=101",
    "size=0",
  ]) {
    const response = await server.apiRequest(`/favorites?${query}`);
    assert.equal(response.status, 400);
    assert.equal(await response.text(), "INVALID_PARAMS");
  }
  assert.equal(server.requests.length, 0);
  assert.deepEqual(favoritesStore["alice@example.com"] ?? {}, {});

  await server.search("query=favorites-query-validation");
  const added = await server.apiRequest("/favorites/1?page=0&size=0", {
    method: "PUT",
  });
  assert.equal(added.status, 204);
  assert.equal(await added.text(), "");
  assert.equal(
    Object.keys(favoritesStore["alice@example.com"] ?? {}).length,
    1,
  );

  const removed = await server.apiRequest("/favorites/1?page=0&size=0", {
    method: "DELETE",
  });
  assert.equal(removed.status, 204);
  assert.equal(await removed.text(), "");
  assert.deepEqual(favoritesStore["alice@example.com"], {});
});
