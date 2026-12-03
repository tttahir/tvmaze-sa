import { TvMazeApiError } from "api/TvMazeApiError.js";
import { tvMazeApi } from "api/tvMaze.js";
import { tvMazeCache } from "store/tvMazeCache.js";
import type { TaskResult } from "tasks/TaskResult.js";
import type { CatalogShow } from "types/shows.js";

type LoadTvMazeShowsResult = TaskResult<
  CatalogShow[],
  "INVALID_PARAMS" | "SERVICE_UNAVAILABLE"
>;

export async function loadTvMazeShows(
  query?: string,
): Promise<LoadTvMazeShowsResult> {
  const cachedShows = tvMazeCache.get(query);

  if (cachedShows) {
    return { isSuccess: true, data: cachedShows };
  }

  try {
    const results = await tvMazeApi.searchShows(query);
    const shows = results.map(({ show }) => show);
    tvMazeCache.set(query, shows);

    return { isSuccess: true, data: shows };
  } catch (error) {
    return {
      isSuccess: false,
      errorCode:
        error instanceof TvMazeApiError && error.status === 400
          ? "INVALID_PARAMS"
          : "SERVICE_UNAVAILABLE",
    };
  }
}
