import { favoritesApi } from "api/favorites/favorites.api";
import {
  startRequestInFavoritesStore,
  completeRequestInFavoritesStore,
  failRequestInFavoritesStore,
} from "store/favoritesStore";

const PAGE_SIZE = 3;

let isLoading = false;

export async function loadFavorites(page = 1): Promise<void> {
  if (isLoading) return;

  isLoading = true;
  startRequestInFavoritesStore();

  try {
    const result = await favoritesApi.getFavorites(page, PAGE_SIZE);
    completeRequestInFavoritesStore(result);
  } catch {
    failRequestInFavoritesStore("Не удалось загрузить избранное.");
  } finally {
    isLoading = false;
  }
}
