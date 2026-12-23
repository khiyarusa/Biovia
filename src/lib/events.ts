export type AppEvent =
  | { type: 'select-part'; target: string }
  | { type: 'run-sim'; target: string }
  | { type: 'answer'; target: string; correct: boolean };

type Listener = (event: AppEvent) => void;
const listeners = new Set<Listener>();

export function emitAppEvent(event: AppEvent): void {
  listeners.forEach((listener) => listener(event));
}

export function subscribeAppEvents(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
