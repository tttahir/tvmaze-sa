import type { ServerMessage } from "@tvmaze-sa/types/serverMessages";

type Listener = (message: ServerMessage) => void;
const listeners = new Set<Listener>();

export function publishServerMessage(message: ServerMessage): void {
  for (const listener of listeners) listener(message);
}

export function subscribeToServerMessages(listener: Listener): () => void {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}
