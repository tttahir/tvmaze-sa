import { create } from "zustand";
import { initialState } from "./initialState";
import type { SearchState } from "./types";

export const useSearchStore = create<SearchState>()(() => ({
  ...initialState,
}));

export const useSearchStoreShows = () => useSearchStore((state) => state.items);
export const useSearchStoreGenres = () =>
  useSearchStore((state) => state.genres);
export const useSearchStoreTotalShows = () =>
  useSearchStore((state) => state.totalElements);
export const useSearchStoreTotalPages = () =>
  useSearchStore((state) => state.totalPages);
export const useSearchStoreCurrentPage = () =>
  useSearchStore((state) => state.page);
export const useSearchStoreSelectedGenre = () =>
  useSearchStore((state) => state.genre);
export const useSearchStoreIsLoading = () =>
  useSearchStore((state) => state.isLoading);
export const useSearchStoreError = () => useSearchStore((state) => state.error);
export const useSearchStoreHasSearched = () =>
  useSearchStore((state) => state.hasSearched);
