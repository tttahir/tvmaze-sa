import type { PosterProps } from "./types";
import styles from "./Poster.module.css";

export function Poster(props: PosterProps) {
  return (
    <div className={styles.poster}>
      {props.image ? (
        <img
          className={styles.image}
          src={props.image}
          alt={`Постер шоу «${props.showName}»`}
          loading="lazy"
          width="210"
          height="295"
        />
      ) : (
        <span className={styles.placeholder}>Нет постера</span>
      )}
    </div>
  );
}
