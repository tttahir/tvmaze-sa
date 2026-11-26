import type { SearchState } from "./types";

export const initialState: SearchState = {
  error: null,
  query: "",
  items: [],
  genres: [],
  page: 1,
  size: 3,
  totalElements: 0,
  totalPages: 0,
  genre: null,
  isLoading: false,
  hasSearched: false,
};
