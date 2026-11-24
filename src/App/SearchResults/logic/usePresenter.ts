import {
  selectShows,
  selectTotalShows,
  selectIsLoading,
  selectHasError,
  selectError,
  selectHasSearched,
} from "App/store/selectors";
import { useSearchStore } from "App/store/useSearchStore";
import { errorMessages } from "./errorMessages";

export function usePresenter() {
  const shows = useSearchStore(selectShows);
  const totalShows = useSearchStore(selectTotalShows);
  const isLoading = useSearchStore(selectIsLoading);
  const hasError = useSearchStore(selectHasError);
  const error = useSearchStore(selectError);
  const hasSearched = useSearchStore(selectHasSearched);
  let statusMessage = "";

  if (isLoading) {
    statusMessage = "Ищем шоу…";
  } else if (hasSearched && !hasError) {
    statusMessage =
      totalShows === 0
        ? "Ничего не найдено. Попробуйте другое название."
        : `Найдено шоу: ${totalShows}`;
  }

  return {
    isLoading,
    errorMessage: error ? errorMessages[error] : "",
    statusMessage,
    shows,
  };
}
