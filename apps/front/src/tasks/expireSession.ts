import { setGuestSession } from "store/session/sessionStore";
import { resetClientFavorites } from "./resetClientFavorites";

export function expireSession(): void {
  setGuestSession();
  resetClientFavorites();
}
