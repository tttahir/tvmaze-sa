import { useEffect } from "react";
import { useSessionStatus } from "store/session/sessionStore";
import {
  useSearchStoreShows,
  useSearchStoreTotalShows,
  useSearchStoreIsLoading,
  useSearchStoreError,
  useSearchStoreHasSearched,
  useSearchStoreCurrentPage,
  useSearchStoreTotalPages,
} from "App/SearchPage/store";
import { cancelLoadShows } from "App/SearchPage/tasks/loadShows";
import { searchShows } from "../tasks/searchShows";
import { readQueryFromUrl } from "./queryUrl";
import { errorMessages } from "./errorMessages";
import { changePage } from "./tasks/changePage";
import { getStatusMessage } from "./getStatusMessage";

export function usePresenter() {
  const sessionStatus = useSessionStatus();
  const shows = useSearchStoreShows();
  const totalShows = useSearchStoreTotalShows();
  const isLoading = useSearchStoreIsLoading();
  const error = useSearchStoreError();
  const hasSearched = useSearchStoreHasSearched();
  const page = useSearchStoreCurrentPage();
  const totalPages = useSearchStoreTotalPages();

  useEffect(() => {
    if (sessionStatus === "INITIALIZING") return;
    searchShows(readQueryFromUrl());
    return cancelLoadShows;
  }, [sessionStatus]);

  const statusMessage = getStatusMessage(
    isLoading,
    hasSearched,
    error,
    totalShows,
  );

  return {
    isLoading,
    isShowListVisible: isLoading || shows.length > 0,
    errorMessage: error ? errorMessages[error] : "",
    statusMessage,
    shows,
    page,
    totalPages,
    handlePageChange: changePage,
  };
}
