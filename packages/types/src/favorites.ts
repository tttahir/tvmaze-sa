import type { SearchShowsResponse } from "./shows.js";

export interface FavoritesParams {
  page?: number;
  size?: number;
}

export type FavoritesResponse = Omit<SearchShowsResponse, "genres">;

export type FavoritesError =
  "INVALID_PARAMS" | "UNAUTHORIZED" | "SERVICE_UNAVAILABLE";
