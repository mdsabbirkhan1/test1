// Theme toggle
const themeBtn = document.getElementById('themeToggle');
const root = document.documentElement;
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') root.classList.add('light');
themeBtn?.addEventListener('click', () => {
  root.classList.toggle('light');
  localStorage.setItem('theme', root.classList.contains('light') ? 'light' : 'dark');
});

// Install prompt
let deferredPrompt;
const installBtn = document.getElementById('installBtn');
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault(); deferredPrompt = e; if (installBtn) installBtn.hidden = false;
});
installBtn?.addEventListener('click', async () => {
  if (!deferredPrompt) return; deferredPrompt.prompt();
  await deferredPrompt.userChoice; deferredPrompt = null; installBtn.hidden = true;
});

// Firebase v7.20.0 init (replace with real config)
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  databaseURL: "https://YOUR_PROJECT.firebaseio.com",
  projectId: "YOUR_PROJECT",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "000000000000",
  appId: "1:000000000000:web:0000000000000000"
};
let db = null;
try {
  if (firebase && !firebase.apps.length) firebase.initializeApp(firebaseConfig);
  db = firebase.database();
} catch(_) { /* Firebase optional at dev time */ }

const searchInput = document.getElementById('searchInput');
const categoriesEl = document.getElementById('categories');
const grid = document.getElementById('gamesGrid');
const recentGrid = document.getElementById('recentGrid');
const recentSection = document.getElementById('recentSection');
const overlay = document.getElementById('playerOverlay');
const frame = document.getElementById('gameFrame');
const closeBtn = document.getElementById('closePlayer');

const PAGE_SIZE = 20;
let allGames = [];
let filtered = [];
let page = 0;
let activeCategory = 'all';

function getRecent() {
  const raw = localStorage.getItem('recentGames');
  if (!raw) return [];
  try { return JSON.parse(raw).filter(x => Date.now() - x.ts < 10*24*60*60*1000); } catch { return []; }
}
function setRecent(recents) {
  localStorage.setItem('recentGames', JSON.stringify(recents));
}
function addRecent(game) {
  const recents = getRecent().filter(g => g.id !== game.id);
  recents.unshift({ id: game.id, name: game.name, icon: game.icon, url: game.url, ts: Date.now() });
  setRecent(recents.slice(0, 30));
}

function renderRecent() {
  const recents = getRecent();
  if (recents.length === 0) { recentSection.classList.add('hidden'); return; }
  recentSection.classList.remove('hidden');
  recentGrid.innerHTML = '';
  for (const g of recents.slice(0, 12)) {
    recentGrid.appendChild(createCard(g));
  }
}

function uniqueCategories(games) {
  const set = new Set(games.map(g => g.category).filter(Boolean));
  return ['all', ...Array.from(set).sort((a,b)=>a.localeCompare(b))];
}

function renderCategories() {
  categoriesEl.innerHTML = '';
  for (const c of uniqueCategories(allGames)) {
    const btn = document.createElement('button');
    btn.textContent = c[0].toUpperCase() + c.slice(1);
    if (c === activeCategory) btn.classList.add('active');
    btn.addEventListener('click', () => { activeCategory = c; applyFilters(); });
    categoriesEl.appendChild(btn);
  }
}

function applyFilters() {
  const q = (searchInput?.value || '').trim().toLowerCase();
  filtered = allGames.filter(g => (activeCategory === 'all' || g.category === activeCategory) && (g.name.toLowerCase().includes(q) || g.description.toLowerCase().includes(q)));
  page = 0; grid.innerHTML = ''; loadMore();
  renderCategories();
}

function createCard(game) {
  const card = document.createElement('article'); card.className = 'card'; card.title = game.name;
  const img = document.createElement('img'); img.className='thumb'; img.loading='lazy'; img.decoding='async'; img.alt=game.name; img.src=game.icon;
  const content = document.createElement('div'); content.className='content';
  const title = document.createElement('div'); title.className='title'; title.textContent = game.name;
  const desc = document.createElement('div'); desc.className='desc'; desc.textContent = game.description;
  content.appendChild(title); content.appendChild(desc);
  card.appendChild(img); card.appendChild(content);
  card.addEventListener('click', () => openGame(game));
  return card;
}

function openGame(game) {
  overlay.classList.remove('hidden');
  frame.src = game.url;
  addRecent(game);
  if (db) {
    try {
      const ref = db.ref('clicks/' + game.id);
      ref.transaction(current => (current||0)+1);
      // also store last clicked metadata
      db.ref('games/' + game.id).update({ name: game.name, icon: game.icon, category: game.category });
    } catch(_){}
  }
}
closeBtn?.addEventListener('click', () => { frame.src=''; overlay.classList.add('hidden'); });

function loadMore() {
  const start = page * PAGE_SIZE; const slice = filtered.slice(start, start + PAGE_SIZE);
  for (const g of slice) grid.appendChild(createCard(g));
  page += 1;
}

// Infinite scroll
const sentinel = document.getElementById('sentinel');
new IntersectionObserver((entries) => {
  if (entries.some(e => e.isIntersecting)) loadMore();
}).observe(sentinel);

// Search
searchInput?.addEventListener('input', () => applyFilters());

async function fetchJson(url) {
  const res = await fetch(url, { cache:'no-store' }); if (!res.ok) throw new Error('Failed '+url); return res.json();
}

async function getClickMap() {
  if (!db) return {};
  try {
    const snap = await db.ref('clicks').once('value');
    return snap.val() || {};
  } catch { return {}; }
}

async function bootstrap() {
  renderRecent();
  const [games, clickMap] = await Promise.all([
    fetchJson('/onlinegameadd.json'),
    getClickMap()
  ]);
  // Expect array of games; ensure shape
  allGames = Array.isArray(games) ? games : [games];
  // rank by clicks desc
  allGames.sort((a,b) => (clickMap[b.id]||0) - (clickMap[a.id]||0));
  renderCategories();
  applyFilters();
}

// SW registration
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/service-worker.js');
  });
}

bootstrap().catch(console.error);

