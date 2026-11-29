import { favoritesApi } from "api/favorites/favorites.api";
import { useFavoritesStore } from "App/store/useFavoritesStore";

const PAGE_SIZE = 3;

let isLoading = false;

export async function loadFavorites(page = 1): Promise<void> {
  if (isLoading) return;

  isLoading = true;
  useFavoritesStore.setState({ status: "load", error: null });

  try {
    const result = await favoritesApi.getFavorites(page, PAGE_SIZE);
    useFavoritesStore.setState({
      ...result,
      favoriteCount: result.pagination.totalElements,
      status: "ready",
    });
  } catch {
    useFavoritesStore.setState({
      status: "error",
      error: "Не удалось загрузить избранное.",
    });
  } finally {
    isLoading = false;
  }
}
