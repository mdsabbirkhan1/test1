const themeBtn = document.getElementById('themeToggle');
const root = document.documentElement;
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') root.classList.add('light');
themeBtn?.addEventListener('click', () => {
  root.classList.toggle('light');
  localStorage.setItem('theme', root.classList.contains('light') ? 'light' : 'dark');
});

const searchInput = document.getElementById('searchInput');
const categoriesEl = document.getElementById('categories');
const grid = document.getElementById('gamesGrid');
const overlay = document.getElementById('playerOverlay');
const frame = document.getElementById('gameFrame');
const closeBtn = document.getElementById('closePlayer');

let allGames = []; let filtered = []; let activeCategory = 'all';

function uniqueCategories(games) {
  const set = new Set(games.map(g => g.category).filter(Boolean));
  return ['all', ...Array.from(set).sort((a,b)=>a.localeCompare(b))];
}
function renderCategories() {
  categoriesEl.innerHTML='';
  for (const c of uniqueCategories(allGames)) {
    const btn = document.createElement('button');
    btn.textContent = c[0].toUpperCase()+c.slice(1);
    if (c === activeCategory) btn.classList.add('active');
    btn.addEventListener('click', () => { activeCategory=c; applyFilters(); });
    categoriesEl.appendChild(btn);
  }
}
function applyFilters(){
  const q = (searchInput?.value||'').trim().toLowerCase();
  filtered = allGames.filter(g => (activeCategory==='all'||g.category===activeCategory) && (g.name.toLowerCase().includes(q) || g.description.toLowerCase().includes(q)));
  grid.innerHTML='';
  for (const g of filtered) grid.appendChild(createCard(g));
}
function createCard(game){
  const card = document.createElement('article'); card.className='card'; card.title=game.name;
  const img = document.createElement('img'); img.className='thumb'; img.loading='lazy'; img.decoding='async'; img.alt=game.name; img.src=game.icon;
  const content=document.createElement('div'); content.className='content';
  const title=document.createElement('div'); title.className='title'; title.textContent=game.name;
  const desc=document.createElement('div'); desc.className='desc'; desc.textContent=game.description;
  content.appendChild(title); content.appendChild(desc);
  card.appendChild(img); card.appendChild(content);
  card.addEventListener('click',()=>openGame(game));
  return card;
}
function openGame(game){ overlay.classList.remove('hidden'); frame.src = game.url; }
closeBtn?.addEventListener('click',()=>{ frame.src=''; overlay.classList.add('hidden'); });

async function fetchJson(url){ const res = await fetch(url); if(!res.ok) throw new Error('Failed '+url); return res.json(); }

async function bootstrap(){
  const games = await fetchJson('/offlinegameadd.json');
  allGames = Array.isArray(games) ? games : [games];
  renderCategories();
  applyFilters();
}

bootstrap().catch(console.error);

