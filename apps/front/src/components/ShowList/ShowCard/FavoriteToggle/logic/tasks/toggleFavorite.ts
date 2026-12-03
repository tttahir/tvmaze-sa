import type { Show } from "@tvmaze-sa/types/shows";
import { favoritesApi } from "api/favorites/favorites.api";
import { updateFavoritesCount } from "store/favoritesCountStore";

export async function toggleFavorite(show: Pick<Show, "id" | "isFavorite">) {
  const { isFavorite } = show;
  const favoriteCountChange = isFavorite ? -1 : 1;

  updateFavoritesCount(favoriteCountChange);

  try {
    if (isFavorite) {
      await favoritesApi.removeFavorite(show.id);
    } else {
      await favoritesApi.addFavorite(show.id);
    }

    return {
      isSuccess: true,
      isFavorite: !isFavorite,
    };
  } catch {
    updateFavoritesCount(-favoriteCountChange);

    return {
      isSuccess: false,
    };
  }
}
