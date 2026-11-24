import type { SearchState } from "./types";

export const initialState: SearchState = {
  error: null,
  searchQuery: "",
  shows: [],
  genres: [],
  currentPage: 1,
  pageSize: 3,
  totalShows: 0,
  totalPages: 0,
  selectedGenre: null,
  isLoading: false,
  hasError: false,
  hasSearched: false,
};
