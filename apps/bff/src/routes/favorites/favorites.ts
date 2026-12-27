import { Router } from "express";
import { addFavorite } from "./logic/tasks/addFavorite.ts";
import { getFavorites } from "./logic/tasks/getFavorites.ts";
import { removeFavorite } from "./logic/tasks/removeFavorite.ts";
import { parsePaginationParams } from "../logic/utils/parsePaginationParams.ts";
import { sendErrorResponse } from "../logic/utils/sendErrorResponse.ts";
import { readSessionId } from "../logic/utils/sessionCookie.ts";
import { getSession } from "tasks/getSession.js";

export const favoritesRouter = Router();

favoritesRouter.use((request, response, next) => {
  response.set("Cache-Control", "no-store");
  const session = getSession(readSessionId(request.get("Cookie")));
  if (session.errorCode) {
    sendErrorResponse(response, session.errorCode);
    return;
  }
  response.locals.user = session.data;
  next();
});

favoritesRouter.get("/", (request, response) => {
  try {
    const params = parsePaginationParams(request.query);
    response.json(getFavorites(response.locals.user.email, params));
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
  const result = await addFavorite(
    response.locals.user.email,
    Number(request.params.showId),
  );
  if (result.errorCode) {
    sendErrorResponse(response, result.errorCode);
    return;
  }
  response.status(204).end();
});

favoritesRouter.delete("/:showId", (request, response) => {
  removeFavorite(response.locals.user.email, Number(request.params.showId));
  response.status(204).end();
});
