let allNotes = [];
let allComposers = [];

const search = document.getElementById('search');
const voicing = document.getElementById('filter-voicing');
const language = document.getElementById('filter-language');
const reset = document.getElementById('reset-filters');
const catalog = document.getElementById('catalog');
const counter = document.getElementById('counter');
const tabNotes = document.getElementById('tab-notes');
const tabComposers = document.getElementById('tab-composers');

fetch('data.json')
  .then(r => r.json())
  .then(data => {
    allNotes = data;
    showNotes(allNotes);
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

function showNotes(notes) {
  counter.textContent = 'Найдено произведений: ' + notes.length;
  catalog.innerHTML = '';
  notes.forEach(n => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML =
      '<div class="cover">♪</div>' +
      '<div class="body">' +
      '<h3>' + (n.title || '') + '</h3>' +
      '<p class="composer"><a href="#" class="composer-link" data-name="' + (n.composer || '') + '">' + (n.composer || '') + '</a></p>' +
      '<div class="badges">' +
      '<span class="badge voicing">' + (n.voicing || '') + '</span>' +
      '<span class="badge">' + (n.language || '') + '</span>' +
      '<span class="badge">' + (n.genre || '') + '</span>' +
      '</div>' +
      '<div class="actions">' +
      '<a class="btn-open" href="' + (n.file || '#') + '" target="_blank">Открыть</a>' +
      '<a class="btn-download" href="' + (n.file || '#') + '" download>Скачать</a>' +
      '</div>' +
      '</div>';
    catalog.appendChild(card);
  });
}

function showComposers() {
  counter.textContent = 'Композиторов: ' + allComposers.length;
  catalog.innerHTML = '';
  allComposers.forEach(c => {
    const card = document.createElement('div');
    card.className = 'composer-card';
    card.innerHTML =
      '<h3>' + (c.name || '') + '</h3>' +
      '<p class="years">' + (c.years || '') + '</p>' +
      '<p>' + (c.bio || '') + '</p>';
    catalog.appendChild(card);
  });
}

function applyFilters() {
  const q = search.value.toLowerCase().trim();
  const v = voicing.value;
  const l = language.value;
  const filtered = allNotes.filter(n => {
    const matchText = !q ||
      (n.title || '').toLowerCase().includes(q) ||
      (n.composer || '').toLowerCase().includes(q);
    return matchText &&
      (!v || n.voicing === v) &&
      (!l || n.language === l);
  });
  showNotes(filtered);
}

search.addEventListener('input', applyFilters);
voicing.addEventListener('change', applyFilters);
language.addEventListener('change', applyFilters);

reset.addEventListener('click', () => {
  search.value = '';
  voicing.value = '';
  language.value = '';
  applyFilters();
});

tabNotes.addEventListener('click', () => {
  tabNotes.classList.add('active');
  tabComposers.classList.remove('active');
  search.style.display = 'block';
  voicing.style.display = 'block';
  language.style.display = 'block';
  reset.style.display = 'block';
  applyFilters();
});

tabComposers.addEventListener('click', () => {
  tabComposers.classList.add('active');
  tabNotes.classList.remove('active');
  search.style.display = 'none';
  voicing.style.display = 'none';
  language.style.display = 'none';
  reset.style.display = 'none';
  showComposers();
});

document.addEventListener('click', function(e) {
  if (e.target.classList.contains('composer-link')) {
    e.preventDefault();
    var name = e.target.getAttribute('data-name');
    search.value = name;
    tabNotes.classList.add('active');
    tabComposers.classList.remove('active');
    search.style.display = 'block';
    voicing.style.display = 'block';
    language.style.display = 'block';
    reset.style.display = 'block';
    applyFilters();
  }
});

.composer-link {
  color: #8b7355;
  text-decoration: none;
  border-bottom: 1px dashed #c9b89a;
  transition: color 0.2s, border-color 0.2s;
}

.composer-link:hover {
  color: #8b4513;
  border-bottom-color: #8b4513;
}
