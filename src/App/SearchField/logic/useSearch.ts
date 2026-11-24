import { useEffect, useState } from "react";
import debounce from "lodash/debounce";
import { cancelLoadShows } from "App/tasks/loadShows";
import { searchShows } from "./tasks/searchShows";

const SEARCH_DEBOUNCE_DELAY = 350;

export function useSearch() {
  const [debouncedSearch] = useState(() =>
    debounce(searchShows, SEARCH_DEBOUNCE_DELAY),
  );

  useEffect(
    () => () => {
      debouncedSearch.cancel();
      cancelLoadShows();
    },
    [debouncedSearch],
  );

  function search(value: string) {
    cancelLoadShows();
    debouncedSearch(value);
  }

  return { search, flushSearch: debouncedSearch.flush };
}
