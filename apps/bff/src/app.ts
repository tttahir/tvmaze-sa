import express from "express";
import { showsRouter } from "./routes/shows/shows.ts";
import { favoritesRouter } from "./routes/favorites/favorites.ts";
import { sessionsRouter } from "./routes/sessions/sessions.ts";
import { featureFlagsRouter } from "./routes/featureFlags/featureFlags.ts";
import { eventsRouter } from "./routes/events/events.ts";
import { analyticsRouter } from "./routes/analytics/analytics.ts";

export const app = express();

app.use("/api/shows", showsRouter);
app.use("/api/favorites", favoritesRouter);
app.use("/api/sessions", sessionsRouter);
app.use("/api/feature-flags", featureFlagsRouter);
app.use("/api/events", eventsRouter);
app.use("/api/analytics", analyticsRouter);

app.get("/api/health-checks", (_request, response) => {
  response.json({ isHealthy: true });
});
