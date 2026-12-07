import { useStore } from "zustand";
import type { SearchShowsError, Show } from "@tvmaze-sa/types/shows";
import { searchStore, type SearchState } from "./searchStore";

const selectQuery = (state: SearchState): string => state.query;
const selectShows = (state: SearchState): Show[] => state.items;
const selectGenres = (state: SearchState): string[] => state.genres;
const selectTotalShows = (state: SearchState): number =>
  state.pagination.totalElements;
const selectTotalPages = (state: SearchState): number =>
  state.pagination.totalPages;
const selectCurrentPage = (state: SearchState): number => state.pagination.page;
const selectSelectedGenre = (state: SearchState): string | null => state.genre;
const selectIsLoading = (state: SearchState): boolean => state.isLoading;
const selectError = (state: SearchState): SearchShowsError | null =>
  state.error;
const selectHasSearched = (state: SearchState): boolean => state.hasSearched;

export const getSearchStoreQuery = (): string =>
  selectQuery(searchStore.getState());
export const getSearchStoreShows = (): Show[] =>
  selectShows(searchStore.getState());
export const getSearchStoreGenres = (): string[] =>
  selectGenres(searchStore.getState());
export const getSearchStoreTotalShows = (): number =>
  selectTotalShows(searchStore.getState());
export const getSearchStoreTotalPages = (): number =>
  selectTotalPages(searchStore.getState());
export const getSearchStoreCurrentPage = (): number =>
  selectCurrentPage(searchStore.getState());
export const getSearchStoreSelectedGenre = (): string | null =>
  selectSelectedGenre(searchStore.getState());
export const getSearchStoreIsLoading = (): boolean =>
  selectIsLoading(searchStore.getState());
export const getSearchStoreError = (): SearchShowsError | null =>
  selectError(searchStore.getState());
export const getSearchStoreHasSearched = (): boolean =>
  selectHasSearched(searchStore.getState());

export const useSearchStoreQuery = (): string =>
  useStore(searchStore, selectQuery);
export const useSearchStoreShows = (): Show[] =>
  useStore(searchStore, selectShows);
export const useSearchStoreGenres = (): string[] =>
  useStore(searchStore, selectGenres);
export const useSearchStoreTotalShows = (): number =>
  useStore(searchStore, selectTotalShows);
export const useSearchStoreTotalPages = (): number =>
  useStore(searchStore, selectTotalPages);
export const useSearchStoreCurrentPage = (): number =>
  useStore(searchStore, selectCurrentPage);
export const useSearchStoreSelectedGenre = (): string | null =>
  useStore(searchStore, selectSelectedGenre);
export const useSearchStoreIsLoading = (): boolean =>
  useStore(searchStore, selectIsLoading);
export const useSearchStoreError = (): SearchShowsError | null =>
  useStore(searchStore, selectError);
export const useSearchStoreHasSearched = (): boolean =>
  useStore(searchStore, selectHasSearched);
