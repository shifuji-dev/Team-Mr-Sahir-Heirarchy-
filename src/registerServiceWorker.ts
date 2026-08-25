// Register Service Worker for CacheStorage & Offline Speed
export function registerServiceWorker(): void {
  if (typeof window !== 'undefined' && 'serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('/sw.js')
        .then((registration) => {
          console.log('SW registered: ', registration.scope);
        })
        .catch((registrationError) => {
          console.warn('SW registration failed: ', registrationError);
        });
    });
  } else if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
    // Register service worker in dev / preview mode as well for asset caching
    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('/sw.js')
        .then((reg) => {
          console.log('Cache Service Worker active:', reg.scope);
        })
        .catch((err) => {
          console.warn('SW register note:', err);
        });
    });
  }
}
