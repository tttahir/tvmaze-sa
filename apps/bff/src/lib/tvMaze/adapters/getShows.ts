import { tvMazeApi } from "../core/tvMazeApi.js";
import { TvMazeApiError } from "../core/TvMazeApiError.js";
import { tvMazeCache } from "../core/cache.js";
import type { GetShowsResult } from "../types.js";
import { adaptShow } from "./adaptShow.js";

export async function getShows(query?: string): Promise<GetShowsResult> {
  const cachedShows = tvMazeCache.get(query);

  if (cachedShows) {
    return { data: cachedShows };
  }

  try {
    const results = await tvMazeApi.searchShows(query);
    const shows = results.map(({ show }) => adaptShow(show));
    tvMazeCache.set(query, shows);

    return { data: shows };
  } catch (error) {
    return {
      errorCode:
        error instanceof TvMazeApiError && error.status === 400
          ? "INVALID_PARAMS"
          : "SERVICE_UNAVAILABLE",
    };
  }
}
