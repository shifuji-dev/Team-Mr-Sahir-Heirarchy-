import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { registerServiceWorker } from './registerServiceWorker';
import { initializeAppCache } from './utils/cacheManager';

// Register Cache Storage Service Worker
registerServiceWorker();

// Warm up in-memory image preloader & CacheStorage
initializeAppCache().catch(err => console.warn('Cache engine boot note:', err));

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
