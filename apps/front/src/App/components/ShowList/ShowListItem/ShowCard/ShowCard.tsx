import { StarIcon } from "@phosphor-icons/react";
import type { ShowCardProps } from "./types";
import styles from "./ShowCard.module.css";

export function ShowCard(props: ShowCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.poster}>
        {props.show.image ? (
          <img
            className={styles.image}
            src={props.show.image}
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
          {props.show.rating.average !== null && (
            <div className={styles.actions}>
              <span className={styles.rating}>
                <StarIcon className={styles.icon} weight="fill" />
                {props.show.rating.average}
              </span>
            </div>
          )}
        </div>
        {props.show.genres.length > 0 && (
          <p className={styles.genres}>
            {props.show.genres.map((genre) => (
              <span key={genre}>{genre}</span>
            ))}
          </p>
        )}
        {props.show.summary && (
          <p className={styles.summary}>{props.show.summary}</p>
        )}
      </div>
    </div>
  );
}
