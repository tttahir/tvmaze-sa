import type { TvMazeShow } from "@tvmaze-sa/types/shows";

export type { TvMazeShow };

export interface ShowSearchResult {
  score: number;
  show: TvMazeShow;
}
