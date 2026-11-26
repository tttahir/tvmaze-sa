import { showsApi } from "api/shows/shows.api";
import type { SearchShowsParams } from "@tvmaze-sa/types/shows";
import { initialState } from "App/store/initialState";
import { useSearchStore } from "App/store/useSearchStore";

const PAGE_SIZE = 3;

let activeController: AbortController | null = null;

export function cancelLoadShows() {
  activeController?.abort();
  activeController = null;
}

export async function loadShows(params: SearchShowsParams) {
  cancelLoadShows();

  const { query = "", page = 1, genre } = params;
  useSearchStore.setState((state) => ({
    ...(query === state.query ? {} : initialState),
    query,
    page,
    genre: genre ?? null,
    isLoading: Boolean(query),
    error: null,
  }));

  if (!params.query) return;

  const controller = new AbortController();
  activeController = controller;
  const { signal } = controller;

  try {
    const result = await showsApi.searchShows(
      { ...params, size: PAGE_SIZE },
      signal,
    );

    if (signal.aborted) return;

    if (typeof result === "string") {
      useSearchStore.setState({
        error: result,
        items: [],
        genres: [],
        page: 1,
        totalElements: 0,
        totalPages: 0,
        isLoading: false,
      });
    } else {
      const { items, genres, pagination } = result;
      useSearchStore.setState({
        items,
        genres,
        ...pagination,
        error: null,
        hasSearched: true,
        isLoading: false,
      });
    }
  } catch {
    if (!signal.aborted) {
      useSearchStore.setState({
        error: "TVMAZE_UNAVAILABLE",
        items: [],
        genres: [],
        page: 1,
        totalElements: 0,
        totalPages: 0,
        isLoading: false,
      });
    }
  } finally {
    if (activeController === controller) activeController = null;
  }
}
