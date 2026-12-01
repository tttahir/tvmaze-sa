import { createStore } from "zustand/vanilla";
import type {
  SearchShowsError,
  SearchShowsResponse,
} from "@tvmaze-sa/types/shows";

export interface SearchState extends SearchShowsResponse {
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

export const searchStore = createStore<SearchState>()(() => initialState);
