import { ShowCardSkeleton } from "./ShowCardSkeleton/ShowCardSkeleton";
import { ShowPosterCardSkeleton } from "./ShowPosterCardSkeleton/ShowPosterCardSkeleton";

interface ShowListSkeletonProps {
  design: "POSTER" | "DETAILS";
}

export function ShowListSkeleton(props: ShowListSkeletonProps) {
  const CardSkeleton =
    props.design === "POSTER" ? ShowPosterCardSkeleton : ShowCardSkeleton;

  return (
    <>
      {[0, 1, 2].map((index) => (
        <CardSkeleton key={index} />
      ))}
    </>
  );
}
