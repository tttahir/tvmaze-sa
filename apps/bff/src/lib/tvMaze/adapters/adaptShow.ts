import type { CatalogShow } from "types/shows.js";
import type { TvMazeShow } from "../core/types.js";
import { getTextFromHtml } from "../core/getTextFromHtml.js";

export function adaptShow(show: TvMazeShow): CatalogShow {
  return {
    ...show,
    image: show.image?.medium ?? show.image?.original ?? null,
    summary: show.summary ? getTextFromHtml(show.summary) : null,
  };
}
