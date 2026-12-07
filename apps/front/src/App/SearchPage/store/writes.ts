import type {
  SearchShowsError,
  SearchShowsParams,
  SearchShowsResponse,
} from "@tvmaze-sa/types/shows";
import { initialState, searchStore } from "./searchStore";

export const startRequestInSearchStore = ({
  query = "",
  page = 1,
  genre,
}: SearchShowsParams): void => {
  searchStore.setState((state) => ({
    ...(query === state.query ? {} : initialState),
    query,
    pagination: {
      ...(query === state.query ? state.pagination : initialState.pagination),
      page,
    },
    genre: genre ?? null,
    isLoading: Boolean(query),
    error: null,
  }));
};

export const completeRequestInSearchStore = ({
  items,
  genres,
  pagination,
}: SearchShowsResponse): void => {
  searchStore.setState({
    items,
    genres,
    pagination,
    error: null,
    hasSearched: true,
    isLoading: false,
  });
};

export const failRequestInSearchStore = (error: SearchShowsError): void => {
  searchStore.setState({
    error,
    items: [],
    genres: [],
    pagination: initialState.pagination,
    isLoading: false,
  });
};

export function resetSearchFavorites(): void {
  searchStore.setState((state) => ({
    items: state.items.map((show) => ({ ...show, isFavorite: false })),
  }));
}
