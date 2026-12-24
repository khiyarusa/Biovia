/**
 * Idle + intent prefetch helpers (Stage 62). Heavy chunks are only fetched
 * when the browser is idle or the user shows intent (hover/focus), never on
 * the home screen, keeping startup light on weak devices.
 */
export type ModuleLoader = () => Promise<unknown>;

export interface IdleScheduler {
  requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  cancelIdleCallback?: (id: number) => void;
  setTimeout: (cb: () => void, ms: number) => number;
  clearTimeout: (id: number) => void;
}

const defaultScheduler: IdleScheduler = {
  requestIdleCallback:
    typeof window !== 'undefined' && 'requestIdleCallback' in window
      ? (window.requestIdleCallback as IdleScheduler['requestIdleCallback'])!.bind(window)
      : undefined,
  cancelIdleCallback:
    typeof window !== 'undefined' && 'cancelIdleCallback' in window
      ? (window.cancelIdleCallback as IdleScheduler['cancelIdleCallback'])!.bind(window)
      : undefined,
  setTimeout: (cb, ms) => setTimeout(cb, ms) as unknown as number,
  clearTimeout: (id) => clearTimeout(id),
};

/** Run a prefetch when idle (or after timeout fallback). Returns a cancel fn. */
export function prefetchOnIdle(
  loaders: ModuleLoader[],
  timeout = 1200,
  scheduler: IdleScheduler = defaultScheduler,
): () => void {
  let cancelled = false;
  const run = () => {
    if (cancelled) return;
    for (const load of loaders) void load().catch(() => {});
  };
  if (scheduler.requestIdleCallback) {
    const id = scheduler.requestIdleCallback(() => run(), { timeout });
    return () => {
      cancelled = true;
      scheduler.cancelIdleCallback?.(id);
    };
  }
  const id = scheduler.setTimeout(run, Math.min(timeout, 150));
  return () => {
    cancelled = true;
    scheduler.clearTimeout(id);
  };
}

/** Prefetch a chunk on user intent (pointer enter / keyboard focus). */
export function prefetchOnIntent(load: ModuleLoader): void {
  void load().catch(() => {});
}
