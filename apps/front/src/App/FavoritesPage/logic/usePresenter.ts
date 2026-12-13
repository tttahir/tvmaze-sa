import { useEffect } from "react";
import {
  useFavoritesStoreShows,
  useFavoritesStoreCurrentPage,
  useFavoritesStoreTotalElements,
  useFavoritesStoreTotalPages,
  useFavoritesStoreStatus,
  useFavoritesStoreError,
} from "../store";
import { loadFavoritesPage } from "./tasks/loadFavoritesPage";
import { getStatusMessage } from "./getStatusMessage";
import type { FavoritesPageProps } from "../types";

export function usePresenter(props: FavoritesPageProps) {
  const shows = useFavoritesStoreShows();
  const page = useFavoritesStoreCurrentPage();
  const totalElements = useFavoritesStoreTotalElements();
  const totalPages = useFavoritesStoreTotalPages();
  const status = useFavoritesStoreStatus();
  const error = useFavoritesStoreError();

  useEffect(() => {
    loadFavoritesPage();
  }, []);

  const isLoading = status === "LOADING";
  const statusMessage = getStatusMessage(status, totalElements);

  function handleHomeClick() {
    props.setPage("SEARCH");
  }

  return {
    shows,
    page,
    totalPages,
    status,
    isLoading,
    isShowListVisible: isLoading || shows.length > 0,
    error: error ? "Не удалось загрузить избранное." : null,
    statusMessage,
    handlePageChange: loadFavoritesPage,
    handleHomeClick,
  };
}
