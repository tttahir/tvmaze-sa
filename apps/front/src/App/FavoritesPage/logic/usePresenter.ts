import {
  useFavoritesStoreShows,
  useFavoritesStoreCurrentPage,
  useFavoritesStoreTotalElements,
  useFavoritesStoreTotalPages,
  useFavoritesStoreStatus,
  useFavoritesStoreError,
} from "App/store/useFavoritesStore";
import { loadFavorites } from "App/tasks/loadFavorites";
import { getStatusMessage } from "./tasks/getStatusMessage";
import type { FavoritesPageProps } from "../types";

export function usePresenter(props: FavoritesPageProps) {
  const shows = useFavoritesStoreShows();
  const page = useFavoritesStoreCurrentPage();
  const totalElements = useFavoritesStoreTotalElements();
  const totalPages = useFavoritesStoreTotalPages();
  const status = useFavoritesStoreStatus();
  const error = useFavoritesStoreError();

  const statusMessage = getStatusMessage(status, totalElements);

  function handleHomeClick() {
    props.setPage("search");
  }

  return {
    shows,
    page,
    totalPages,
    status,
    error,
    statusMessage,
    handlePageChange: loadFavorites,
    handleHomeClick,
  };
}
