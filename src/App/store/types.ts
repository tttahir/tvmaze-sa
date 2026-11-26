import type { Show, SearchShowsError } from "@tvmaze-sa/types/shows";

export interface SearchState {
  query: string;
  items: Show[];
  genres: string[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  genre: string | null;
  error: SearchShowsError | null;
  isLoading: boolean;
  hasSearched: boolean;
}
