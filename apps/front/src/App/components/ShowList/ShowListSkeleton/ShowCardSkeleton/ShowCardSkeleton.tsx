import cardStyles from "App/components/ShowList/ShowListItem/ShowCard/ShowCard.module.css";
import styles from "./ShowCardSkeleton.module.css";

export function ShowCardSkeleton() {
  return (
    <div className={cardStyles.card}>
      <div className={styles.poster} />
      <div className={styles.content}>
        <div className={styles.heading}>
          <div className={styles.title} />
          <div className={styles.action} />
        </div>
        <div className={styles.genres} />
        <div className={styles.summary}>
          <div className={styles.line} />
          <div className={styles.line} />
          <div className={styles.line} />
          <div className={styles.line} />
        </div>
      </div>
    </div>
  );
}
