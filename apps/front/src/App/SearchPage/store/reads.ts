import { useStore } from "zustand";
import type { SearchShowsError, Show } from "@tvmaze-sa/types/shows";
import { searchStore, type SearchState } from "./searchStore";

// Поисковый запрос
const selectQuery = (state: SearchState): string => state.query;
export const getSearchStoreQuery = (): string =>
  selectQuery(searchStore.getState());
export const useSearchStoreQuery = (): string =>
  useStore(searchStore, selectQuery);

// Найденные сериалы
const selectShows = (state: SearchState): Show[] => state.items;
export const getSearchStoreShows = (): Show[] =>
  selectShows(searchStore.getState());
export const useSearchStoreShows = (): Show[] =>
  useStore(searchStore, selectShows);

// Доступные жанры
const selectGenres = (state: SearchState): string[] => state.genres;
export const getSearchStoreGenres = (): string[] =>
  selectGenres(searchStore.getState());
export const useSearchStoreGenres = (): string[] =>
  useStore(searchStore, selectGenres);

// Общее количество найденных сериалов
const selectTotalShows = (state: SearchState): number =>
  state.pagination.totalElements;
export const getSearchStoreTotalShows = (): number =>
  selectTotalShows(searchStore.getState());
export const useSearchStoreTotalShows = (): number =>
  useStore(searchStore, selectTotalShows);

// Общее количество страниц
const selectTotalPages = (state: SearchState): number =>
  state.pagination.totalPages;
export const getSearchStoreTotalPages = (): number =>
  selectTotalPages(searchStore.getState());
export const useSearchStoreTotalPages = (): number =>
  useStore(searchStore, selectTotalPages);

// Текущая страница
const selectCurrentPage = (state: SearchState): number => state.pagination.page;
export const getSearchStoreCurrentPage = (): number =>
  selectCurrentPage(searchStore.getState());
export const useSearchStoreCurrentPage = (): number =>
  useStore(searchStore, selectCurrentPage);

// Выбранный жанр
const selectSelectedGenre = (state: SearchState): string | null => state.genre;
export const getSearchStoreSelectedGenre = (): string | null =>
  selectSelectedGenre(searchStore.getState());
export const useSearchStoreSelectedGenre = (): string | null =>
  useStore(searchStore, selectSelectedGenre);

// Состояние загрузки
const selectIsLoading = (state: SearchState): boolean => state.isLoading;
export const getSearchStoreIsLoading = (): boolean =>
  selectIsLoading(searchStore.getState());
export const useSearchStoreIsLoading = (): boolean =>
  useStore(searchStore, selectIsLoading);

// Ошибка поиска
const selectError = (state: SearchState): SearchShowsError | null =>
  state.error;
export const getSearchStoreError = (): SearchShowsError | null =>
  selectError(searchStore.getState());
export const useSearchStoreError = (): SearchShowsError | null =>
  useStore(searchStore, selectError);

// Признак выполненного поиска
const selectHasSearched = (state: SearchState): boolean => state.hasSearched;
export const getSearchStoreHasSearched = (): boolean =>
  selectHasSearched(searchStore.getState());
export const useSearchStoreHasSearched = (): boolean =>
  useStore(searchStore, selectHasSearched);
