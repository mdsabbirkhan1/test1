// App State
let currentTheme = 'light';
let currentPage = 'home';
let deferredPrompt;
let allTools = [];
let filteredTools = [];
let categories = [];

// DOM Elements
const elements = {
    body: document.body,
    themeToggle: document.getElementById('theme-toggle'),
    searchBtn: document.getElementById('search-btn'),
    heroSearch: document.getElementById('hero-search'),
    searchPopup: document.getElementById('search-popup'),
    searchClose: document.getElementById('search-close'),
    searchInput: document.getElementById('search-input'),
    searchResults: document.getElementById('search-results'),
    pwaInstallPopup: document.getElementById('pwa-install-popup'),
    pwaInstallBtn: document.getElementById('pwa-install'),
    pwaLaterBtn: document.getElementById('pwa-later'),
    pwaCloseBtn: document.getElementById('pwa-close'),
    cookiesPopup: document.getElementById('cookies-popup'),
    acceptCookies: document.getElementById('accept-cookies'),
    declineCookies: document.getElementById('decline-cookies'),
    loadingSpinner: document.getElementById('loading-spinner'),
    navLinks: document.querySelectorAll('.nav-link[data-page]'),
    pages: document.querySelectorAll('.page'),
    filterTabs: document.getElementById('filter-tabs'),
    sortSelect: document.getElementById('sort-select'),
    toolsGrid: document.getElementById('tools-grid'),
    mostUsedTools: document.getElementById('most-used-tools'),
    categoriesGrid: document.getElementById('categories-grid'),
    footerCategories: document.getElementById('footer-categories')
};

// Local Storage Keys
const STORAGE_KEYS = {
    THEME: 'toolshub_theme',
    TOOL_USAGE: 'toolshub_usage',
    COOKIES_ACCEPTED: 'toolshub_cookies',
    PWA_DISMISSED: 'toolshub_pwa_dismissed',
    CACHED_TOOLS: 'toolshub_cached_tools',
    LAST_CACHE_TIME: 'toolshub_last_cache'
};

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    loadTheme();
    setupEventListeners();
    loadTools();
    loadCategories();
    setupPWA();
    showCookiesPopup();
    setupLazyLoading();
    updateMostUsedTools();
    
    // Show home page by default
    showPage('home');
}

// Theme Management
function loadTheme() {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || 'light';
    setTheme(savedTheme);
}

function setTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
    
    const themeIcon = elements.themeToggle.querySelector('i');
    if (theme === 'dark') {
        themeIcon.className = 'fas fa-sun';
    } else {
        themeIcon.className = 'fas fa-moon';
    }
}

function toggleTheme() {
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
}

// Event Listeners
function setupEventListeners() {
    // Theme toggle
    elements.themeToggle?.addEventListener('click', toggleTheme);
    
    // Search
    elements.searchBtn?.addEventListener('click', showSearch);
    elements.heroSearch?.addEventListener('click', showSearch);
    elements.searchClose?.addEventListener('click', hideSearch);
    elements.searchInput?.addEventListener('input', handleSearch);
    
    // Navigation
    elements.navLinks?.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.getAttribute('data-page');
            showPage(page);
        });
    });
    
    // PWA Install
    elements.pwaInstallBtn?.addEventListener('click', installPWA);
    elements.pwaLaterBtn?.addEventListener('click', dismissPWAPopup);
    elements.pwaCloseBtn?.addEventListener('click', dismissPWAPopup);
    
    // Cookies
    elements.acceptCookies?.addEventListener('click', acceptCookies);
    elements.declineCookies?.addEventListener('click', declineCookies);
    
    // Tools filtering and sorting
    elements.sortSelect?.addEventListener('change', handleSortChange);
    
    // Mobile menu toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    mobileMenuToggle?.addEventListener('click', () => {
        navMenu?.classList.toggle('active');
        mobileMenuToggle?.classList.toggle('active');
    });
    
    // Close popups on outside click
    elements.searchPopup?.addEventListener('click', (e) => {
        if (e.target === elements.searchPopup) hideSearch();
    });
    
    elements.pwaInstallPopup?.addEventListener('click', (e) => {
        if (e.target === elements.pwaInstallPopup) dismissPWAPopup();
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            hideSearch();
            dismissPWAPopup();
        }
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            showSearch();
        }
    });
}

