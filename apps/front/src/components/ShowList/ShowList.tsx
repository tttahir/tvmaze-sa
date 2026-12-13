import type { Show } from "@tvmaze-sa/types/shows";
import { useFeatureFlag } from "lib/featureFlags";
import { ShowCard } from "./ShowCard/ShowCard";
import { ShowPosterCard } from "./ShowPosterCard/ShowPosterCard";
import styles from "./ShowList.module.css";

interface ShowListProps {
  shows: Show[];
}

export function ShowList(props: ShowListProps) {
  const isNewShowCardsEnabled = useFeatureFlag("isNewShowCardsEnabled");

  return (
    <section
      className={styles.list}
      data-design={isNewShowCardsEnabled ? "POSTER" : "DETAILS"}
    >
      {props.shows.map((show) =>
        isNewShowCardsEnabled ? (
          <ShowPosterCard key={show.id} show={show} />
        ) : (
          <ShowCard key={show.id} show={show} />
        ),
      )}
    </section>
  );
}
