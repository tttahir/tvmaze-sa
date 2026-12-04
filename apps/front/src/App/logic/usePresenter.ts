import { useEffect, useState } from "react";
import { loadFavorites } from "tasks/loadFavorites";
import { restoreSession } from "./tasks/restoreSession";
import type { Page } from "../types";

export function usePresenter() {
  const [page, setCurrentPage] = useState<Page>("SEARCH");

  useEffect(() => {
    loadFavorites();
    restoreSession();
  }, []);

  function setPage(nextPage: Page) {
    setCurrentPage(nextPage);
  }

  return {
    page,
    setPage,
  };
}
