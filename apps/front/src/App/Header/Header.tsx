import { HeartIcon, SignOutIcon } from "@phosphor-icons/react";
import { Button } from "uikit/Button/Button";
import { usePresenter } from "./logic/usePresenter";
import type { HeaderProps } from "./types";
import styles from "./Header.module.css";

export function Header(props: HeaderProps) {
  const {
    favoriteCount,
    isAuthenticated,
    email,
    isLoggingOut,
    isAuthDisabled,
    handleFavoritesClick,
    handleLoginClick,
    handleLogout,
  } = usePresenter(props);

  return (
    <header className={styles.header}>
      <span className={styles.logo}>TV Shows</span>
      <div className={styles.actions}>
        {isAuthenticated && (
          <Button
            className={styles.navigation}
            onClick={handleFavoritesClick}
            disabled={isLoggingOut}
          >
            <HeartIcon className={styles.icon} size={20} />
            {favoriteCount}
          </Button>
        )}
        {email ? (
          <>
            <span className={styles.email} title={email}>
              {email}
            </span>
            <Button
              className={styles.navigation}
              title="Выйти"
              onClick={handleLogout}
              disabled={isAuthDisabled}
              loading={isLoggingOut}
            >
              <SignOutIcon size={20} />
            </Button>
          </>
        ) : (
          <Button onClick={handleLoginClick} disabled={isAuthDisabled}>
            Войти
          </Button>
        )}
      </div>
    </header>
  );
}
