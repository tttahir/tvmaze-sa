import { useStore } from "zustand";
import type { Show } from "@tvmaze-sa/types/shows";
import { favoritesStore, type FavoritesState } from "./favoritesStore";

// Избранные сериалы
const selectShows = (state: FavoritesState): Show[] => state.items;
export const getFavoritesStoreShows = (): Show[] =>
  selectShows(favoritesStore.getState());
export const useFavoritesStoreShows = (): Show[] =>
  useStore(favoritesStore, selectShows);

// Текущая страница
const selectCurrentPage = (state: FavoritesState): number =>
  state.pagination.page;
export const getFavoritesStoreCurrentPage = (): number =>
  selectCurrentPage(favoritesStore.getState());
export const useFavoritesStoreCurrentPage = (): number =>
  useStore(favoritesStore, selectCurrentPage);

// Количество сериалов на странице
const selectPageSize = (state: FavoritesState): number => state.pagination.size;
export const getFavoritesStorePageSize = (): number =>
  selectPageSize(favoritesStore.getState());
export const useFavoritesStorePageSize = (): number =>
  useStore(favoritesStore, selectPageSize);

// Общее количество избранных сериалов
const selectTotalElements = (state: FavoritesState): number =>
  state.pagination.totalElements;
export const getFavoritesStoreTotalElements = (): number =>
  selectTotalElements(favoritesStore.getState());
export const useFavoritesStoreTotalElements = (): number =>
  useStore(favoritesStore, selectTotalElements);

// Общее количество страниц
const selectTotalPages = (state: FavoritesState): number =>
  state.pagination.totalPages;
export const getFavoritesStoreTotalPages = (): number =>
  selectTotalPages(favoritesStore.getState());
export const useFavoritesStoreTotalPages = (): number =>
  useStore(favoritesStore, selectTotalPages);

// Статус загрузки избранного
const selectStatus = (state: FavoritesState): FavoritesState["status"] =>
  state.status;
export const getFavoritesStoreStatus = (): FavoritesState["status"] =>
  selectStatus(favoritesStore.getState());
export const useFavoritesStoreStatus = (): FavoritesState["status"] =>
  useStore(favoritesStore, selectStatus);

// Ошибка загрузки избранного
const selectError = (state: FavoritesState): FavoritesState["error"] =>
  state.error;
export const getFavoritesStoreError = (): FavoritesState["error"] =>
  selectError(favoritesStore.getState());
export const useFavoritesStoreError = (): FavoritesState["error"] =>
  useStore(favoritesStore, selectError);
