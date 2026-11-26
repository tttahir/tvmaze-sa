import {
  useSearchStoreShows,
  useSearchStoreTotalShows,
  useSearchStoreIsLoading,
  useSearchStoreError,
  useSearchStoreHasSearched,
} from "App/store/useSearchStore";
import { errorMessages } from "./errorMessages";

export function usePresenter() {
  const shows = useSearchStoreShows();
  const totalShows = useSearchStoreTotalShows();
  const isLoading = useSearchStoreIsLoading();
  const error = useSearchStoreError();
  const hasSearched = useSearchStoreHasSearched();
  let statusMessage = "";

  if (isLoading) {
    statusMessage = "Ищем шоу…";
  } else if (hasSearched && error === null) {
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
