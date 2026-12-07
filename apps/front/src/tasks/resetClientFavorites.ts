import { setFavoritesCount } from "store/favoritesCountStore";
import { resetFavoritesStore } from "App/FavoritesPage/store/writes";
import { resetSearchFavorites } from "App/SearchPage/store/writes";

export function resetClientFavorites(): void {
  setFavoritesCount(0);
  resetFavoritesStore();
  resetSearchFavorites();
}
