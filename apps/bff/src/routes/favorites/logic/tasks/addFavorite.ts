import { getShow } from "lib/tvMaze/index.js";
import { favoritesStore } from "store/favorites.js";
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
    const result = await getShow(showId);

    if (result.errorCode) {
      return { errorCode: result.errorCode };
    }

    const favorites = (favoritesStore[email] ??= {});
    favorites[showId] = {
      show: { ...result.data, isFavorite: true },
      addedAt: Date.now(),
    };

    return { data: undefined };
  } catch {
    return { errorCode: "SERVICE_UNAVAILABLE" };
  }
}
