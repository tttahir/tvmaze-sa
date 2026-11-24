import type { SearchStore } from "./types";

export const selectShows = (state: SearchStore) => state.shows;
export const selectGenres = (state: SearchStore) => state.genres;
export const selectTotalShows = (state: SearchStore) => state.totalShows;
export const selectTotalPages = (state: SearchStore) => state.totalPages;
export const selectCurrentPage = (state: SearchStore) => state.currentPage;
export const selectSelectedGenre = (state: SearchStore) => state.selectedGenre;
export const selectIsLoading = (state: SearchStore) => state.isLoading;
export const selectHasError = (state: SearchStore) => state.hasError;
export const selectError = (state: SearchStore) => state.error;
export const selectHasSearched = (state: SearchStore) => state.hasSearched;
