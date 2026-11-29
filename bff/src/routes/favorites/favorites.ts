import { Router } from "express";
import { TvMazeApiError } from "api/TvMazeApiError.js";
import { addFavorite } from "./logic/tasks/addFavorite.ts";
import { getFavorites } from "./logic/tasks/getFavorites.ts";
import { removeFavorite } from "./logic/tasks/removeFavorite.ts";
import { parsePaginationParams } from "../logic/parsePaginationParams.ts";

export const favoritesRouter = Router();

favoritesRouter.use((request, response, next) => {
  try {
    response.locals.pagination = parsePaginationParams(request.query);
    next();
  } catch {
    response.status(400).type("text/plain").send("INVALID_PARAMS");
  }
});

favoritesRouter.get("/", (_request, response) => {
  response.json(getFavorites(response.locals.pagination));
});

favoritesRouter.param("showId", (_request, response, next, value: string) => {
  if (!/^[1-9]\d*$/.test(value) || !Number.isSafeInteger(Number(value))) {
    response.status(400).type("text/plain").send("INVALID_PARAMS");
    return;
  }

  next();
});

favoritesRouter.put("/:showId", async (request, response) => {
  try {
    response.json(
      await addFavorite(
        Number(request.params.showId),
        response.locals.pagination,
      ),
    );
  } catch (error) {
    const isNotFound = error instanceof TvMazeApiError && error.status === 404;
    response
      .status(isNotFound ? 404 : 502)
      .type("text/plain")
      .send(isNotFound ? "SHOW_NOT_FOUND" : "SERVICE_UNAVAILABLE");
  }
});

favoritesRouter.delete("/:showId", (request, response) => {
  response.json(
    removeFavorite(Number(request.params.showId), response.locals.pagination),
  );
});
