let allNotes = [];
let allComposers = [];
let currentType = 'all';

const search = document.getElementById('search');
const voicing = document.getElementById('filter-voicing');
const language = document.getElementById('filter-language');
const reset = document.getElementById('reset-filters');
const catalog = document.getElementById('catalog');
const counter = document.getElementById('counter');
const tabNotes = document.getElementById('tab-notes');
const tabComposers = document.getElementById('tab-composers');
const typeSwitch = document.getElementById('type-switch');
const typeChoir = document.getElementById('type-choir');
const typeVocal = document.getElementById('type-vocal');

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
    allComposers = [];
  });

function showNotes(notes) {
  counter.textContent = 'Найдено произведений: ' + notes.length;
  catalog.innerHTML = '';
  notes.forEach(n => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML =
      '<div class="cover">' + (n.composerPhoto ? '<img src="' + n.composerPhoto + '" alt="' + (n.composer || '') + '" class="cover-photo">' : '♪') + '</div>' +
      '<div class="body">' +
      '<h3>' + (n.title || '') + '</h3>' +
      '<p class="composer"><a href="#" class="composer-link" data-name="' + (n.composer || '') + '">' + (n.composer || '') + '</a></p>' +
      '<div class="badges">' +
      '<span class="badge voicing">' + (n.voicing || '') + '</span>' +
      '<span class="badge">' + (n.language || '') + '</span>' +
      '<span class="badge">' + (n.genre || '') + '</span>' +
      '</div>' +
      '<div class="actions">' +
      '<a class="btn-open" href="' + (n.file || '#') + '">Открыть</a>' +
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
    const typeMatch = currentType === 'all' ? true :
      (currentType === 'вокал' ? n.type === 'вокал' : n.type !== 'вокал');
    const matchText = !q ||
      (n.title || '').toLowerCase().includes(q) ||
      (n.composer || '').toLowerCase().includes(q);
    return typeMatch && matchText &&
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
  typeSwitch.style.display = 'flex';
  search.style.display = 'block';
  voicing.style.display = 'block';
  language.style.display = 'block';
  reset.style.display = 'block';
  applyFilters();
});

tabComposers.addEventListener('click', () => {
  tabComposers.classList.add('active');
  tabNotes.classList.remove('active');
  typeSwitch.style.display = 'none';
  search.style.display = 'none';
  voicing.style.display = 'none';
  language.style.display = 'none';
  reset.style.display = 'none';
  showComposers();
});

typeChoir.addEventListener('click', () => {
  if (currentType === 'хор') {
    currentType = 'all';
    typeChoir.classList.remove('active');
  } else {
    currentType = 'хор';
    typeChoir.classList.add('active');
    typeVocal.classList.remove('active');
  }
  applyFilters();
});

typeVocal.addEventListener('click', () => {
  if (currentType === 'вокал') {
    currentType = 'all';
    typeVocal.classList.remove('active');
  } else {
    currentType = 'вокал';
    typeVocal.classList.add('active');
    typeChoir.classList.remove('active');
  }
  applyFilters();
});

document.addEventListener('click', function(e) {
  if (e.target.classList.contains('composer-link')) {
    e.preventDefault();
    var name = e.target.getAttribute('data-name');
    search.value = name;
    tabNotes.classList.add('active');
    tabComposers.classList.remove('active');
    typeSwitch.style.display = 'flex';
    search.style.display = 'block';
    voicing.style.display = 'block';
    language.style.display = 'block';
    reset.style.display = 'block';
    applyFilters();
  }
});
