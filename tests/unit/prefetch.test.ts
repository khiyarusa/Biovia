import { describe, expect, it, vi } from 'vitest';
import { prefetchOnIdle, prefetchOnIntent } from '@/lib/prefetch';

describe('idle and intent prefetch', () => {
  it('waits for idle callback and cancels cleanly', () => {
    let queued: (() => void) | null = null;
    const cancel = vi.fn();
    const scheduler = {
      requestIdleCallback: (cb: () => void) => {
        queued = cb;
        return 7;
      },
      cancelIdleCallback: cancel,
      setTimeout: (cb: () => void) => {
        cb();
        return 1;
      },
      clearTimeout: vi.fn(),
    };
    const loader = vi.fn().mockResolvedValue({});
    const stop = prefetchOnIdle([loader], 1200, scheduler);
    expect(loader).not.toHaveBeenCalled();
    queued!();
    expect(loader).toHaveBeenCalledTimes(1);
    stop();
    expect(cancel).toHaveBeenCalledWith(7);
  });

  it('falls back to a short timeout when requestIdleCallback is missing', () => {
    const callbacks: Array<() => void> = [];
    const scheduler = {
      setTimeout: (cb: () => void) => {
        callbacks.push(cb);
        return 3;
      },
      clearTimeout: vi.fn(),
    };
    const loader = vi.fn().mockResolvedValue({});
    const stop = prefetchOnIdle([loader], 1200, scheduler);
    expect(loader).not.toHaveBeenCalled();
    callbacks.forEach((cb) => cb());
    expect(loader).toHaveBeenCalledTimes(1);
    stop();
  });

  it('loads immediately on intent and swallows load errors', async () => {
    const loader = vi.fn().mockRejectedValue(new Error('offline'));
    prefetchOnIntent(loader);
    expect(loader).toHaveBeenCalledTimes(1);
    await Promise.resolve();
  });
});
