import type { SearchShowsError } from "@tvmaze-sa/types/shows";

export function getStatusMessage(
  isLoading: boolean,
  hasSearched: boolean,
  error: SearchShowsError | null,
  totalShows: number,
) {
  if (isLoading) {
    return "Ищем шоу…";
  }

  if (hasSearched && error === null) {
    return totalShows === 0
      ? "Ничего не найдено. Попробуйте другое название."
      : `Найдено шоу: ${totalShows}`;
  }

  return "";
}