// Navigation
function showPage(pageName) {
    // Update active nav link
    elements.navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === pageName) {
            link.classList.add('active');
        }
    });
    
    // Update active page
    elements.pages.forEach(page => {
        page.classList.remove('active');
        if (page.id === `${pageName}-page`) {
            page.classList.add('active');
        }
    });
    
    currentPage = pageName;
    
    // Update URL without page reload
    history.pushState({page: pageName}, '', pageName === 'home' ? '/' : `/${pageName}`);
    
    // Load page-specific content
    if (pageName === 'tools') {
        renderTools();
        renderFilterTabs();
    }
}

// Search Functionality
function showSearch() {
    elements.searchPopup?.classList.remove('hidden');
    elements.searchInput?.focus();
}

function hideSearch() {
    elements.searchPopup?.classList.add('hidden');
    elements.searchInput.value = '';
    elements.searchResults.innerHTML = `
        <div class="search-suggestions">
            <h4>Popular searches</h4>
            <div class="suggestion-tags">
                <span class="tag">Design</span>
                <span class="tag">Development</span>
                <span class="tag">Productivity</span>
                <span class="tag">AI</span>
                <span class="tag">Analytics</span>
            </div>
        </div>
    `;
}

function handleSearch(e) {
    const query = e.target.value.toLowerCase().trim();
    
    if (query.length === 0) {
        elements.searchResults.innerHTML = `
            <div class="search-suggestions">
                <h4>Popular searches</h4>
                <div class="suggestion-tags">
                    <span class="tag">Design</span>
                    <span class="tag">Development</span>
                    <span class="tag">Productivity</span>
                    <span class="tag">AI</span>
                    <span class="tag">Analytics</span>
                </div>
            </div>
        `;
        return;
    }
    
    const results = allTools.filter(tool => 
        tool.name.toLowerCase().includes(query) ||
        tool.description.toLowerCase().includes(query) ||
        tool.category.toLowerCase().includes(query) ||
        tool.features.some(feature => feature.toLowerCase().includes(query))
    );
    
    renderSearchResults(results);
}

function renderSearchResults(results) {
    if (results.length === 0) {
        elements.searchResults.innerHTML = `
            <div class="search-no-results">
                <p>No tools found. Try a different search term.</p>
            </div>
        `;
        return;
    }
    
    const resultsHTML = results.map(tool => `
        <div class="search-result-item" onclick="openTool('${tool.id}')">
            <div class="search-result-icon">
                <i class="${tool.icon}"></i>
            </div>
            <div class="search-result-content">
                <h4>${tool.name}</h4>
                <p>${tool.description}</p>
                <span class="search-result-category">${tool.category}</span>
            </div>
        </div>
    `).join('');
    
    elements.searchResults.innerHTML = `
        <div class="search-results-list">
            <h4>Search Results (${results.length})</h4>
            ${resultsHTML}
        </div>
    `;
}

// PWA Functionality
function setupPWA() {
    // Listen for beforeinstallprompt event
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;
        
        // Show install popup if not dismissed
        const dismissed = localStorage.getItem(STORAGE_KEYS.PWA_DISMISSED);
        if (!dismissed) {
            setTimeout(() => {
                showPWAInstallPopup();
            }, 5000); // Show after 5 seconds
        }
    });
    
    // Listen for app installed event
    window.addEventListener('appinstalled', () => {
        console.log('PWA was installed');
        dismissPWAPopup();
    });
}

function showPWAInstallPopup() {
    elements.pwaInstallPopup?.classList.remove('hidden');
}

function dismissPWAPopup() {
    elements.pwaInstallPopup?.classList.add('hidden');
    localStorage.setItem(STORAGE_KEYS.PWA_DISMISSED, 'true');
}

async function installPWA() {
    if (!deferredPrompt) return;
    
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
        console.log('User accepted PWA install');
    } else {
        console.log('User dismissed PWA install');
    }
    
    deferredPrompt = null;
    dismissPWAPopup();
}

// Cookies Management
function showCookiesPopup() {
    const cookiesAccepted = localStorage.getItem(STORAGE_KEYS.COOKIES_ACCEPTED);
    if (!cookiesAccepted) {
        setTimeout(() => {
            elements.cookiesPopup?.classList.remove('hidden');
        }, 2000);
    }
}

function acceptCookies() {
    localStorage.setItem(STORAGE_KEYS.COOKIES_ACCEPTED, 'true');
    elements.cookiesPopup?.classList.add('hidden');
    
    // Initialize analytics or other tracking here
    console.log('Cookies accepted');
}

function declineCookies() {
    localStorage.setItem(STORAGE_KEYS.COOKIES_ACCEPTED, 'false');
    elements.cookiesPopup?.classList.add('hidden');
    console.log('Cookies declined');
}

