import type { Show } from "@tvmaze-sa/types/shows";
import type { CatalogShow } from "types/shows.js";

interface FavoriteEntry {
  show: Show;
  addedAt: number;
}

const favorite: Partial<Record<number, FavoriteEntry>> = {};

export const favoritesStore = {
  get(showId: number) {
    return favorite[showId]?.show;
  },
  getAll(): Show[] {
    return Object.values(favorite)
      .filter((entry) => entry !== undefined)
      .sort((left, right) => right.addedAt - left.addedAt)
      .map(({ show }) => show);
  },
  add(show: CatalogShow) {
    if (!favorite[show.id]) {
      favorite[show.id] = {
        show: { ...show, isFavorite: true },
        addedAt: Date.now(),
      };
    }
  },
  remove(showId: number) {
    delete favorite[showId];
  },
};
