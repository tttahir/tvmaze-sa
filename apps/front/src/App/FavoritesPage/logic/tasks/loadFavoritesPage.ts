import { loadFavorites } from "tasks/loadFavorites";
import { getSessionStatus } from "store/sessionStore";
import { getFavoritesStoreStatus } from "App/FavoritesPage/store/reads";
import {
  startRequestInFavoritesStore,
  completeRequestInFavoritesStore,
  failRequestInFavoritesStore,
  resetFavoritesStore,
} from "App/FavoritesPage/store/writes";

export async function loadFavoritesPage(page = 1): Promise<void> {
  if (
    getSessionStatus() !== "AUTHENTICATED" ||
    getFavoritesStoreStatus() === "LOADING"
  )
    return;

  startRequestInFavoritesStore();

  const result = await loadFavorites(page);
  if (result.status === "SUCCESS") {
    completeRequestInFavoritesStore(result.data);
  } else if (result.status === "ERROR") {
    failRequestInFavoritesStore("SERVICE_UNAVAILABLE");
  } else {
    resetFavoritesStore();
  }
}
