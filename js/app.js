/**
 * 🧠 AI Tools Catalog - Main Application Logic
 * Features: search, filters, sorting, dark theme, export
 */

document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements
  const catalog = document.getElementById('catalog');
  const filters = document.getElementById('filters');
  const searchInput = document.getElementById('search-input');
  const searchClear = document.getElementById('search-clear');
  const sortSelect = document.getElementById('sort-select');
  const themeToggle = document.getElementById('theme-toggle');
  const statsEl = document.getElementById('stats');
  const noResultsEl = document.getElementById('no-results');
  const resetFiltersBtn = document.getElementById('reset-filters');
  const exportBtn = document.getElementById('export-json');
  const lastUpdateEl = document.getElementById('last-update');
  
  // State
  let currentCategory = 'all';
  let searchQuery = '';
  let sortOption = 'rating-desc';
  
  // Initialize
  initTheme();
  renderCatalog();
  updateStats();
  lastUpdateEl.textContent = CATALOG_META.lastUpdate;
  
  // Event Listeners
  filters.addEventListener('click', handleFilterClick);
  searchInput.addEventListener('input', handleSearch);
  searchClear.addEventListener('click', clearSearch);
  sortSelect.addEventListener('change', (e) => {
    sortOption = e.target.value;
    renderCatalog();
  });
  themeToggle.addEventListener('click', toggleTheme);
  resetFiltersBtn.addEventListener('click', resetFilters);
  exportBtn.addEventListener('click', exportData);
  
  // Functions
  function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeButton(savedTheme);
  }
  
  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateThemeButton(next);
  }
  
  function updateThemeButton(theme) {
    themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
    themeToggle.setAttribute('aria-label', `Переключить на ${theme === 'dark' ? 'светлую' : 'тёмную'} тему`);
  }
  
  function handleFilterClick(e) {
    if (!e.target.classList.contains('filter-btn')) return;
    
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    currentCategory = e.target.dataset.category;
    renderCatalog();
  }
  
  function handleSearch(e) {
    searchQuery = e.target.value.toLowerCase().trim();
    searchClear.classList.toggle('hidden', !searchQuery);
    renderCatalog();
  }
  
  function clearSearch() {
    searchInput.value = '';
    searchQuery = '';
    searchClear.classList.add('hidden');
    renderCatalog();
    searchInput.focus();
  }
  
  function resetFilters() {
    currentCategory = 'all';
    searchQuery = '';
    sortOption = 'rating-desc';
    
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector('[data-category="all"]').classList.add('active');
    searchInput.value = '';
    searchClear.classList.add('hidden');
    sortSelect.value = 'rating-desc';
    
    renderCatalog();
  }
  
  function renderCatalog() {
    // Filter and sort data
    let filtered = [...AI_TOOLS];
    
    // Category filter
    if (currentCategory !== 'all') {
      filtered = filtered.filter(item => item.category === currentCategory);
    }
    
    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(item => 
        item.name.toLowerCase().includes(searchQuery) ||
        item.desc.toLowerCase().includes(searchQuery) ||
        (item.tags && item.tags.some(tag => tag.toLowerCase().includes(searchQuery)))
      );
    }
    
    // Sorting
    filtered = sortItems(filtered, sortOption);
    
    // Show/hide no results
    noResultsEl.classList.toggle('hidden', filtered.length > 0);
    catalog.classList.toggle('hidden', filtered.length === 0);
    
    // Render cards
    catalog.innerHTML = '';
    filtered.forEach((item, index) => {
      const card = createCard(item, index);
      catalog.appendChild(card);
    });
    
    updateStats(filtered.length, AI_TOOLS.length);
  }
  
  function sortItems(items, option) {
    return items.sort((a, b) => {
      switch(option) {
        case 'rating-desc': return b.rating - a.rating;
        case 'rating-asc': return a.rating - b.rating;
        case 'name-asc': return a.name.localeCompare(b.name, 'ru');
        case 'name-desc': return b.name.localeCompare(a.name, 'ru');
        case 'vpn-first': return (a.vpn === 'no' ? 0 : 1) - (b.vpn === 'no' ? 0 : 1);
        case 'vpn-last': return (a.vpn === 'yes' ? 0 : 1) - (b.vpn === 'yes' ? 0 : 1);
        default: return 0;
      }
    });
  }
  
  function createCard(item, index) {
    const vpnClass = `vpn-${item.vpn}`;
    const vpnText = {
      'yes': '🔒 VPN нужен',
      'no': '✅ Без VPN',
      'sometimes': '⚠️ Иногда нужен'
    }[item.vpn];
    
    const fullStars = Math.round(item.rating / 2);
    const stars = '★'.repeat(fullStars) + '☆'.repeat(5 - fullStars);
    
    const card = document.createElement('article');
    card.className = 'card';
    card.style.animationDelay = `${index * 0.03}s`;
    card.innerHTML = `
      <div class="card-header">
        <h3 class="service-name">${escapeHtml(item.name)}</h3>
        <span class="vpn-badge ${vpnClass}">${vpnText}</span>
      </div>
      <div class="category">${getCategoryName(item.category)}</div>
      <p class="description">${escapeHtml(item.desc)}</p>
      ${item.tags ? `
        <div class="tags" style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0;">
          ${item.tags.slice(0,3).map(tag => 
            `<span style="font-size:0.75rem;padding:3px 8px;background:var(--badge-bg);border-radius:10px;color:var(--text-secondary)">#${tag}</span>`
          ).join('')}
        </div>` : ''}
      <div class="rating">
        <span class="stars" aria-label="Рейтинг ${item.rating} из 10">${stars}</span>
        <span>${item.rating}/10 — понимание RU</span>
      </div>
      <a href="${item.link}" target="_blank" rel="noopener noreferrer" class="link">
        Перейти на сайт →
      </a>
    `;
    return card;
  }
  
  function getCategoryName(cat) {
    const names = {
      text: '🔤 Текст и ресёрч',
      web: '🌐 Сайты и MVP',
      present: '📊 Презентации',
      image: '🎨 Изображения',
      video: '🎬 Видео',
      auto: '⚙️ Автоматизация',
      local: '💻 Локальные решения'
    };
    return names[cat] || cat;
  }
  
  function updateStats(showing = null, total = AI_TOOLS.length) {
    if (showing === null) showing = total;
    const vpnFree = AI_TOOLS.filter(i => i.vpn === 'no').length;
    
    statsEl.innerHTML = `
      Показано: <strong>${showing}</strong> из <strong>${total}</strong> сервисов | 
      ✅ Без VPN: <strong>${vpnFree}</strong> | 
      📁 Категорий: <strong>${CATALOG_META.totalCategories}</strong>
    `;
  }
  
  function exportData(e) {
    e.preventDefault();
    
    const exportData = {
      meta: CATALOG_META,
      generated: new Date().toISOString(),
      tools: AI_TOOLS
    };
    
    const blob = new Blob([JSON.stringify(exportData, null, 2)], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ai-tools-catalog-${CATALOG_META.lastUpdate}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    // Visual feedback
    const originalText = exportBtn.textContent;
    exportBtn.textContent = '✅ Экспортировано!';
    setTimeout(() => exportBtn.textContent = originalText, 2000);
  }
  
  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
});