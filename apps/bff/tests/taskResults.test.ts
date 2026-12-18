import assert from "node:assert/strict";
import test from "node:test";
import { TvMazeApiError } from "lib/tvMaze/core/TvMazeApiError.js";
import { tvMazeApi } from "lib/tvMaze/core/tvMazeApi.js";
import { getShow, getShows } from "lib/tvMaze/index.js";
import { addFavorite } from "routes/favorites/logic/tasks/addFavorite.js";
import { searchShows } from "routes/shows/logic/tasks/searchShows.js";
import { favoritesStore } from "store/favorites.js";
import { shows } from "./fixtures/shows.ts";

test("search integration and task return errors instead of rejecting with transport errors", async (context) => {
  const cases = [
    { error: new TvMazeApiError(400, "Bad request"), code: "INVALID_PARAMS" },
    {
      error: new TvMazeApiError(404, "Missing endpoint"),
      code: "SERVICE_UNAVAILABLE",
    },
    {
      error: new TvMazeApiError(503, "Unavailable"),
      code: "SERVICE_UNAVAILABLE",
    },
    { error: new TypeError("Failed to fetch"), code: "SERVICE_UNAVAILABLE" },
    {
      error: new DOMException("Timed out", "TimeoutError"),
      code: "SERVICE_UNAVAILABLE",
    },
  ];
  let failure: Error;
  context.mock.method(tvMazeApi, "searchShows", async () => {
    throw failure;
  });

  for (const [index, entry] of cases.entries()) {
    failure = entry.error;
    const query = `task-error-${index}`;
    const expected = { errorCode: entry.code };

    assert.deepEqual(await getShows(query), expected);
    assert.deepEqual(await searchShows({ query }), expected);
  }
});

test("adding a favorite returns scenario errors and leaves favorites unchanged", async (context) => {
  const cases = [
    { error: new TvMazeApiError(404, "Missing show"), code: "NOT_FOUND" },
    {
      error: new TvMazeApiError(400, "Bad request"),
      code: "SERVICE_UNAVAILABLE",
    },
    {
      error: new TvMazeApiError(503, "Unavailable"),
      code: "SERVICE_UNAVAILABLE",
    },
    { error: new TypeError("Failed to fetch"), code: "SERVICE_UNAVAILABLE" },
    {
      error: new DOMException("Timed out", "TimeoutError"),
      code: "SERVICE_UNAVAILABLE",
    },
  ];
  let failure: Error;
  context.mock.method(tvMazeApi, "getShow", async () => {
    throw failure;
  });

  for (const entry of cases) {
    failure = entry.error;
    assert.deepEqual(await getShow(1), { errorCode: entry.code });
    assert.deepEqual(await addFavorite("failed@example.com", 1), {
      errorCode: entry.code,
    });
    assert.equal(favoritesStore.get("failed@example.com"), undefined);
  }
});

test("adding a saved show restores its favorite flag without fetching it again", async (context) => {
  const favorite = {
    show: { ...shows[0], image: null, isFavorite: false },
    addedAt: 123,
  };
  favoritesStore.set("saved@example.com", favorite.show.id, favorite);
  const fetch = context.mock.method(globalThis, "fetch", async () => {
    throw new Error("Unexpected upstream request");
  });

  assert.deepEqual(await addFavorite("saved@example.com", favorite.show.id), {
    data: undefined,
  });
  assert.deepEqual(
    favoritesStore.get("saved@example.com")?.[favorite.show.id],
    { show: { ...favorite.show, isFavorite: true }, addedAt: 123 },
  );
  assert.equal(favorite.show.isFavorite, false);
  assert.equal(fetch.mock.callCount(), 0);
});
