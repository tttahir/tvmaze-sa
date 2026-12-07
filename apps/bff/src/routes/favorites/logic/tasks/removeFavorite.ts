import { favoritesStore } from "store/favorites.js";

export function removeFavorite(email: string, showId: number): void {
  const favorites = favoritesStore[email];
  if (favorites) delete favorites[showId];
}
