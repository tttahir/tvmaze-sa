import { Router } from "express";
import { parseSearchParams } from "./logic/utils/parseSearchParams.ts";
import { ParamsError } from "../logic/utils/parsePaginationParams.ts";
import { sendErrorResponse } from "../logic/utils/sendErrorResponse.ts";
import { searchShows } from "./logic/tasks/searchShows.ts";
import { readSessionId } from "../logic/utils/sessionCookie.ts";
import { getSession } from "tasks/getSession.js";

export const showsRouter = Router();

showsRouter.get("/", async (request, response) => {
  response.set("Cache-Control", "no-store");
  try {
    const params = parseSearchParams(request.query);
    const session = getSession(readSessionId(request.get("Cookie")));
    const result = await searchShows(params, session.data?.email ?? null);

    if (result.errorCode) {
      sendErrorResponse(response, result.errorCode);
      return;
    }

    response.json(result.data);
  } catch (error) {
    sendErrorResponse(
      response,
      error instanceof ParamsError ? "INVALID_PARAMS" : "SERVICE_UNAVAILABLE",
    );
  }
});
