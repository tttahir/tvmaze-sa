import { getShow } from "lib/tvMaze/index.js";
import { favoritesStore } from "store/favorites.js";
import type { TaskResult } from "tasks/TaskResult.js";

type AddFavoriteResult = TaskResult<void, "NOT_FOUND" | "SERVICE_UNAVAILABLE">;

export async function addFavorite(
  email: string,
  showId: number,
): Promise<AddFavoriteResult> {
  let favorite = favoritesStore.get(email)?.[showId];
  if (favorite?.show.isFavorite) return { data: undefined };

  try {
    if (favorite) {
      favorite = { ...favorite, show: { ...favorite.show, isFavorite: true } };
    } else {
      const result = await getShow(showId);

      if (result.errorCode) return { errorCode: result.errorCode };

      favorite = {
        show: { ...result.data, isFavorite: true },
        addedAt: Date.now(),
      };
    }

    favoritesStore.set(email, showId, favorite);

    return { data: undefined };
  } catch {
    return { errorCode: "SERVICE_UNAVAILABLE" };
  }
}
