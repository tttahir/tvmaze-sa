import { TvMazeApiError } from "api/TvMazeApiError.js";
import { tvMazeApi } from "api/tvMaze.js";
import { favoritesStore } from "store/favorites.js";
import { getCachedTvMazeShow } from "store/tvMazeCache.js";
import type { TaskResult } from "tasks/TaskResult.js";

type AddFavoriteResult = TaskResult<void, "NOT_FOUND" | "SERVICE_UNAVAILABLE">;

export async function addFavorite(
  email: string,
  showId: number,
): Promise<AddFavoriteResult> {
  const favorite = favoritesStore[email]?.[showId];
  if (favorite) {
    favorite.show.isFavorite = true;
    return { data: undefined };
  }

  try {
    const show =
      getCachedTvMazeShow(showId) ?? (await tvMazeApi.getShow(showId));

    const favorites = (favoritesStore[email] ??= {});
    favorites[showId] = {
      show: { ...show, isFavorite: true },
      addedAt: Date.now(),
    };

    return { data: undefined };
  } catch (error) {
    return {
      errorCode:
        error instanceof TvMazeApiError && error.status === 404
          ? "NOT_FOUND"
          : "SERVICE_UNAVAILABLE",
    };
  }
}
