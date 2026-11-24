import type { Show } from "@tvmaze-sa/types/shows";
import { TvMazeApiError } from "./TvMazeApiError.ts";

interface ShowSearchResult {
  score: number;
  show: Show;
}

export async function searchTvMazeShows(
  showName?: string,
): Promise<ShowSearchResult[]> {
  const url = new URL("/search/shows", process.env.TVMAZE_API_URL);
  if (showName !== undefined) url.searchParams.set("q", showName);

  const response = await fetch(url, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    const error = (await response.json()) as { message: string };
    throw new TvMazeApiError(response.status, error.message);
  }

  return (await response.json()) as ShowSearchResult[];
}
