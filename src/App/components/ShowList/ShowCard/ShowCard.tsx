import { StarIcon } from "@phosphor-icons/react";
import { FavoriteToggle } from "./FavoriteToggle/FavoriteToggle";
import type { ShowCardProps } from "./types";
import { usePresenter } from "./logic/usePresenter";
import styles from "./ShowCard.module.css";

export function ShowCard(props: ShowCardProps) {
  const { image, genres, summary } = usePresenter(props);

  return (
    <article className={styles.card}>
      <div className={styles.poster}>
        {image ? (
          <img
            className={styles.image}
            src={image}
            alt={`Постер шоу «${props.show.name}»`}
            loading="lazy"
            width="210"
            height="295"
          />
        ) : (
          <span className={styles.placeholder}>Нет постера</span>
        )}
      </div>
      <div className={styles.content}>
        <div className={styles.heading}>
          <h2 className={styles.title}>
            <a className={styles.link} href={props.show.url}>
              {props.show.name}
            </a>
          </h2>
          <div className={styles.actions}>
            {props.show.rating.average !== null && (
              <span className={styles.rating}>
                <StarIcon className={styles.icon} weight="fill" />
                {props.show.rating.average}
              </span>
            )}
            <FavoriteToggle show={props.show} />
          </div>
        </div>
        {genres && <p className={styles.genres}>{genres}</p>}
        {summary && <p className={styles.summary}>{summary}</p>}
      </div>
    </article>
  );
}
