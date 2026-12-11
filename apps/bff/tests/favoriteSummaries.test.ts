import assert from "node:assert/strict";
import test from "node:test";
import type { FavoritesResponse } from "@tvmaze-sa/types/favorites";
import { tvMazeApi } from "lib/tvMaze/core/tvMazeApi.js";
import { favoritesStore } from "store/favorites.js";
import { createAuthenticatedServer } from "./fixtures/createAuthenticatedServer.ts";
import { shows } from "./fixtures/shows.ts";

test.beforeEach(() => {
  for (const email of Object.keys(favoritesStore)) delete favoritesStore[email];
});

test("favorites adapt summaries when loading a show directly from TVmaze", async (context) => {
  const show = {
    ...shows[0],
    id: 101,
    image: { original: "https://example.com/original.jpg" },
    summary: "<p>A <b>show</b> &amp; more</p>",
  };
  const getShow = context.mock.method(tvMazeApi, "getShow", async () => show);
  const server = await createAuthenticatedServer(context);

  const added = await server.apiRequest(`/favorites/${show.id}`, {
    method: "PUT",
  });
  assert.equal(added.status, 204);
  const response = await server.apiRequest("/favorites");
  const result = (await response.json()) as FavoritesResponse;
  assert.deepEqual(result.items, [
    {
      ...show,
      image: show.image.original,
      summary: "A show & more",
      isFavorite: true,
    },
  ]);
  assert.equal(getShow.mock.callCount(), 1);
  assert.equal(getShow.mock.calls[0].arguments[0], show.id);
});

test("favorites preserve decoded text from the search cache without parsing it again", async (context) => {
  const show = {
    ...shows[0],
    id: 301,
    summary: "<p>&lt;b&gt;Literal&lt;/b&gt; &amp;amp;</p>",
  };
  context.mock.method(tvMazeApi, "searchShows", async () => [
    { score: 1, show },
  ]);
  const getShow = context.mock.method(tvMazeApi, "getShow", async () => {
    throw new Error("Expected the adapted show from the cache");
  });
  const server = await createAuthenticatedServer(context);
  const search = await server.search("query=cached-summary");
  assert.equal(search.items[0].summary, "<b>Literal</b> &amp;");

  const added = await server.apiRequest(`/favorites/${show.id}`, {
    method: "PUT",
  });
  assert.equal(added.status, 204);
  const response = await server.apiRequest("/favorites");
  const result = (await response.json()) as FavoritesResponse;
  assert.deepEqual(result.items, [{ ...search.items[0], isFavorite: true }]);
  assert.equal(getShow.mock.callCount(), 0);
});
