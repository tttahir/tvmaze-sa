import type { Show } from "@tvmaze-sa/types/shows";

interface FavoriteEntry {
  show: Show;
  addedAt: number;
}

export const favoritesStore: Record<
  string,
  Partial<Record<number, FavoriteEntry>> | undefined
> = Object.create(null);
