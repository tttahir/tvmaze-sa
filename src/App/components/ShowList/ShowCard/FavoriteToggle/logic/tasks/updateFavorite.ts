import type { Show } from "@tvmaze-sa/types/shows";
import { favoritesApi } from "api/favorites/favorites.api";
import { useFavoritesStore } from "App/store/useFavoritesStore";

export async function updateFavorite(show: Show) {
  const { isFavorite } = show;
  const favoriteCountChange = isFavorite ? -1 : 1;

  useFavoritesStore.setState((state) => ({
    favoriteCount: state.favoriteCount + favoriteCountChange,
  }));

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
    useFavoritesStore.setState((state) => ({
      favoriteCount: state.favoriteCount - favoriteCountChange,
    }));

    return {
      isSuccess: false,
    };
  }
}
