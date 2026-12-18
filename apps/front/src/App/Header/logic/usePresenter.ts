import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { useFavoritesCount } from "store/favoritesCountStore";
import { useSessionUser, useSessionStatus } from "store/sessionStore";
import { logout } from "./tasks/logout";

export function usePresenter() {
  const navigate = useNavigate();
  const { pathname, search } = useLocation();
  const favoriteCount = useFavoritesCount();
  const user = useSessionUser();
  const sessionStatus = useSessionStatus();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  function handleFavoritesClick() {
    if (pathname === "/favorites") return;
    navigate({ pathname: "/favorites", search });
  }

  function handleLoginClick() {
    if (pathname === "/login") return;
    navigate({ pathname: "/login", search });
  }

  async function handleLogout() {
    if (isLoggingOut) return;
    setIsLoggingOut(true);
    await logout();
    setIsLoggingOut(false);

    if (pathname === "/") return;
    navigate({ pathname: "/", search }, { replace: true });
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
