import { useEffect, useState } from "react";
import debounce from "lodash/debounce";
import { cancelLoadShows } from "App/SearchPage/tasks/loadShows";
import { searchShows } from "App/SearchPage/tasks/searchShows";

const SEARCH_DEBOUNCE_DELAY = 350;

export function useSearch() {
  const [debouncedSearch] = useState(() =>
    debounce(searchShows, SEARCH_DEBOUNCE_DELAY),
  );

  useEffect(() => () => debouncedSearch.cancel(), [debouncedSearch]);

  function search(value: string) {
    cancelLoadShows();
    debouncedSearch(value);
  }

  return { search, flushSearch: debouncedSearch.flush };
}
