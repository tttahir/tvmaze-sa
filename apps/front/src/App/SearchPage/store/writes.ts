import type {
  SearchShowsError,
  SearchShowsResponse,
} from "@tvmaze-sa/types/shows";
import { initialState, searchStore } from "./searchStore";

export const resetSearchStore = (isLoading: boolean): void => {
  searchStore.setState({ ...initialState, isLoading });
};

export const startRequestInSearchStore = (): void => {
  searchStore.setState({ isLoading: true, error: null });
};

export const completeRequestInSearchStore = ({
  items,
  genres,
  pagination,
}: SearchShowsResponse): void => {
  searchStore.setState({
    items,
    genres,
    totalElements: pagination.totalElements,
    totalPages: pagination.totalPages,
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
    totalElements: initialState.totalElements,
    totalPages: initialState.totalPages,
    isLoading: false,
  });
};

export function resetSearchFavorites(): void {
  searchStore.setState((state) => ({
    items: state.items.map((show) => ({ ...show, isFavorite: false })),
  }));
}
