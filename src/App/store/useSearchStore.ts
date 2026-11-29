import { create } from "zustand";
import type {
  SearchShowsError,
  SearchShowsResponse,
} from "@tvmaze-sa/types/shows";

interface SearchState extends SearchShowsResponse {
  query: string;
  genre: string | null;
  error: SearchShowsError | null;
  isLoading: boolean;
  hasSearched: boolean;
}

export const initialState: SearchState = {
  error: null,
  query: "",
  items: [],
  genres: [],
  pagination: { page: 1, size: 3, totalElements: 0, totalPages: 0 },
  genre: null,
  isLoading: false,
  hasSearched: false,
};

export const useSearchStore = create<SearchState>()(() => initialState);

export const useSearchStoreShows = () => useSearchStore((state) => state.items);
export const useSearchStoreGenres = () =>
  useSearchStore((state) => state.genres);
export const useSearchStoreTotalShows = () =>
  useSearchStore((state) => state.pagination.totalElements);
export const useSearchStoreTotalPages = () =>
  useSearchStore((state) => state.pagination.totalPages);
export const useSearchStoreCurrentPage = () =>
  useSearchStore((state) => state.pagination.page);
export const useSearchStoreSelectedGenre = () =>
  useSearchStore((state) => state.genre);
export const useSearchStoreIsLoading = () =>
  useSearchStore((state) => state.isLoading);
export const useSearchStoreError = () => useSearchStore((state) => state.error);
export const useSearchStoreHasSearched = () =>
  useSearchStore((state) => state.hasSearched);
