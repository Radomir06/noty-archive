let allNotes = [];
let allComposers = [];

const els = {
  search: document.getElementById('search'),
  voicing: document.getElementById('filter-voicing'),
  language: document.getElementById('filter-language'),
  reset: document.getElementById('reset-filters'),
  catalog: document.getElementById('catalog'),
  counter: document.getElementById('counter')
};

// Вкладки
const header = document.querySelector('header');
const tabsDiv = document.createElement('div');
tabsDiv.className = 'tabs';
tabsDiv.innerHTML = `
  <button id="tab-notes" class="tab active">Ноты</button>
  <button id="tab-composers" class="tab">Композиторы</button>
`;
header.insertAdjacentElement('afterend', tabsDiv);

const tabNotes = document.getElementById('tab-notes');
const tabComposers = document.getElementById('tab-composers');

fetch('data.json')
  .then(r => r.json())
  .then(data => {
    allNotes = data;
    applyFilters();
  });

fetch('composers.json')
  .then(r => r.json())
  .then(data => {
    allComposers = data;
  })
  .catch(() => {
    allComposers = [
      { name: "Валерий Гаврилин", years: "1939–1999", bio: "Русский композитор." },
      { name: "Виктор Калинников", years: "1870–1927", bio: "Русский композитор и дирижёр." }
    ];
  });

function applyFilters() {
  const q = els.search.value.toLowerCase().trim();
  const voicing = els.voicing.value;
  const language = els.language.value;

  const filtered = allNotes.filter(n => {
    const matchesQuery = !q ||
      (n.title || '').toLowerCase().includes(q) ||
      (n.composer || '').toLowerCase().includes(q);
    return matchesQuery &&
      (!voicing || n.voicing === voicing) &&
      (!language || n.language === language);
  });

  render(filtered);
}

function render(notes) {
  els.counter.textContent = 'Найдено произведений: ' + notes.length;

  if (notes.length === 0) {
    els.catalog.innerHTML = '<div class="empty">Ничего не найдено.</div>';
    return;
  }

  els.catalog.innerHTML = notes.map(n => `
    <div class="card">
      <div class="cover">♪</div>
      <div class="body">
        <h3>${n.title || ''}</h3>
        <p class="composer">${n.composer || ''}</p>
        <div class="badges">
          <span class="badge voicing">${n.voicing || ''}</span>
          <span class="badge">${n.language || ''}</span>
          <span class="badge">${n.genre || ''}</span>
        </div>
        <div class="actions">
          <a class="btn-open" href="${n.file || '#'}" target="_blank">Открыть</a>
          <a class="btn-download" href="${n.file || '#'}" download>Скачать</a>
        </div>
      </div>
    </div>
  `).join('');
}

function renderComposers() {
  els.counter.textContent = 'Композиторов: ' + allComposers.length;
  els.catalog.innerHTML = allComposers.map(c => `
    <div class="composer-card">
      <h3>${c.name || ''}</h3>
      <p class="years">${c.years || ''}</p>
      <p>${c.bio || ''}</p>
    </div>
  `).join('');
}

els.search.addEventListener('input', applyFilters);
els.voicing.addEventListener('change', applyFilters);
els.language.addEventListener('change', applyFilters);

els.reset.addEventListener('click', () => {
  els.search.value = '';
  els.voicing.value = '';
  els.language.value = '';
  applyFilters();
});

tabNotes.addEventListener('click', () => {
  tabNotes.classList.add('active');
  tabComposers.classList.remove('active');
  els.search.style.display = 'block';
  els.voicing.style.display = 'block';
  els.language.style.display = 'block';
  els.reset.style.display = 'block';
  applyFilters();
});

tabComposers.addEventListener('click', () => {
  tabComposers.classList.add('active');
  tabNotes.classList.remove('active');
  els.search.style.display = 'none';
  els.voicing.style.display = 'none';
  els.language.style.display = 'none';
  els.reset.style.display = 'none';
  renderComposers();
});
