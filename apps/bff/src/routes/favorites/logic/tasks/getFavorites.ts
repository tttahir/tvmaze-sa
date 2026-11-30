import type {
  FavoritesParams,
  FavoritesResponse,
} from "@tvmaze-sa/types/favorites";
import { favoritesStore } from "store/favorites.js";
import { paginateShows } from "tasks/paginateShows.js";

export function getFavorites(params: FavoritesParams = {}): FavoritesResponse {
  return paginateShows(favoritesStore.getAll(), params);
}
