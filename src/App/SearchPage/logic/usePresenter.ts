import {
  useSearchStoreShows,
  useSearchStoreTotalShows,
  useSearchStoreIsLoading,
  useSearchStoreError,
  useSearchStoreHasSearched,
  useSearchStoreCurrentPage,
  useSearchStoreTotalPages,
} from "App/store/useSearchStore";
import { errorMessages } from "./errorMessages";
import { changePage } from "./tasks/changePage";
import { getStatusMessage } from "./tasks/getStatusMessage";

export function usePresenter() {
  const shows = useSearchStoreShows();
  const totalShows = useSearchStoreTotalShows();
  const isLoading = useSearchStoreIsLoading();
  const error = useSearchStoreError();
  const hasSearched = useSearchStoreHasSearched();
  const page = useSearchStoreCurrentPage();
  const totalPages = useSearchStoreTotalPages();

  const statusMessage = getStatusMessage(
    isLoading,
    hasSearched,
    error,
    totalShows,
  );

  return {
    isLoading,
    errorMessage: error ? errorMessages[error] : "",
    statusMessage,
    shows,
    page,
    totalPages,
    handlePageChange: changePage,
  };
}
