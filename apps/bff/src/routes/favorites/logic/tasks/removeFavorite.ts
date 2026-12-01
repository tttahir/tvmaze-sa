import { favoritesStore } from "store/favorites.js";

export function removeFavorite(showId: number): void {
  favoritesStore.remove(showId);
}
