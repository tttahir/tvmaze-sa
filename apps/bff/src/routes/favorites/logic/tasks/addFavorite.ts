import { tvMazeApi } from "api/tvMaze.js";
import type { FavoritesParams } from "@tvmaze-sa/types/favorites";
import { favoritesStore } from "store/favorites.js";
import { getFavorites } from "./getFavorites.ts";

export async function addFavorite(
  showId: number,
  params: FavoritesParams = {},
) {
  if (!favoritesStore.get(showId)) {
    const show = await tvMazeApi.getShow(showId);
    favoritesStore.add(show);
  }

  return getFavorites(params);
}
