import type {
  FavoritesError,
  FavoritesResponse,
} from "@tvmaze-sa/types/favorites";
import { favoritesStore, initialState } from "./favoritesStore";

export const startRequestInFavoritesStore = (): void => {
  favoritesStore.setState({ status: "LOADING", error: null });
};

export const completeRequestInFavoritesStore = (
  result: FavoritesResponse,
): void => {
  favoritesStore.setState({ ...result, status: "READY", error: null });
};

export const failRequestInFavoritesStore = (error: FavoritesError): void => {
  favoritesStore.setState({ status: "ERROR", error });
};

export function resetFavoritesStore(): void {
  favoritesStore.setState(initialState);
}
