import type { FavoritesResponse } from "@tvmaze-sa/types/favorites";
import { favoritesStore } from "./favoritesStore";

export const startRequestInFavoritesStore = (): void => {
  favoritesStore.setState({ status: "LOADING", error: null });
};

export const completeRequestInFavoritesStore = (
  result: FavoritesResponse,
): void => {
  favoritesStore.setState({ ...result, status: "READY", error: null });
};

export const failRequestInFavoritesStore = (error: string): void => {
  favoritesStore.setState({ status: "ERROR", error });
};
