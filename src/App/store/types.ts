import type {
  Show,
  SearchShowsError,
  SearchShowsParams,
  SearchShowsResponse,
} from "@tvmaze-sa/types/shows";

export interface SearchState {
  searchQuery: string;
  shows: Show[];
  genres: string[];
  currentPage: number;
  pageSize: number;
  totalShows: number;
  totalPages: number;
  selectedGenre: string | null;
  error: SearchShowsError | null;
  isLoading: boolean;
  hasError: boolean;
  hasSearched: boolean;
}

export interface SearchStore extends SearchState {
  startSearch: (params: SearchShowsParams) => void;
  completeSearch: (result: SearchShowsResponse) => void;
  failSearch: (error?: SearchShowsError) => void;
}
