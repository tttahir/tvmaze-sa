import { useEffect, useEffectEvent } from "react";
import { useSearchParams } from "react-router";
import { useSessionStatus } from "store/sessionStore";
import {
  useSearchStoreShows,
  useSearchStoreTotalShows,
  useSearchStoreIsLoading,
  useSearchStoreError,
  useSearchStoreHasSearched,
  useSearchStoreTotalPages,
} from "App/SearchPage/store";
import { cancelLoadShows, loadShows } from "./tasks/loadShows";
import { errorMessages } from "./errorMessages";
import { getStatusMessage } from "./getStatusMessage";
import { buildSearchParams, readSearchParams } from "./queryUrl";

export function usePresenter() {
  const sessionStatus = useSessionStatus();
  const [searchParams, setSearchParams] = useSearchParams();
  const shows = useSearchStoreShows();
  const totalShows = useSearchStoreTotalShows();
  const isLoading = useSearchStoreIsLoading();
  const error = useSearchStoreError();
  const hasSearched = useSearchStoreHasSearched();
  const totalPages = useSearchStoreTotalPages();
  const { page } = readSearchParams(searchParams);

  const loadCurrentQuery = useEffectEvent(() => {
    loadShows(readSearchParams(searchParams), { isNewQuery: true });
  });

  useEffect(() => {
    if (sessionStatus === "INITIALIZING") return;
    loadCurrentQuery();
    return cancelLoadShows;
  }, [sessionStatus]);

  function handlePageChange(nextPage: number) {
    if (nextPage === page) return;

    const { params } = buildSearchParams(searchParams, { page: nextPage });

    setSearchParams(params, { replace: true });
    loadShows(readSearchParams(params));
  }

  const hasShows = shows.length > 0;
  const statusMessage = getStatusMessage(
    isLoading,
    hasSearched,
    error,
    totalShows,
    hasShows,
  );

  return {
    isLoading,
    isShowListVisible: isLoading || hasShows,
    isPaginationVisible: hasShows && totalPages > 1,
    errorMessage: error ? errorMessages[error] : "",
    statusMessage,
    shows,
    page,
    totalPages,
    handlePageChange,
  };
}
