import express from "express";
import { allowFrontendOrigin } from "./middleware/allowFrontendOrigin.ts";
import { showsRouter } from "./routes/shows/shows.ts";
import { favoritesRouter } from "./routes/favorites/favorites.ts";
import { cookieChecksRouter } from "./routes/cookieChecks/cookieChecks.ts";

export const app = express();

app.use("/api", allowFrontendOrigin);
app.use("/api/shows", showsRouter);
app.use("/api/favorites", favoritesRouter);
app.use("/api/cookie-checks", cookieChecksRouter);

app.get("/api/health-checks", (_request, response) => {
  response.json({ isHealthy: true });
});
