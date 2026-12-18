import { useEffect, useState } from "react";
import debounce from "lodash/debounce";
import type { SearchShowsParams } from "@tvmaze-sa/types/shows";
import {
  cancelLoadShows,
  loadShows,
} from "App/SearchPage/logic/tasks/loadShows";

const SEARCH_DEBOUNCE_DELAY = 350;

export function useSearch() {
  const [debouncedSearch] = useState(() =>
    debounce(loadShows, SEARCH_DEBOUNCE_DELAY),
  );

  useEffect(() => () => debouncedSearch.cancel(), [debouncedSearch]);

  function search(params: SearchShowsParams) {
    cancelLoadShows();
    debouncedSearch(params, { isNewQuery: true });
  }

  return { search, flushSearch: debouncedSearch.flush };
}
