import { Router } from "express";
import { addFavorite } from "./logic/tasks/addFavorite.ts";
import { getFavorites } from "./logic/tasks/getFavorites.ts";
import { removeFavorite } from "./logic/tasks/removeFavorite.ts";
import { parsePaginationParams } from "../logic/parsePaginationParams.ts";
import { sendErrorResponse } from "../logic/sendErrorResponse.ts";

export const favoritesRouter = Router();

favoritesRouter.get("/", (request, response) => {
  try {
    const params = parsePaginationParams(request.query);
    response.json(getFavorites(params));
  } catch {
    sendErrorResponse(response, "INVALID_PARAMS");
  }
});

favoritesRouter.param("showId", (_request, response, next, value: string) => {
  if (!/^[1-9]\d*$/.test(value) || !Number.isSafeInteger(Number(value))) {
    sendErrorResponse(response, "INVALID_PARAMS");
    return;
  }

  next();
});

favoritesRouter.put("/:showId", async (request, response) => {
  try {
    const result = await addFavorite(Number(request.params.showId));

    if (!result.isSuccess) {
      sendErrorResponse(response, result.errorCode);
      return;
    }

    response.status(204).end();
  } catch {
    sendErrorResponse(response, "SERVICE_UNAVAILABLE");
  }
});

favoritesRouter.delete("/:showId", (request, response) => {
  removeFavorite(Number(request.params.showId));
  response.status(204).end();
});
