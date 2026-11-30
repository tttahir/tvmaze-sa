import type { FavoritesResponse } from "@tvmaze-sa/types/favorites";
import { Api } from "api/Api";

class FavoritesApi {
  private readonly api = new Api();

  getFavorites(page: number, pageSize: number) {
    return this.api.request<FavoritesResponse>("/favorites", {
      params: { page, size: pageSize },
    });
  }

  addFavorite(showId: number) {
    return this.api.request<FavoritesResponse>(`/favorites/${showId}`, {
      method: "PUT",
    });
  }

  removeFavorite(showId: number) {
    return this.api.request<FavoritesResponse>(`/favorites/${showId}`, {
      method: "DELETE",
    });
  }
}

export const favoritesApi = new FavoritesApi();
