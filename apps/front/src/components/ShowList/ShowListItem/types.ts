import type { Show } from "@tvmaze-sa/types/shows";

export interface ShowListItemProps {
  show: Show;
  design: "POSTER" | "DETAILS";
}
