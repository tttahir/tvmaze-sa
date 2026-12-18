import { setFavoritesCount } from "store/favoritesCountStore";

export function resetClientFavorites(): void {
  setFavoritesCount(0);
}
