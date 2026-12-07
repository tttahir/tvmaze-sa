import assert from "node:assert/strict";
import test from "node:test";
import type { FavoritesResponse } from "@tvmaze-sa/types/favorites";
import { createAuthenticatedServer } from "./fixtures/createAuthenticatedServer.ts";
import { createServers } from "./fixtures/createServers.ts";

test("reuses a search for different pages and genres for exactly five minutes", async (context) => {
  const server = await createServers(context);
  let now = 1_700_000_000_000;
  context.mock.method(Date, "now", () => now);

  await server.search("query=%20CaChE-TTL%20");
  now += 5 * 60 * 1000 - 1;
  await server.search("query=cache-ttl&page=2");
  await server.search("query=cache-ttl&genre=Drama");
  assert.equal(server.requests.length, 1);

  now += 1;
  await server.search("query=cache-ttl");
  assert.equal(server.requests.length, 2);
});

test("keeps different searches separate", async (context) => {
  const server = await createServers(context);
  await server.search("query=first-query");
  await server.search("query=second-query");
  assert.equal(server.requests.length, 2);
});

test("caches empty results", async (context) => {
  const server = await createServers(context);
  server.clearResults();
  const result = await server.search("query=no-shows");
  await server.search("query=no-shows");

  assert.deepEqual(result.items, []);
  assert.deepEqual(result.genres, []);
  assert.equal(result.pagination.totalElements, 0);
  assert.equal(result.pagination.totalPages, 0);
  assert.equal(result.pagination.page, 1);
  assert.equal(server.requests.length, 1);
});

test("does not cache failures and retries TVmaze on the next request", async (context) => {
  const server = await createServers(context);
  server.setStatus(503);
  const response = await server.request("?query=retry");
  assert.equal(response.status, 503);
  assert.match(response.headers.get("content-type") ?? "", /^text\/plain\b/);
  assert.equal(await response.text(), "SERVICE_UNAVAILABLE");

  server.setStatus(200);
  const result = await server.search("query=retry");
  assert.equal(result.pagination.totalElements, 7);
  assert.equal(server.requests.length, 2);
});

test("fetches a favorite again when its search cache has expired", async (context) => {
  const server = await createAuthenticatedServer(context);
  let now = Date.now();
  context.mock.method(Date, "now", () => now);
  const search = await server.search("query=expired-favorite");
  const show = search.items[0];
  now += 5 * 60 * 1000;

  const added = await server.apiRequest(`/favorites/${show.id}`, {
    method: "PUT",
  });
  assert.equal(added.status, 204);
  assert.deepEqual(
    server.requests.map(({ pathname }) => pathname),
    ["/search/shows", `/shows/${show.id}`],
  );
  const favorites = await server.apiRequest("/favorites");
  const result = (await favorites.json()) as FavoritesResponse;
  assert.deepEqual(result.items, [{ ...show, isFavorite: true }]);
});
