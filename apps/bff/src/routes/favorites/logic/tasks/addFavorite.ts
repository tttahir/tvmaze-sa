import { tvMazeApi } from "api/tvMaze.js";
import { favoritesStore } from "store/favorites.js";

export async function addFavorite(showId: number): Promise<void> {
  if (!favoritesStore.get(showId)) {
    const show = await tvMazeApi.getShow(showId);
    favoritesStore.add(show);
  }
}
