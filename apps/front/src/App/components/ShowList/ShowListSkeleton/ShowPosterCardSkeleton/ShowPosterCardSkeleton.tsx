import cardStyles from "App/components/ShowList/ShowListItem/ShowPosterCard/ShowPosterCard.module.css";
import styles from "./ShowPosterCardSkeleton.module.css";

export function ShowPosterCardSkeleton() {
  return (
    <div className={cardStyles.card}>
      <div className={cardStyles.actions}>
        <div className={styles.rating} />
        <div className={styles.favorite} />
      </div>
      <div className={cardStyles.content}>
        <div className={styles.metadata} />
        <div className={styles.title} />
        <div className={styles.genres} />
      </div>
    </div>
  );
}
