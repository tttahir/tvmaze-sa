import type { FavoritesResponse } from "@tvmaze-sa/types/favorites";
import { favoritesApi } from "api/favorites/favorites.api";
import { setFavoritesCount } from "store/favoritesCountStore";

export type LoadFavoritesResult =
  { status: "SUCCESS"; data: FavoritesResponse } | { status: "ERROR" };

const PAGE_SIZE = 3;
const activeRequests = new Map<number, Promise<LoadFavoritesResult>>();

async function fetchFavorites(page: number): Promise<LoadFavoritesResult> {
  try {
    const data = await favoritesApi.getFavorites(page, PAGE_SIZE);
    setFavoritesCount(data.pagination.totalElements);
    return { status: "SUCCESS", data };
  } catch {
    return { status: "ERROR" };
  }
}

export function loadFavorites(page = 1): Promise<LoadFavoritesResult> {
  const activeRequest = activeRequests.get(page);
  if (activeRequest) return activeRequest;

  const request = fetchFavorites(page).finally(() => {
    activeRequests.delete(page);
  });
  activeRequests.set(page, request);
  return request;
}
