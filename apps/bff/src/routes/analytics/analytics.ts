import { json, Router } from "express";
import { sendErrorResponse } from "../logic/utils/sendErrorResponse.ts";
import { readSessionId } from "../logic/utils/sessionCookie.ts";
import { isAnalyticsEventBatch } from "./logic/utils/isAnalyticsEventBatch.ts";
import { saveAnalyticsEvents } from "./logic/tasks/saveAnalyticsEvents.ts";

export const analyticsRouter = Router();

analyticsRouter.post("/", json({ limit: "2mb" }), (request, response) => {
  const events: unknown = request.body;
  if (!isAnalyticsEventBatch(events)) {
    sendErrorResponse(response, "INVALID_PARAMS");
    return;
  }

  const sessionId = readSessionId(request.get("Cookie"));
  saveAnalyticsEvents(events, sessionId);
  response.status(204).end();
});
