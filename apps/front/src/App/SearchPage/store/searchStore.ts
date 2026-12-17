import { createStore } from "zustand/vanilla";
import type { SearchShowsError, Show } from "@tvmaze-sa/types/shows";

export interface SearchState {
  items: Show[];
  genres: string[];
  totalElements: number;
  totalPages: number;
  error: SearchShowsError | null;
  isLoading: boolean;
  hasSearched: boolean;
}

export const initialState: SearchState = {
  error: null,
  items: [],
  genres: [],
  totalElements: 0,
  totalPages: 0,
  isLoading: false,
  hasSearched: false,
};

export const searchStore = createStore<SearchState>()(() => initialState);
