import { setGuestSession } from "store/sessionStore";
import { resetClientFavorites } from "./resetClientFavorites";

export function expireSession(): void {
  setGuestSession();
  resetClientFavorites();
}
