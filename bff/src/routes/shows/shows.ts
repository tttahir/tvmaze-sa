import { Router } from "express";
import { TvMazeApiError } from "api/TvMazeApiError.js";
import { parseSearchParams } from "./logic/parseSearchParams.ts";
import { ParamsError } from "../logic/parsePaginationParams.ts";
import { searchShows } from "./logic/tasks/searchShows.ts";

export const showsRouter = Router();

showsRouter.get("/", async (request, response) => {
  try {
    const params = parseSearchParams(request.query);
    response.json(await searchShows(params));
  } catch (error) {
    if (error instanceof ParamsError) {
      response.status(400).type("text/plain").send("INVALID_PARAMS");
      return;
    }

    const isInvalidQuery =
      error instanceof TvMazeApiError && error.status === 400;
    response
      .status(isInvalidQuery ? 400 : 502)
      .type("text/plain")
      .send(isInvalidQuery ? "INVALID_QUERY" : "SERVICE_UNAVAILABLE");
  }
});
