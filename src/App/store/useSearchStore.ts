import { create } from "zustand";
import { initialState } from "./initialState";
import type { SearchStore } from "./types";

export const useSearchStore = create<SearchStore>()((set) => ({
  ...initialState,

  startSearch: ({ q = "", page = 1, genre }) =>
    set((state) => ({
      ...(q === state.searchQuery ? {} : initialState),
      searchQuery: q,
      currentPage: page,
      selectedGenre: genre ?? null,
      isLoading: Boolean(q),
      hasError: false,
      error: null,
    })),
  completeSearch: ({ items, genres, pagination }) =>
    set({
      shows: items,
      genres,
      currentPage: pagination.page,
      pageSize: pagination.size,
      totalShows: pagination.totalElements,
      totalPages: pagination.totalPages,
      error: null,
      hasSearched: true,
      isLoading: false,
      hasError: false,
    }),
  failSearch: (error = "TVMAZE_UNAVAILABLE") =>
    set({
      error,
      shows: [],
      genres: [],
      currentPage: 1,
      totalShows: 0,
      totalPages: 0,
      hasError: true,
      isLoading: false,
    }),
}));
