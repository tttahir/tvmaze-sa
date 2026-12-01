import styles from "./ShowListSkeleton.module.css";

export function ShowListSkeleton() {
  return (
    <div className={styles.list}>
      {[0, 1, 2].map((index) => (
        <div className={styles.card} key={index}>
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
      ))}
    </div>
  );
}