// Tools Management
function loadTools() {
    // Try to load from cache first
    const cachedTools = localStorage.getItem(STORAGE_KEYS.CACHED_TOOLS);
    const lastCacheTime = localStorage.getItem(STORAGE_KEYS.LAST_CACHE_TIME);
    
    if (cachedTools && lastCacheTime) {
        const cacheAge = Date.now() - parseInt(lastCacheTime);
        const maxCacheAge = 24 * 60 * 60 * 1000; // 24 hours
        
        if (cacheAge < maxCacheAge) {
            allTools = JSON.parse(cachedTools);
            filteredTools = [...allTools];
            return;
        }
    }
    
    // Load from external sources (you'll add tools here)
    allTools = getDefaultTools();
    filteredTools = [...allTools];
    
    // Cache the tools
    localStorage.setItem(STORAGE_KEYS.CACHED_TOOLS, JSON.stringify(allTools));
    localStorage.setItem(STORAGE_KEYS.LAST_CACHE_TIME, Date.now().toString());
}

function getDefaultTools() {
    // Get tools from tools.js if available, otherwise use sample tools
    if (typeof getAllTools === 'function') {
        return getAllTools();
    }
    
    // Fallback sample tools
    return [
        {
            id: 'sample-tool-1',
            name: 'Sample Design Tool',
            category: 'Design',
            icon: 'fas fa-palette',
            description: 'A powerful design tool for creating beautiful interfaces.',
            link: 'https://example.com',
            rating: 4.5,
            badge: 'Free',
            features: ['UI Design', 'Prototyping', 'Collaboration'],
            pricing: 'Free',
            dateAdded: '2024-01-01'
        },
        {
            id: 'sample-tool-2',
            name: 'Sample Dev Tool',
            category: 'Development',
            icon: 'fas fa-code',
            description: 'Essential development tool for modern web applications.',
            link: 'https://example.com',
            rating: 4.8,
            badge: 'Premium',
            features: ['Code Editor', 'Debugging', 'Version Control'],
            pricing: '$9.99/month',
            dateAdded: '2024-01-02'
        }
    ];
}

function loadCategories() {
    categories = [...new Set(allTools.map(tool => tool.category))];
    renderCategories();
    renderFooterCategories();
}

// Rendering Functions
function renderTools() {
    if (!elements.toolsGrid) return;
    
    const toolsHTML = filteredTools.map(tool => createToolCard(tool)).join('');
    elements.toolsGrid.innerHTML = toolsHTML;
    
    // Apply lazy loading
    setupLazyLoading();
}

function renderFilterTabs() {
    if (!elements.filterTabs) return;
    
    const tabsHTML = categories.map(category => 
        `<button class="filter-tab" data-category="${category}">${category}</button>`
    ).join('');
    
    elements.filterTabs.innerHTML = `
        <button class="filter-tab active" data-category="all">All</button>
        ${tabsHTML}
    `;
    
    // Add event listeners to filter tabs
    elements.filterTabs.querySelectorAll('.filter-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            const category = tab.getAttribute('data-category');
            filterToolsByCategory(category);
            
            // Update active tab
            elements.filterTabs.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
        });
    });
}

function renderCategories() {
    if (!elements.categoriesGrid) return;
    
    const categoriesHTML = categories.map(category => {
        const toolCount = allTools.filter(tool => tool.category === category).length;
        const icon = getCategoryIcon(category);
        
        return `
            <div class="category-card" onclick="filterAndShowTools('${category}')">
                <div class="category-icon">
                    <i class="${icon}"></i>
                </div>
                <h3>${category}</h3>
                <p class="category-count">${toolCount} tools</p>
            </div>
        `;
    }).join('');
    
    elements.categoriesGrid.innerHTML = categoriesHTML;
}

function renderFooterCategories() {
    if (!elements.footerCategories) return;
    
    const categoriesHTML = categories.map(category => 
        `<li><a href="#" onclick="filterAndShowTools('${category}')">${category}</a></li>`
    ).join('');
    
    elements.footerCategories.innerHTML = categoriesHTML;
}

