import { FavoriteToggle } from "./FavoriteToggle/FavoriteToggle";
import { ShowCard } from "./ShowCard/ShowCard";
import { ShowPosterCard } from "./ShowPosterCard/ShowPosterCard";
import type { ShowListItemProps } from "./types";
import styles from "./ShowListItem.module.css";

export function ShowListItem(props: ShowListItemProps) {
  const Card = props.design === "POSTER" ? ShowPosterCard : ShowCard;

  return (
    <article className={styles.card} data-design={props.design}>
      <Card show={props.show} />
      <div className={styles.favorite}>
        <FavoriteToggle show={props.show} />
      </div>
    </article>
  );
}
