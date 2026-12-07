import type {
  FavoritesParams,
  FavoritesResponse,
} from "@tvmaze-sa/types/favorites";
import { favoritesStore } from "store/favorites.js";
import { paginateShows } from "tasks/paginateShows.js";

export function getFavorites(
  email: string,
  params: FavoritesParams = {},
): FavoritesResponse {
  const shows = Object.values(favoritesStore[email] ?? {})
    .filter((entry) => entry !== undefined)
    .sort((left, right) => right.addedAt - left.addedAt)
    .map(({ show }) => show);
  return paginateShows(shows, params);
}
