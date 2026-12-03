import assert from "node:assert/strict";
import test from "node:test";
import { TvMazeApiError } from "api/TvMazeApiError.js";
import { tvMazeApi } from "api/tvMaze.js";
import { addFavorite } from "routes/favorites/logic/tasks/addFavorite.js";
import { loadTvMazeShows } from "routes/shows/logic/tasks/loadTvMazeShows.js";
import { searchShows } from "routes/shows/logic/tasks/searchShows.js";
import { favoritesStore } from "store/favorites.js";

test("search tasks return scenario errors instead of rejecting with transport errors", async (context) => {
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
    const expected = { isSuccess: false, errorCode: entry.code };

    assert.deepEqual(await loadTvMazeShows(query), expected);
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

    assert.deepEqual(await addFavorite(1), {
      isSuccess: false,
      errorCode: entry.code,
    });
    assert.equal(favoritesStore.get(1), undefined);
  }
});
