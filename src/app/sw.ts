// This is a placeholder service worker file.
// You can customize it to implement caching strategies,
// background sync, and other PWA features.

// For example, to precache all assets:
// import { defaultCache } from "@serwist/next/worker";

// defaultCache();

// A simple service worker that does nothing but can be registered.
self.addEventListener('install', (event) => {
  console.log('Service Worker installing.');
});

self.addEventListener('activate', (event) => {
  console.log('Service Worker activating.');
});

self.addEventListener('fetch', (event) => {
  // console.log('Fetching:', event.request.url);
  // This is a pass-through fetch event listener.
  // It's required for the PWA to be installable.
  event.respondWith(fetch(event.request));
});
