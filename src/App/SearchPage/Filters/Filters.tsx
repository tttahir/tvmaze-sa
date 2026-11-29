import { SearchField } from "./SearchField/SearchField";
import { GenreFilter } from "./GenreFilter/GenreFilter";
import styles from "./Filters.module.css";

export function Filters() {
  return (
    <div className={styles.filters}>
      <SearchField />
      <GenreFilter />
    </div>
  );
}
