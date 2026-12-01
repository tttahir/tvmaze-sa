import { createStore } from "zustand/vanilla";
import type { FavoritesResponse } from "@tvmaze-sa/types/favorites";

export interface FavoritesState extends FavoritesResponse {
  favoriteCount: number;
  status: "load" | "ready" | "error";
  error: string | null;
}

export const initialState: FavoritesState = {
  items: [],
  pagination: { page: 1, size: 3, totalElements: 0, totalPages: 0 },
  favoriteCount: 0,
  status: "load",
  error: null,
};

export const favoritesStore = createStore<FavoritesState>()(() => initialState);
