import { showsApi } from "api/shows/shows.api";
import type { SearchShowsParams } from "@tvmaze-sa/types/shows";
import { useSearchStore } from "App/store/useSearchStore";

let activeController: AbortController | null = null;

export function cancelLoadShows() {
  activeController?.abort();
  activeController = null;
}

export async function loadShows(params: SearchShowsParams) {
  cancelLoadShows();

  const { startSearch, completeSearch, failSearch } = useSearchStore.getState();
  startSearch(params);

  if (!params.q) return;

  const controller = new AbortController();
  activeController = controller;
  const { signal } = controller;

  try {
    const result = await showsApi.searchShows(params, signal);

    if (signal.aborted) return;

    if (typeof result === "string") failSearch(result);
    else completeSearch(result);
  } catch {
    if (!signal.aborted) failSearch();
  } finally {
    if (activeController === controller) activeController = null;
  }
}
