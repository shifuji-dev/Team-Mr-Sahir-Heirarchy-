// TEAM MR SAHIR — Intelligent High-Speed Cache & Asset Preloading System

import { ALL_VERIFIED_MEMBERS, heroBgImage, logoEmblemImage } from '../data/teamData';

const CACHE_KEY_PREFIX = 'mrsahir_cache_v1_';
const MEMORY_IMAGE_MAP = new Map<string, HTMLImageElement>();

/**
 * Preloads all critical website assets into browser memory & CacheStorage
 */
export async function initializeAppCache(): Promise<void> {
  // Extract all image URLs requiring instant memory availability
  const imageUrls: string[] = [
    heroBgImage,
    logoEmblemImage,
    ...ALL_VERIFIED_MEMBERS.map(m => m.profileImage).filter((img): img is string => Boolean(img)),
  ];

  // 1. In-Memory JS Image Object Preloader
  const imagePreloadPromises = imageUrls.map(url => {
    return new Promise<void>((resolve) => {
      if (MEMORY_IMAGE_MAP.has(url)) {
        resolve();
        return;
      }
      const img = new Image();
      img.src = url;
      img.onload = () => {
        MEMORY_IMAGE_MAP.set(url, img);
        resolve();
      };
      img.onerror = () => {
        // Resolve gracefully on error
        resolve();
      };
    });
  });

  // 2. CacheStorage API Warmup (if supported)
  const cacheStoragePromise = (async () => {
    if ('caches' in window) {
      try {
        const cache = await caches.open('mr-sahir-images-v1');
        await Promise.all(
          imageUrls.map(async (url) => {
            const match = await cache.match(url);
            if (!match) {
              fetch(url).then(response => {
                if (response.ok) cache.put(url, response);
              }).catch(() => {});
            }
          })
        );
      } catch (err) {
        console.warn('CacheStorage pre-warm error', err);
      }
    }
  })();

  await Promise.allSettled([...imagePreloadPromises, cacheStoragePromise]);
}

/**
 * LocalStorage caching wrapper with TTL expiration support
 */
export const LocalCache = {
  set<T>(key: string, data: T, ttlMs: number = 86400000): void {
    try {
      const payload = {
        value: data,
        expiry: Date.now() + ttlMs,
      };
      localStorage.setItem(`${CACHE_KEY_PREFIX}${key}`, JSON.stringify(payload));
    } catch (e) {
      console.warn('LocalStorage write error', e);
    }
  },

  get<T>(key: string): T | null {
    try {
      const itemStr = localStorage.getItem(`${CACHE_KEY_PREFIX}${key}`);
      if (!itemStr) return null;

      const item = JSON.parse(itemStr);
      if (Date.now() > item.expiry) {
        localStorage.removeItem(`${CACHE_KEY_PREFIX}${key}`);
        return null;
      }
      return item.value as T;
    } catch (e) {
      return null;
    }
  },

  clear(): void {
    try {
      Object.keys(localStorage).forEach(key => {
        if (key.startsWith(CACHE_KEY_PREFIX)) {
          localStorage.removeItem(key);
        }
      });
    } catch (e) {
      console.warn('LocalStorage clear error', e);
    }
  }
};
