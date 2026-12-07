import type { FavoritesResponse } from "@tvmaze-sa/types/favorites";
import { favoritesApi } from "api/favorites/favorites.api";
import { setFavoritesCount } from "store/favoritesCountStore";
import { getSessionStatus } from "store/session/sessionStore";
import { expireSession } from "./expireSession";

export type LoadFavoritesResult =
  | { status: "SUCCESS"; data: FavoritesResponse }
  | { status: "ERROR" | "UNAUTHORIZED" };

const PAGE_SIZE = 3;

export async function loadFavorites(page = 1): Promise<LoadFavoritesResult> {
  if (getSessionStatus() !== "AUTHENTICATED") {
    return { status: "UNAUTHORIZED" };
  }

  try {
    // По решению проекта допустима обработка позднего ответа после смены сессии:
    // он может обновить избранное или сбросить текущую сессию.
    const data = await favoritesApi.getFavorites(page, PAGE_SIZE);
    if (data === "UNAUTHORIZED") {
      expireSession();
      return { status: "UNAUTHORIZED" };
    }
    if (typeof data === "string") return { status: "ERROR" };
    setFavoritesCount(data.pagination.totalElements);
    return { status: "SUCCESS", data };
  } catch {
    return { status: "ERROR" };
  }
}
