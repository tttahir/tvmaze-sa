import type { Show } from "@tvmaze-sa/types/shows";
import { useFeatureFlag } from "lib/featureFlags";
import { ShowListItem } from "./ShowListItem/ShowListItem";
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
        props.shows.map((show) => (
          <ShowListItem key={show.id} show={show} design={design} />
        ))
      )}
    </section>
  );
}
