import type { Show } from "@tvmaze-sa/types/shows";

interface FavoriteEntry {
  show: Show;
  addedAt: number;
}

type FavoritesState = Record<
  string,
  Partial<Record<number, FavoriteEntry>> | undefined
>;

const state: FavoritesState = Object.create(null);

// Для tasks одобрен доступ к записям через get, set и remove.
export const favoritesStore = {
  get(email: string) {
    return state[email];
  },

  set(email: string, showId: number, entry: FavoriteEntry): void {
    state[email] = { ...state[email], [showId]: entry };
  },

  remove(email: string, showId: number): void {
    const entries = state[email];
    if (!entries) return;

    const nextEntries = { ...entries };
    delete nextEntries[showId];
    state[email] = nextEntries;
  },
};
