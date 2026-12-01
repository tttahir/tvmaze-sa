import type { FavoritesResponse } from "@tvmaze-sa/types/favorites";
import { favoritesStore } from "./favoritesStore";

export const startRequestInFavoritesStore = (): void => {
  favoritesStore.setState({ status: "load", error: null });
};

export const completeRequestInFavoritesStore = (
  result: FavoritesResponse,
): void => {
  favoritesStore.setState({
    ...result,
    favoriteCount: result.pagination.totalElements,
    status: "ready",
  });
};

export const failRequestInFavoritesStore = (error: string): void => {
  favoritesStore.setState({ status: "error", error });
};

export const updateFavoriteCountInFavoritesStore = (change: number): void => {
  favoritesStore.setState((state) => ({
    favoriteCount: state.favoriteCount + change,
  }));
};
