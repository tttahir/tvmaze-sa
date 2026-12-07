import { useStore } from "zustand";
import { createStore } from "zustand/vanilla";

export interface FavoritesCountState {
  favoriteCount: number;
}

export const favoritesCountStore = createStore<FavoritesCountState>()(() => ({
  favoriteCount: 0,
}));

// Общее количество избранных сериалов
const selectFavoriteCount = (state: FavoritesCountState): number =>
  state.favoriteCount;
export const getFavoritesCount = (): number =>
  selectFavoriteCount(favoritesCountStore.getState());
export const useFavoritesCount = (): number =>
  useStore(favoritesCountStore, selectFavoriteCount);

export const setFavoritesCount = (favoriteCount: number): void => {
  favoritesCountStore.setState({ favoriteCount });
};

export const updateFavoritesCount = (change: number): void => {
  favoritesCountStore.setState((state) => ({
    favoriteCount: state.favoriteCount + change,
  }));
};
