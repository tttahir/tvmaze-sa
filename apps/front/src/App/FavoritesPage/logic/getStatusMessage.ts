import type { FavoritesState } from "../store/favoritesStore";

export function getStatusMessage(
  status: FavoritesState["status"],
  totalElements: number,
) {
  if (status === "READY" && totalElements === 0) {
    return "В избранном пока нет шоу.";
  }

  return "";
}
