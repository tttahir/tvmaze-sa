import { showsApi } from "api/shows/shows.api";
import type { SearchShowsParams } from "@tvmaze-sa/types/shows";
import {
  startRequestInSearchStore,
  completeRequestInSearchStore,
  failRequestInSearchStore,
} from "App/SearchPage/store/writes";

const PAGE_SIZE = 3;

let activeController: AbortController | null = null;

export function cancelLoadShows() {
  activeController?.abort();
  activeController = null;
}

export async function loadShows(params: SearchShowsParams) {
  cancelLoadShows();

  startRequestInSearchStore(params);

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
      failRequestInSearchStore(
        result === "INVALID_PARAMS" ? result : "SERVICE_UNAVAILABLE",
      );
    } else {
      completeRequestInSearchStore(result);
    }
  } catch {
    if (!signal.aborted) {
      failRequestInSearchStore("SERVICE_UNAVAILABLE");
    }
  } finally {
    if (activeController === controller) activeController = null;
  }
}
