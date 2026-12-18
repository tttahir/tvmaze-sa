import type { TvMazeShow } from "lib/tvMaze/core/types.js";

function createShow(id: number, genres: string[]): TvMazeShow {
  return {
    id,
    name: `Show ${id}`,
    genres,
    url: `https://www.tvmaze.com/shows/${id}`,
    type: "Scripted",
    language: "English",
    status: "Ended",
    runtime: 45,
    averageRuntime: 45,
    premiered: null,
    ended: null,
    officialSite: null,
    schedule: { time: "", days: [] },
    rating: { average: null },
    weight: 1,
    network: null,
    webChannel: null,
    dvdCountry: null,
    externals: { tvrage: null, thetvdb: null, imdb: null },
    image: null,
    summary: null,
    updated: 0,
    _links: { self: { href: `https://api.tvmaze.com/shows/${id}` } },
  };
}

export const shows = [
  createShow(1, ["Drama", "Comedy"]),
  createShow(2, ["Drama"]),
  createShow(3, ["Comedy"]),
  createShow(4, ["Drama", "Action"]),
  createShow(5, ["Drama"]),
  createShow(6, []),
  createShow(7, ["Action"]),
];
