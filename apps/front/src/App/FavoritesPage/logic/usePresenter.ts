import { useEffect } from "react";
import { useLocation, useNavigate, useRevalidator } from "react-router";
import { useSessionStatus } from "store/sessionStore";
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

export function usePresenter() {
  const navigate = useNavigate();
  const { pathname, search } = useLocation();
  const { revalidate } = useRevalidator();
  const isAuthenticated = useSessionStatus() === "AUTHENTICATED";
  const shows = useFavoritesStoreShows();
  const page = useFavoritesStoreCurrentPage();
  const totalElements = useFavoritesStoreTotalElements();
  const totalPages = useFavoritesStoreTotalPages();
  const status = useFavoritesStoreStatus();
  const error = useFavoritesStoreError();

  useEffect(() => {
    loadFavoritesPage();
  }, []);

  useEffect(() => {
    if (!isAuthenticated) revalidate();
  }, [isAuthenticated, revalidate]);

  const isLoading = status === "LOADING";
  const statusMessage = getStatusMessage(status, totalElements);

  function handleHomeClick() {
    if (pathname === "/") return;
    navigate({ pathname: "/", search });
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
