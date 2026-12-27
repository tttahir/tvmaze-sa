import { Router } from "express";
import { sendErrorResponse } from "../logic/utils/sendErrorResponse.ts";
import { setFeatureFlag } from "./logic/tasks/setFeatureFlag.ts";

export const featureFlagsRouter = Router();

featureFlagsRouter.use((_request, response, next) => {
  response.set("Cache-Control", "no-store");
  next();
});

featureFlagsRouter.get("/:name", (request, response) => {
  const { name } = request.params;
  const { isEnabled } = request.query;

  if (
    typeof name !== "string" ||
    (isEnabled !== "true" && isEnabled !== "false")
  ) {
    sendErrorResponse(response, "INVALID_PARAMS");
    return;
  }

  const result = setFeatureFlag(name, isEnabled === "true");
  if (result.errorCode) {
    sendErrorResponse(response, result.errorCode);
    return;
  }

  response.json(result.data);
});
