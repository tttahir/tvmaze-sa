import type { FavoritesState } from "../store/favoritesStore";

export function getStatusMessage(
  status: FavoritesState["status"],
  totalElements: number,
  hasShows: boolean,
) {
  if (status === "READY" && !hasShows) {
    return totalElements === 0
      ? "В избранном пока нет шоу."
      : "На этой странице нет избранных шоу.";
  }

  return "";
}
