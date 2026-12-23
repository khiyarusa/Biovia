export interface SafeStorage {
  get(key: string): string | null;
  set(key: string, value: string): boolean;
  remove(key: string): void;
}

export function createSafeStorage(backing?: Storage): SafeStorage {
  const memory = new Map<string, string>();
  let store: Storage | null = null;
  try {
    store = backing ?? (typeof window !== 'undefined' ? window.localStorage : null);
    if (store) store.getItem('biovia:probe');
  } catch {
    store = null;
  }
  return {
    get(key) {
      try {
        return store ? store.getItem(key) : (memory.get(key) ?? null);
      } catch {
        return memory.get(key) ?? null;
      }
    },
    set(key, value) {
      memory.set(key, value);
      try {
        if (store) {
          store.setItem(key, value);
          return true;
        }
      } catch {
        // quota or blocked storage: fall back to memory
      }
      return false;
    },
    remove(key) {
      memory.delete(key);
      try {
        store?.removeItem(key);
      } catch {
        // ignore
      }
    },
  };
}
