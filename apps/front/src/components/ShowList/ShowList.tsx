import type { Show } from "@tvmaze-sa/types/shows";
import { useFeatureFlag } from "lib/featureFlags";
import { ShowCard } from "./ShowCard/ShowCard";
import { ShowPosterCard } from "./ShowPosterCard/ShowPosterCard";
import { ShowListSkeleton } from "./ShowListSkeleton/ShowListSkeleton";
import styles from "./ShowList.module.css";

interface ShowListProps {
  shows: Show[];
  isLoading: boolean;
}

export function ShowList(props: ShowListProps) {
  const isNewShowCardsEnabled = useFeatureFlag("isNewShowCardsEnabled");
  const design = isNewShowCardsEnabled ? "POSTER" : "DETAILS";

  return (
    <section
      className={styles.list}
      data-design={design}
      data-loading={props.isLoading}
    >
      {props.isLoading ? (
        <ShowListSkeleton design={design} />
      ) : (
        props.shows.map((show) =>
          design === "POSTER" ? (
            <ShowPosterCard key={show.id} show={show} />
          ) : (
            <ShowCard key={show.id} show={show} />
          ),
        )
      )}
    </section>
  );
}
