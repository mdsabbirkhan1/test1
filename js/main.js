/* ToolsHub Main JS */

// Categories list & respective modules path
const categories = [
  { key: 'html', title: 'HTML' },
  { key: 'css', title: 'CSS' },
  { key: 'javascript', title: 'JavaScript' },
  { key: 'json', title: 'JSON' }
];

// DOM Ready
window.addEventListener('DOMContentLoaded', async () => {
  // Year in footer
  const yearSpan = document.getElementById('year');
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  initTheme();
  initCookieBanner();
  initSearch();
  initPWA();

  // Load tools only on tools page
  if (document.getElementById('tools-grid')) {
    await loadAndRenderTools();
    setupFilters();
  }
});

/*****************************/
/*      THEME TOGGLE         */
/*****************************/
function initTheme() {
  const toggleBtn = document.getElementById('theme-toggle');
  const saved = localStorage.getItem('theme') || 'light';
  setTheme(saved);
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      setTheme(next);
    });
  }
}

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  const icon = document.querySelector('#theme-toggle i');
  if (icon) {
    icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  }
}

/*****************************/
/*     COOKIE BANNER         */
/*****************************/
function initCookieBanner() {
  const banner = document.getElementById('cookie-banner');
  if (!banner) return;
  if (localStorage.getItem('cookiesAccepted')) return;
  banner.classList.remove('hidden');
  document.getElementById('cookie-accept').addEventListener('click', () => {
    localStorage.setItem('cookiesAccepted', 'true');
    banner.classList.add('hidden');
  });
}

/*****************************/
/*     SEARCH MODAL          */
/*****************************/
function initSearch() {
  const openBtn = document.getElementById('search-open');
  const closeBtn = document.getElementById('search-close');
  const modal = document.getElementById('search-modal');
  const input = document.getElementById('search-input');
  const resultsList = document.getElementById('search-results');
  let cachedTools = [];

  if (!modal) return;

  openBtn?.addEventListener('click', () => {
    modal.classList.remove('hidden');
    input.focus();
  });
  closeBtn?.addEventListener('click', () => {
    modal.classList.add('hidden');
    input.value = '';
    resultsList.innerHTML = '';
  });

  // Fetch tools data once for search
  loadAllTools().then(tools => (cachedTools = tools));

  input?.addEventListener('input', () => {
    const query = input.value.toLowerCase();
    resultsList.innerHTML = '';
    if (!query) return;
    const matches = cachedTools.filter(t => t.name.toLowerCase().includes(query));
    matches.slice(0, 10).forEach(tool => {
      const li = document.createElement('li');
      li.textContent = `${tool.name} (${tool.category})`;
      li.addEventListener('click', () => {
        // Navigate to tools page anchor
        window.location.href = `tools.html#${tool.id}`;
        modal.classList.add('hidden');
      });
      resultsList.appendChild(li);
    });
  });
}

/*****************************/
/*     PWA INSTALL POPUP     */
/*****************************/
function initPWA() {
  let deferredPrompt;
  const installBanner = document.createElement('div');
  installBanner.className = 'banner hidden';
  installBanner.innerHTML = '<span>Add ToolsHub to your home screen for quick access.</span><button id="pwa-install-btn">Install</button>';
  document.body.appendChild(installBanner);

  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    deferredPrompt = e;
    installBanner.classList.remove('hidden');
  });

  document.body.addEventListener('click', e => {
    if (e.target.id === 'pwa-install-btn' && deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.finally(() => installBanner.classList.add('hidden'));
    }
  });

  // Register service worker
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js');
  }
}

/*****************************/
/*      TOOLS HANDLING       */
/*****************************/
async function loadAllTools() {
  const allTools = [];
  for (const cat of categories) {
    try {
      const module = await import(`./categories/${cat.key}.js`);
      const tools = module.default || [];
      allTools.push(...tools);
    } catch (err) {
      console.warn(`No tools for ${cat.key}`);
    }
  }
  return allTools;
}

async function loadAndRenderTools() {
  const grid = document.getElementById('tools-grid');
  if (!grid) return;

  const tools = await loadAllTools();
  // Sort by usage count
  tools.sort((a, b) => (getUsage(b.id) - getUsage(a.id)) || a.name.localeCompare(b.name));

  grid.innerHTML = '';
  tools.forEach(tool => {
    const card = createToolCard(tool);
    grid.appendChild(card);
  });
}

function createToolCard(tool) {
  const card = document.createElement('div');
  card.className = 'tool-card';
  card.id = tool.id;

  const header = document.createElement('div');
  header.className = 'tool-card-header';
  header.innerHTML = `<i class="${tool.icon || 'fas fa-toolbox'}"></i><h3>${tool.name}</h3>`;

  const body = document.createElement('div');
  body.className = 'tool-card-body';
  body.innerHTML = `<p>${tool.description || ''}</p>`;

  const footer = document.createElement('div');
  footer.className = 'tool-card-footer';
  footer.innerHTML = `<a href="${tool.link}" target="_blank" rel="noopener">Open Tool</a>`;

  // Track clicks / usage
  footer.querySelector('a').addEventListener('click', () => {
    incrementUsage(tool.id);
  });

  card.append(header, body, footer);
  return card;
}

/*****************************/
/*     USAGE TRACKING        */
/*****************************/
function getUsage(id) {
  return parseInt(localStorage.getItem(`usage_${id}`) || '0', 10);
}
function incrementUsage(id) {
  const count = getUsage(id) + 1;
  localStorage.setItem(`usage_${id}`, count);
}

/*****************************/
/*    CATEGORY & FILTER      */
/*****************************/
function setupFilters() {
  const filter = document.getElementById('category-filter');
  if (!filter) return;
  filter.addEventListener('change', () => {
    applyFilter(filter.value);
  });
}

async function applyFilter(categoryKey) {
  const grid = document.getElementById('tools-grid');
  if (!grid) return;
  const tools = await loadAllTools();
  const filtered = categoryKey === 'all' ? tools : tools.filter(t => t.category.toLowerCase() === categoryKey);
  filtered.sort((a, b) => (getUsage(b.id) - getUsage(a.id)) || a.name.localeCompare(b.name));
  grid.innerHTML = '';
  filtered.forEach(tool => grid.appendChild(createToolCard(tool)));
}