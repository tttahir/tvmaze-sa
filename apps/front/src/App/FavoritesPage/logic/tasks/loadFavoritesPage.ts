import { loadFavorites } from "tasks/loadFavorites";
import {
  startRequestInFavoritesStore,
  completeRequestInFavoritesStore,
  failRequestInFavoritesStore,
} from "App/FavoritesPage/store/writes";

let hasActiveRequest = false;

export async function loadFavoritesPage(page = 1): Promise<void> {
  if (hasActiveRequest) return;

  hasActiveRequest = true;
  startRequestInFavoritesStore();

  try {
    const result = await loadFavorites(page);
    if (result.status === "SUCCESS") {
      completeRequestInFavoritesStore(result.data);
    } else {
      failRequestInFavoritesStore("Не удалось загрузить избранное.");
    }
  } finally {
    hasActiveRequest = false;
  }
}
