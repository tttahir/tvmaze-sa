import { useStore } from "zustand";
import type { Show } from "@tvmaze-sa/types/shows";
import { favoritesStore, type FavoritesState } from "./favoritesStore";

const selectFavoriteCount = (state: FavoritesState): number =>
  state.favoriteCount;
const selectShows = (state: FavoritesState): Show[] => state.items;
const selectCurrentPage = (state: FavoritesState): number =>
  state.pagination.page;
const selectPageSize = (state: FavoritesState): number => state.pagination.size;
const selectTotalElements = (state: FavoritesState): number =>
  state.pagination.totalElements;
const selectTotalPages = (state: FavoritesState): number =>
  state.pagination.totalPages;
const selectStatus = (state: FavoritesState): FavoritesState["status"] =>
  state.status;
const selectError = (state: FavoritesState): string | null => state.error;

export const getFavoritesStoreFavoriteCount = (): number =>
  selectFavoriteCount(favoritesStore.getState());
export const getFavoritesStoreShows = (): Show[] =>
  selectShows(favoritesStore.getState());
export const getFavoritesStoreCurrentPage = (): number =>
  selectCurrentPage(favoritesStore.getState());
export const getFavoritesStorePageSize = (): number =>
  selectPageSize(favoritesStore.getState());
export const getFavoritesStoreTotalElements = (): number =>
  selectTotalElements(favoritesStore.getState());
export const getFavoritesStoreTotalPages = (): number =>
  selectTotalPages(favoritesStore.getState());
export const getFavoritesStoreStatus = (): FavoritesState["status"] =>
  selectStatus(favoritesStore.getState());
export const getFavoritesStoreError = (): string | null =>
  selectError(favoritesStore.getState());

export const useFavoritesStoreFavoriteCount = (): number =>
  useStore(favoritesStore, selectFavoriteCount);
export const useFavoritesStoreShows = (): Show[] =>
  useStore(favoritesStore, selectShows);
export const useFavoritesStoreCurrentPage = (): number =>
  useStore(favoritesStore, selectCurrentPage);
export const useFavoritesStorePageSize = (): number =>
  useStore(favoritesStore, selectPageSize);
export const useFavoritesStoreTotalElements = (): number =>
  useStore(favoritesStore, selectTotalElements);
export const useFavoritesStoreTotalPages = (): number =>
  useStore(favoritesStore, selectTotalPages);
export const useFavoritesStoreStatus = (): FavoritesState["status"] =>
  useStore(favoritesStore, selectStatus);
export const useFavoritesStoreError = (): string | null =>
  useStore(favoritesStore, selectError);
