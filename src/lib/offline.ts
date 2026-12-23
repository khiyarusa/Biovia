export const SW_CACHE_VERSION = 'biovia-shell-v1';
export const SW_URL = '/sw.js';

/** Register the offline service worker in production web builds only. */
export async function registerServiceWorker(): Promise<ServiceWorkerRegistration | null> {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return null;
  if (typeof window !== 'undefined' && !import.meta.env.PROD) return null;
  try {
    const reg = await navigator.serviceWorker.register(SW_URL);
    return reg;
  } catch {
    return null;
  }
}
