import { showsApi } from "lib/api";
import type { SearchShowsParams } from "@tvmaze-sa/types/shows";
import {
  resetSearchStore,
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

export async function loadShows(
  params: SearchShowsParams,
  { isNewQuery = false }: { isNewQuery?: boolean } = {},
) {
  cancelLoadShows();

  const query = params.query?.trim() ?? "";
  const isLoading = Boolean(query);

  if (isNewQuery || !isLoading) {
    resetSearchStore(isLoading);
  } else {
    startRequestInSearchStore();
  }

  if (!isLoading) return;

  const controller = new AbortController();
  activeController = controller;
  const { signal } = controller;

  try {
    const result = await showsApi.searchShows(
      { ...params, query, size: PAGE_SIZE },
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
