import { useEffect } from "react";
import { useSessionStatus } from "store/session/sessionStore";
import { loadFavorites } from "tasks/loadFavorites";
import { restoreSession } from "./tasks/restoreSession";
import { usePage, setPage } from "../store/pageStore";

export function usePresenter() {
  const page = usePage();
  const sessionStatus = useSessionStatus();

  useEffect(() => {
    restoreSession();
  }, []);

  useEffect(() => {
    if (sessionStatus === "AUTHENTICATED") loadFavorites();
  }, [sessionStatus]);

  return {
    page:
      page === "FAVORITES" && sessionStatus !== "AUTHENTICATED"
        ? "LOGIN"
        : page,
    setPage,
  };
}
