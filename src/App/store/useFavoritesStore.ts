import { create } from "zustand";
import type { FavoritesResponse } from "@tvmaze-sa/types/favorites";

interface FavoritesState extends FavoritesResponse {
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

export const useFavoritesStore = create<FavoritesState>()(() => initialState);

export const useFavoritesStoreFavoriteCount = () =>
  useFavoritesStore((state) => state.favoriteCount);
export const useFavoritesStoreShows = () =>
  useFavoritesStore((state) => state.items);
export const useFavoritesStoreCurrentPage = () =>
  useFavoritesStore((state) => state.pagination.page);
export const useFavoritesStorePageSize = () =>
  useFavoritesStore((state) => state.pagination.size);
export const useFavoritesStoreTotalElements = () =>
  useFavoritesStore((state) => state.pagination.totalElements);
export const useFavoritesStoreTotalPages = () =>
  useFavoritesStore((state) => state.pagination.totalPages);
export const useFavoritesStoreStatus = () =>
  useFavoritesStore((state) => state.status);
export const useFavoritesStoreError = () =>
  useFavoritesStore((state) => state.error);
