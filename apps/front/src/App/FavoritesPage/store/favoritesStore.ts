import { createStore } from "zustand/vanilla";
import type {
  FavoritesError,
  FavoritesResponse,
} from "@tvmaze-sa/types/favorites";

export interface FavoritesState extends FavoritesResponse {
  status: "IDLE" | "LOADING" | "READY" | "ERROR";
  error: FavoritesError | null;
}

export const initialState: FavoritesState = {
  items: [],
  pagination: { page: 1, size: 3, totalElements: 0, totalPages: 0 },
  status: "IDLE",
  error: null,
};

export const favoritesStore = createStore<FavoritesState>()(() => initialState);
