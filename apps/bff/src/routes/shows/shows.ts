import { Router } from "express";
import { parseSearchParams } from "./logic/parseSearchParams.ts";
import { ParamsError } from "../logic/parsePaginationParams.ts";
import { sendErrorResponse } from "../logic/sendErrorResponse.ts";
import { searchShows } from "./logic/tasks/searchShows.ts";

export const showsRouter = Router();

showsRouter.get("/", async (request, response) => {
  try {
    const params = parseSearchParams(request.query);
    const result = await searchShows(params);

    if (!result.isSuccess) {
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
