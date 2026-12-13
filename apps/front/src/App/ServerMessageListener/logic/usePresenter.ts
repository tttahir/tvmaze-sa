import { useEffect } from "react";
import { serverMessagesApi } from "lib/api";
import { handleServerMessage } from "./tasks/handleServerMessage";

export function usePresenter() {
  useEffect(() => serverMessagesApi.subscribe(handleServerMessage), []);
}
