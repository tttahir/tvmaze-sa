import type { CatalogShow } from "types/shows.js";

export type TvMazeShow = Omit<CatalogShow, "image"> & {
  image: { medium?: string | null; original?: string | null } | null;
};
