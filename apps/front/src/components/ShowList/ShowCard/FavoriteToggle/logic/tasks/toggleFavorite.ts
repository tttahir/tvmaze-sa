import type { Show } from "@tvmaze-sa/types/shows";
import { favoritesApi } from "api/favorites/favorites.api";
import { updateFavoritesCount } from "store/favoritesCountStore";
import { expireSession } from "tasks/expireSession";

type ToggleFavoriteResult = {
  status: "SUCCESS" | "ERROR" | "UNAUTHORIZED";
};

export async function toggleFavorite(
  show: Pick<Show, "id" | "isFavorite">,
): Promise<ToggleFavoriteResult> {
  const { isFavorite } = show;
  const favoriteCountChange = isFavorite ? -1 : 1;

  // Откат счётчика после смены сессии, включая отрицательное значение,
  // допустим по решению проекта.
  updateFavoritesCount(favoriteCountChange);

  try {
    const result = isFavorite
      ? await favoritesApi.removeFavorite(show.id)
      : await favoritesApi.addFavorite(show.id);

    if (result === "UNAUTHORIZED") {
      expireSession();
      return { status: "UNAUTHORIZED" };
    }
    if (typeof result === "string") {
      updateFavoritesCount(-favoriteCountChange);
      return { status: "ERROR" };
    }
    return { status: "SUCCESS" };
  } catch {
    updateFavoritesCount(-favoriteCountChange);
    return { status: "ERROR" };
  }
}
