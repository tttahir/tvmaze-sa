import { HeartIcon } from "@phosphor-icons/react";
import { Button } from "uikit/Button/Button";
import { usePresenter } from "./logic/usePresenter";
import type { HeaderProps } from "./types";
import styles from "./Header.module.css";

export function Header(props: HeaderProps) {
  const { favoriteCount, handleClick } = usePresenter(props);

  return (
    <header className={styles.header}>
      <span className={styles.logo}>TV Shows</span>
      <Button className={styles.navigation} onClick={handleClick}>
        <HeartIcon className={styles.icon} size={20} />
        {favoriteCount}
      </Button>
    </header>
  );
}
