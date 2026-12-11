import { tvMazeApi } from "../core/tvMazeApi.js";
import { TvMazeApiError } from "../core/TvMazeApiError.js";
import { getCachedTvMazeShow } from "../core/cache.js";
import type { GetShowResult } from "../types.js";
import { adaptShow } from "./adaptShow.js";

export async function getShow(showId: number): Promise<GetShowResult> {
  try {
    const cachedShow = getCachedTvMazeShow(showId);

    if (cachedShow) {
      return { data: cachedShow };
    }

    const show = await tvMazeApi.getShow(showId);

    return { data: adaptShow(show) };
  } catch (error) {
    return {
      errorCode:
        error instanceof TvMazeApiError && error.status === 404
          ? "NOT_FOUND"
          : "SERVICE_UNAVAILABLE",
    };
  }
}
