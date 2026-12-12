import type { ShowPosterCardProps } from "../types";

// TODO: какой-то избыточный получился
export function usePresenter(props: ShowPosterCardProps) {
  const premiereYear = props.show.premiered?.slice(0, 4);
  const channelName = props.show.network?.name ?? props.show.webChannel?.name;
  const metadata = [premiereYear, channelName].filter(Boolean).join(" · ");
  const genresText = props.show.genres.join(" · ");

  return { metadata, genresText };
}