function renderMostUsedTools() {
    if (!elements.mostUsedTools) return;
    
    const usage = JSON.parse(localStorage.getItem(STORAGE_KEYS.TOOL_USAGE) || '{}');
    const mostUsed = allTools
        .map(tool => ({...tool, usage: usage[tool.id] || 0}))
        .sort((a, b) => b.usage - a.usage)
        .slice(0, 6);
    
    if (mostUsed.length === 0 || mostUsed[0].usage === 0) {
        elements.mostUsedTools.innerHTML = `
            <div class="no-tools-message">
                <p>Start using tools to see your most used ones here!</p>
            </div>
        `;
        return;
    }
    
    const toolsHTML = mostUsed.map(tool => createToolCard(tool)).join('');
    elements.mostUsedTools.innerHTML = toolsHTML;
}

function createToolCard(tool) {
    return `
        <div class="tool-card lazy-load" onclick="openTool('${tool.id}')">
            <div class="tool-card-header">
                <div class="tool-icon">
                    <i class="${tool.icon}"></i>
                </div>
                <div class="tool-info">
                    <h3>${tool.name}</h3>
                    <span class="tool-category">${tool.category}</span>
                </div>
            </div>
            <p class="tool-description">${tool.description}</p>
            <div class="tool-footer">
                <div class="tool-rating">
                    <i class="fas fa-star"></i>
                    <span>${tool.rating}</span>
                </div>
                <span class="tool-badge ${tool.badge.toLowerCase()}">${tool.badge}</span>
            </div>
        </div>
    `;
}

// Utility Functions
function getCategoryIcon(category) {
    const icons = {
        'Design': 'fas fa-palette',
        'Development': 'fas fa-code',
        'Productivity': 'fas fa-tasks',
        'AI': 'fas fa-robot',
        'Analytics': 'fas fa-chart-line',
        'Marketing': 'fas fa-bullhorn',
        'Business': 'fas fa-briefcase',
        'Education': 'fas fa-graduation-cap',
        'Entertainment': 'fas fa-gamepad',
        'Health': 'fas fa-heartbeat',
        'Finance': 'fas fa-dollar-sign',
        'Communication': 'fas fa-comments',
        'Security': 'fas fa-shield-alt',
        'Utilities': 'fas fa-wrench'
    };
    return icons[category] || 'fas fa-cube';
}

function filterToolsByCategory(category) {
    if (category === 'all') {
        filteredTools = [...allTools];
    } else {
        filteredTools = allTools.filter(tool => tool.category === category);
    }
    renderTools();
}

function filterAndShowTools(category) {
    showPage('tools');
    setTimeout(() => {
        filterToolsByCategory(category);
        
        // Update active filter tab
        const filterTab = elements.filterTabs?.querySelector(`[data-category="${category}"]`);
        if (filterTab) {
            elements.filterTabs.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
            filterTab.classList.add('active');
        }
    }, 100);
}

function handleSortChange(e) {
    const sortBy = e.target.value;
    
    switch (sortBy) {
        case 'popular':
            filteredTools.sort((a, b) => b.rating - a.rating);
            break;
        case 'newest':
            filteredTools.sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
            break;
        case 'rating':
            filteredTools.sort((a, b) => b.rating - a.rating);
            break;
        case 'name':
            filteredTools.sort((a, b) => a.name.localeCompare(b.name));
            break;
    }
    
    renderTools();
}

function openTool(toolId) {
    const tool = allTools.find(t => t.id === toolId);
    if (!tool) return;
    
    // Track usage
    trackToolUsage(toolId);
    
    // Open tool in new tab
    window.open(tool.link, '_blank');
}

function trackToolUsage(toolId) {
    const usage = JSON.parse(localStorage.getItem(STORAGE_KEYS.TOOL_USAGE) || '{}');
    usage[toolId] = (usage[toolId] || 0) + 1;
    localStorage.setItem(STORAGE_KEYS.TOOL_USAGE, JSON.stringify(usage));
    
    // Update most used tools if on home page
    if (currentPage === 'home') {
        updateMostUsedTools();
    }
}

function updateMostUsedTools() {
    renderMostUsedTools();
}

// Lazy Loading
function setupLazyLoading() {
    const lazyElements = document.querySelectorAll('.lazy-load');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('loaded');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    
    lazyElements.forEach(element => {
        observer.observe(element);
    });
}

// Loading Spinner
function showLoading() {
    elements.loadingSpinner?.classList.remove('hidden');
}

function hideLoading() {
    elements.loadingSpinner?.classList.add('hidden');
}

// Handle browser back/forward buttons
window.addEventListener('popstate', (e) => {
    const page = e.state?.page || 'home';
    showPage(page);
});

// Export functions for global access
window.showPage = showPage;
window.showSearch = showSearch;
window.openTool = openTool;
window.filterAndShowTools = filterAndShowTools;