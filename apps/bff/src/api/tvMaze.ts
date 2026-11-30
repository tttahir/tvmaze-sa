import type { Show } from "@tvmaze-sa/types/shows";
import { TvMazeApiError } from "./TvMazeApiError.ts";

export type TvMazeShow = Omit<Show, "isFavorite">;

interface ShowSearchResult {
  score: number;
  show: TvMazeShow;
}

interface RequestOptions {
  params?: Record<string, string | undefined>;
  errorMessage?: string;
}

class TvMazeApi {
  searchShows(showName?: string) {
    return this.request<ShowSearchResult[]>("/search/shows", {
      params: { q: showName },
    });
  }

  getShow(showId: number) {
    return this.request<TvMazeShow>(`/shows/${showId}`, {
      errorMessage: "Unable to load show",
    });
  }

  private async request<T>(
    path: string,
    { params, errorMessage }: RequestOptions = {},
  ): Promise<T> {
    const url = new URL(path, process.env.TVMAZE_API_URL);

    for (const [key, value] of Object.entries(params ?? {})) {
      if (value !== undefined) url.searchParams.set(key, value);
    }

    const response = await fetch(url, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      const message =
        errorMessage ??
        ((await response.json()) as { message: string }).message;
      throw new TvMazeApiError(response.status, message);
    }

    return response.json() as Promise<T>;
  }
}

export const tvMazeApi = new TvMazeApi();
