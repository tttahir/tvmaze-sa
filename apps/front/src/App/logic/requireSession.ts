import { replace } from "react-router";
import type { MiddlewareFunction } from "react-router";
import { getSessionStatus } from "store/session/sessionStore";
import { restoreSession } from "./tasks/restoreSession";

export const requireSession: MiddlewareFunction = async ({ url }) => {
  if (getSessionStatus() === "INITIALIZING") {
    await restoreSession();
  }

  if (getSessionStatus() !== "AUTHENTICATED") {
    throw replace("/login" + url.search);
  }
};
