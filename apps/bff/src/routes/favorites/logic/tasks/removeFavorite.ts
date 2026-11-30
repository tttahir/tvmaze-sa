import { favoritesStore } from "store/favorites.js";
import type { FavoritesParams } from "@tvmaze-sa/types/favorites";
import { getFavorites } from "./getFavorites.ts";

export function removeFavorite(showId: number, params: FavoritesParams = {}) {
  favoritesStore.remove(showId);
  return getFavorites(params);
}
