import express from "express";
import { showsRouter } from "./routes/shows/shows.ts";
import { favoritesRouter } from "./routes/favorites/favorites.ts";
import { sessionsRouter } from "./routes/sessions/sessions.ts";

export const app = express();

app.use("/api/shows", showsRouter);
app.use("/api/favorites", favoritesRouter);
app.use("/api/sessions", sessionsRouter);

app.get("/api/health-checks", (_request, response) => {
  response.json({ isHealthy: true });
});
