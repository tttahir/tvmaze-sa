import { useEffect } from "react";
import { getSessionStatus, useSessionStatus } from "store/sessionStore";
import { loadFavorites } from "tasks/loadFavorites";
import { restoreSession } from "./tasks/restoreSession";

export function usePresenter() {
  const sessionStatus = useSessionStatus();

  useEffect(() => {
    if (getSessionStatus() === "INITIALIZING") restoreSession();
  }, []);

  useEffect(() => {
    if (sessionStatus === "AUTHENTICATED") loadFavorites();
  }, [sessionStatus]);
}
