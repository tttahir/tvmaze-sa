import type { Show } from "@tvmaze-sa/types/shows";
import { favoritesApi } from "api/favorites/favorites.api";
import { updateFavoriteCountInFavoritesStore } from "store/favoritesStore";

export async function updateFavorite(show: Show) {
  const { isFavorite } = show;
  const favoriteCountChange = isFavorite ? -1 : 1;

  updateFavoriteCountInFavoritesStore(favoriteCountChange);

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
    updateFavoriteCountInFavoritesStore(-favoriteCountChange);

    return {
      isSuccess: false,
    };
  }
}
