import { HeartIcon } from "@phosphor-icons/react";
import { Toggle } from "uikit/Toggle/Toggle";
import { usePresenter } from "./logic/usePresenter";
import type { FavoriteToggleProps } from "./types";
import styles from "./FavoriteToggle.module.css";

export function FavoriteToggle(props: FavoriteToggleProps) {
  const { isUpdating, isFavorite, iconWeight, handleToggle } =
    usePresenter(props);

  return (
    <Toggle
      className={styles.toggle}
      pressed={isFavorite}
      disabled={isUpdating}
      onPressedChange={handleToggle}
    >
      <HeartIcon className={styles.icon} size={20} weight={iconWeight} />
    </Toggle>
  );
}
