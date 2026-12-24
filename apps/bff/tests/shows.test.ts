import assert from "node:assert/strict";
import test from "node:test";
import { createServers } from "./fixtures/createServers.ts";

test("paginates search results and returns genres from the entire search", async (context) => {
  const server = await createServers(context);
  const first = await server.search("query=pages");

  assert.deepEqual(Object.keys(first).sort(), [
    "genres",
    "items",
    "pagination",
  ]);
  assert.deepEqual(
    first.items.map(({ id }) => id),
    [1, 2, 3],
  );
  assert.ok(first.items.every((show) => show.isFavorite === false));
  assert.deepEqual(first.genres, ["Action", "Comedy", "Drama"]);
  assert.deepEqual(first.pagination, {
    page: 1,
    size: 3,
    totalElements: 7,
    totalPages: 3,
  });

  const last = await server.search("query=pages&page=3");
  assert.deepEqual(
    last.items.map(({ id }) => id),
    [7],
  );
  assert.equal(last.pagination.page, 3);
  assert.equal(server.requests.length, 1);
  assert.equal(server.requests[0].pathname, "/search/shows");
  assert.equal(server.requests[0].searchParams.get("q"), "pages");
});

test("filters before pagination and preserves all available genres", async (context) => {
  const server = await createServers(context);
  const result = await server.search("query=genres&genre=Drama&page=2&size=2");

  assert.deepEqual(
    result.items.map(({ id }) => id),
    [4, 5],
  );
  assert.deepEqual(result.genres, ["Action", "Comedy", "Drama"]);
  assert.deepEqual(result.pagination, {
    page: 2,
    size: 2,
    totalElements: 4,
    totalPages: 2,
  });
  assert.equal(server.requests[0].searchParams.has("genre"), false);
  assert.equal(server.requests[0].searchParams.has("page"), false);
  assert.equal(server.requests[0].searchParams.has("size"), false);
});

test("returns empty pages beyond the results and for unmatched genres", async (context) => {
  const server = await createServers(context);
  const outOfRange = await server.search("query=boundaries&genre=Drama&page=3");
  assert.deepEqual(outOfRange.items, []);
  assert.deepEqual(outOfRange.pagination, {
    page: 3,
    size: 3,
    totalElements: 4,
    totalPages: 2,
  });

  const empty = await server.search("query=boundaries&genre=Unknown&page=2");
  assert.deepEqual(empty.items, []);
  assert.equal(empty.pagination.totalElements, 0);
  assert.equal(empty.pagination.totalPages, 0);
  assert.equal(empty.pagination.page, 2);
});

test("rejects invalid pagination and genre before contacting TVmaze", async (context) => {
  const server = await createServers(context);
  const queries = [
    "?query=a&page=0",
    "?query=a&page=-1",
    "?query=a&page=1.5",
    "?query=a&page=abc",
    "?query=a&page=9007199254740992",
    "?query=a&page=1&page=2",
    "?query=a&size=0",
    "?query=a&size=101",
    "?query=a&genre=",
    "?query=a&genre=Drama&genre=Comedy",
  ];

  for (const query of queries) {
    const response = await server.request(query);
    assert.equal(response.status, 400, query);
    assert.match(response.headers.get("content-type") ?? "", /^text\/plain\b/);
    assert.equal(await response.text(), "INVALID_PARAMS");
  }
  assert.equal(server.requests.length, 0);
});
