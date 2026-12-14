let allNotes = [];
let filteredNotes = [];

const els = {
  search: document.getElementById('search'),
  voicing: document.getElementById('filter-voicing'),
  language: document.getElementById('filter-language'),
  reset: document.getElementById('reset-filters'),
  catalog: document.getElementById('catalog'),
  counter: document.getElementById('counter')
};

fetch('data.json')
  .then(r => r.json())
  .then(data => {
    allNotes = data;
    applyFilters();
  })
  .catch(() => {
    els.catalog.innerHTML = '<div class="empty">Не удалось загрузить каталог (data.json)</div>';
  });

function applyFilters() {
  const q = els.search.value.toLowerCase().trim();
  const voicing = els.voicing.value;
  const language = els.language.value;

  filteredNotes = allNotes.filter(n => {
    const matchesQuery = !q ||
      (n.title || '').toLowerCase().includes(q) ||
      (n.composer || '').toLowerCase().includes(q);
    return matchesQuery &&
      (!voicing || n.voicing === voicing) &&
      (!language || n.language === language);
  });

  render();
}

function render() {
  els.counter.textContent = `Найдено произведений: ${filteredNotes.length}`;

  if (filteredNotes.length === 0) {
    els.catalog.innerHTML = '<div class="empty">Ничего не найдено.</div>';
    return;
  }

  els.catalog.innerHTML = filteredNotes.map(n => `
    <div class="card">
      <div class="cover">♪</div>
      <div class="body">
        <h3>${escape(n.title)}</h3>
        <p class="composer">${escape(n.composer)}</p>
        <div class="badges">
          <span class="badge voicing">${escape(n.voicing)}</span>
          <span class="badge">${escape(n.language)}</span>
          <span class="badge">${escape(n.genre)}</span>
        </div>
        <div class="actions">
          <a class="btn-open" href="${n.file}" target="_blank">Открыть</a>
          <a class="btn-download" href="${n.file}" download>Скачать</a>
        </div>
      </div>
    </div>
  `).join('');
}

function escape(str = '') {
  return str.replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

els.search.addEventListener('input', applyFilters);
els.voicing.addEventListener('input', applyFilters);
els.language.addEventListener('input', applyFilters);

els.reset.addEventListener('click', () => {
  els.search.value = '';
  els.voicing.value = '';
  els.language.value = '';
  applyFilters();
});
