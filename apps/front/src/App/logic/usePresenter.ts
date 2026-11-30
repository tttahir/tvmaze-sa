import { useEffect, useState } from "react";
import { loadFavorites } from "App/tasks/loadFavorites";
import type { Page } from "../types";

export function usePresenter() {
  const [page, setCurrentPage] = useState<Page>("search");

  useEffect(() => {
    loadFavorites();
  }, []);

  function setPage(nextPage: Page) {
    setCurrentPage(nextPage);
    if (nextPage === "favorites") {
      loadFavorites(1);
    }
  }

  return {
    page,
    setPage,
  };
}
