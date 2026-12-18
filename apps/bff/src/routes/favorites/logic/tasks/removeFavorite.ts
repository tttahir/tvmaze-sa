import { favoritesStore } from "store/favorites.js";

export function removeFavorite(email: string, showId: number): void {
  favoritesStore.remove(email, showId);
}
