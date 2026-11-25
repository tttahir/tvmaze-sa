import type { Show } from "@tvmaze-sa/types/shows";
import { ShowCard } from "./ShowCard/ShowCard";
import styles from "./ShowList.module.css";

interface ShowListProps {
  shows: Show[];
}

export function ShowList(props: ShowListProps) {
  return (
    <section className={styles.list} aria-label="Найденные шоу">
      {props.shows.map((show) => (
        <ShowCard key={show.id} show={show} />
      ))}
    </section>
  );
}
