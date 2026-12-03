import { TvMazeApiError } from "api/TvMazeApiError.js";
import { tvMazeApi } from "api/tvMaze.js";
import { favoritesStore } from "store/favorites.js";
import type { TaskResult } from "tasks/TaskResult.js";

type AddFavoriteResult = TaskResult<void, "NOT_FOUND" | "SERVICE_UNAVAILABLE">;

export async function addFavorite(showId: number): Promise<AddFavoriteResult> {
  try {
    if (!favoritesStore.get(showId)) {
      const show = await tvMazeApi.getShow(showId);
      favoritesStore.add(show);
    }

    return { isSuccess: true, data: undefined };
  } catch (error) {
    return {
      isSuccess: false,
      errorCode:
        error instanceof TvMazeApiError && error.status === 404
          ? "NOT_FOUND"
          : "SERVICE_UNAVAILABLE",
    };
  }
}
