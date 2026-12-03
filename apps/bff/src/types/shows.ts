import type { Show } from "@tvmaze-sa/types/shows";

export type CatalogShow = Omit<Show, "isFavorite">;
