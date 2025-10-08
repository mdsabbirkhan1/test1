// Theme bootstrap from localStorage
const theme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
if (theme === 'light') document.documentElement.classList.add('light');

// Register service worker ASAP
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/service-worker.js');
  });
}

// Smart network detection and seamless routing
const goOnline = () => { window.location.replace('/online.html'); };
const goOffline = () => { window.location.replace('/offline.html'); };

// First decide based on navigator.onLine
if (navigator.onLine) {
  goOnline();
} else {
  goOffline();
}

// In case the state changes very quickly after boot
window.addEventListener('online', goOnline, { once:true });
window.addEventListener('offline', goOffline, { once:true });

