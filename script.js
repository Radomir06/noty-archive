let notes = [];

fetch('data.json')
  .then(r => r.json())
  .then(data => {
    notes = data;
    showNotes(notes);
  });

function showNotes(list) {
  const catalog = document.getElementById('catalog');
  const counter = document.getElementById('counter');
  counter.textContent = 'Найдено произведений: ' + list.length;
  catalog.innerHTML = '';
  list.forEach(n => {
    const div = document.createElement('div');
    div.className = 'card';
    div.innerHTML =
      '<div class="cover">♪</div>' +
      '<div class="body">' +
      '<h3>' + (n.title || '') + '</h3>' +
      '<p class="composer">' + (n.composer || '') + '</p>' +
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
    catalog.appendChild(div);
  });
}
