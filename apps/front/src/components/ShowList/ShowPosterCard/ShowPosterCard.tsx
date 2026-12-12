import { StarIcon } from "@phosphor-icons/react";
import { FavoriteToggle } from "../components/FavoriteToggle/FavoriteToggle";
import { Poster } from "./Poster/Poster";
import { usePresenter } from "./logic/usePresenter";
import type { ShowPosterCardProps } from "./types";
import styles from "./ShowPosterCard.module.css";

export function ShowPosterCard(props: ShowPosterCardProps) {
  const { metadata, genresText } = usePresenter(props);

  return (
    <article className={styles.card}>
      <Poster image={props.show.image} showName={props.show.name} />
      <div className={styles.actions}>
        {props.show.rating.average !== null && (
          <span className={styles.rating}>
            <StarIcon weight="fill" size={14} />
            {props.show.rating.average}
          </span>
        )}
        <div className={styles.favorite}>
          <FavoriteToggle show={props.show} />
        </div>
      </div>
      <div className={styles.content}>
        {metadata && <p className={styles.metadata}>{metadata}</p>}
        <h2 className={styles.title}>
          <a className={styles.link} href={props.show.url}>
            {props.show.name}
          </a>
        </h2>
        {genresText && <p className={styles.genres}>{genresText}</p>}
      </div>
    </article>
  );
}
