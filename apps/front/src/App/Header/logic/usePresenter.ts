import { useState } from "react";
import { useFavoritesCount } from "store/favoritesCountStore";
import { useSessionUser, useSessionStatus } from "store/session/sessionStore";
import { logout } from "./tasks/logout";
import type { HeaderProps } from "../types";

export function usePresenter(props: HeaderProps) {
  const favoriteCount = useFavoritesCount();
  const user = useSessionUser();
  const sessionStatus = useSessionStatus();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  function handleFavoritesClick() {
    props.setPage("FAVORITES");
  }

  function handleLoginClick() {
    props.setPage("LOGIN");
  }

  async function handleLogout() {
    if (isLoggingOut) return;
    setIsLoggingOut(true);
    await logout();
    setIsLoggingOut(false);
    props.setPage("SEARCH");
  }

  return {
    favoriteCount,
    isAuthenticated: sessionStatus === "AUTHENTICATED" && user !== null,
    email: user?.email ?? null,
    isLoggingOut,
    isAuthDisabled: isLoggingOut || sessionStatus === "INITIALIZING",
    handleFavoritesClick,
    handleLoginClick,
    handleLogout,
  };
}
