import express from "express";
import { allowFrontendOrigin } from "./middleware/allowFrontendOrigin.ts";
import { showsRouter } from "./routes/shows/shows.ts";
import { favoritesRouter } from "./routes/favorites/favorites.ts";

export const app = express();

app.use("/api", allowFrontendOrigin);
app.use("/api/shows", showsRouter);
app.use("/api/favorites", favoritesRouter);

app.get("/api/health-checks", (_request, response) => {
  response.json({ isHealthy: true });
});
