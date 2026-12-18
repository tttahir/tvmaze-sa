import { tvMazeApi } from "../core/tvMazeApi.js";
import { TvMazeApiError } from "../core/TvMazeApiError.js";
import { tvMazeCache } from "../core/cache.js";
import type { GetShowsResult } from "../types.js";
import { adaptShow } from "./adaptShow.js";

export async function getShows(query?: string): Promise<GetShowsResult> {
  try {
    const cachedResults = tvMazeCache.get(query);
    const results = cachedResults ?? (await tvMazeApi.searchShows(query));
    const data = results.map(({ show }) => adaptShow(show));

    if (cachedResults === undefined) {
      tvMazeCache.set(query, results);
    }

    return { data };
  } catch (error) {
    return {
      errorCode:
        error instanceof TvMazeApiError && error.status === 400
          ? "INVALID_PARAMS"
          : "SERVICE_UNAVAILABLE",
    };
  }
}
