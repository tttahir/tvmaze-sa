import { Router } from "express";
import { openServerMessageStream } from "lib/serverMessages/index.js";
import { getFeatureFlags } from "./logic/tasks/getFeatureFlags.ts";

export const eventsRouter = Router();

eventsRouter.get("/", (_request, response) => {
  openServerMessageStream(response, [
    { type: "FEATURE_FLAGS_UPDATED", payload: getFeatureFlags() },
  ]);
});
