import assert from "node:assert/strict";
import test from "node:test";
import type { FavoritesResponse } from "@tvmaze-sa/types/favorites";
import { tvMazeApi } from "lib/tvMaze/core/tvMazeApi.js";
import type { TvMazeShow } from "lib/tvMaze/core/types.js";
import { createAuthenticatedServer } from "./fixtures/createAuthenticatedServer.ts";
import { shows } from "./fixtures/shows.ts";

test("search adapts image URLs before caching and adding favorites", async (context) => {
  const images: [TvMazeShow["image"], string | null][] = [
    [null, null],
    [
      {
        medium: "https://example.com/medium.jpg",
        original: "https://example.com/original.jpg",
      },
      "https://example.com/medium.jpg",
    ],
    [
      { original: "https://example.com/original.jpg" },
      "https://example.com/original.jpg",
    ],
    [
      { medium: null, original: "https://example.com/original.jpg" },
      "https://example.com/original.jpg",
    ],
    [{}, null],
  ];
  const search = context.mock.method(tvMazeApi, "searchShows", async () =>
    images.map(([image], index) => ({
      score: 1,
      show: { ...shows[0], id: index + 1, image },
    })),
  );
  const server = await createAuthenticatedServer(context);

  const result = await server.search("query=image-urls&size=100");
  assert.deepEqual(
    result.items.map(({ image }) => image),
    images.map(([, expected]) => expected),
  );
  const cached = await server.search("query=image-urls&size=100");
  assert.deepEqual(cached, result);
  assert.equal(search.mock.callCount(), 1);

  const show = result.items[1];
  const added = await server.apiRequest(`/favorites/${show.id}`, {
    method: "PUT",
  });
  assert.equal(added.status, 204);
  const response = await server.apiRequest("/favorites");
  const favorites = (await response.json()) as FavoritesResponse;
  assert.deepEqual(favorites.items, [{ ...show, isFavorite: true }]);
  assert.equal(server.requests.length, 0);
});
