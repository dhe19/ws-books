'use strict';

const $ = id => document.getElementById(id);
const byId = new Map(libros.map(book => [book.id, book]));
const storageKey = 'margen.biblioteca.v2';
const sizes = ['normal', 'amplia', 'grande'];
let preferences = readPreferences();
let activeBook;
let pageIndex = 0;
let clubId = 'agua';
const drafts = new Map();

function readPreferences() {
  let data = {};
  try { data = JSON.parse(localStorage.getItem(storageKey)) || {}; } catch { /* Allow private reading. */ }
  const saved = Array.isArray(data.saved) ? [...new Set(data.saved.filter(id => byId.has(id)))] : [];
  const marks = {};
  for (const id of saved) {
    const mark = data.marks?.[id];
    if (Number.isInteger(mark) && mark >= 0 && mark < byId.get(id).pages.length) marks[id] = mark;
  }
  const notes = {};
  for (const id of Object.keys(conversaciones)) {
    if (typeof data.notes?.[id] === 'string') notes[id] = data.notes[id].slice(0, 1200);
  }
  return { saved, marks, notes, size: sizes.includes(data.size) ? data.size : 'normal' };
}
function store() {
  try { localStorage.setItem(storageKey, JSON.stringify(preferences)); return true; }
  catch { $('storage-copy').textContent = 'El navegador no permite guardar cambios. Tu selección queda disponible durante esta visita.'; return false; }
}
function normalize(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('es').trim();
}
function cover(book) {
  if (book.id === 'agua') return '<div class="plate water"><img loading="lazy" src="./assets/margen/el-peso-del-agua.webp" alt=""></div>';
  return '<div class="plate ' + book.id + '" aria-hidden="true"><div class="jacket"><small>' + book.author + '</small><strong>' + book.title + '</strong><i></i><span>ediciones margen</span></div></div>';
}
function renderRoutes() {
  $('route-list').innerHTML = recorridos.map(route => '<button class="route-card ' + route.id + '" data-route="' + route.id + '">' +
    '<span class="route-art" aria-hidden="true"><i></i></span><span class="route-copy"><strong>' + route.title + '</strong><span>' + route.text +
    '</span><small>Explorar 4 libros</small></span></button>').join('');
  for (const r of recorridos) $('route').add(new Option(r.title, r.id));
}
function renderCatalog() {
  const query = normalize($('query').value);
  const genre = $('genre').value;
  const route = recorridos.find(r => r.id === $('route').value);
  const visible = libros.filter(book => (!genre || genre === book.genre) &&
    (!route || route.books.includes(book.id)) && normalize(book.title + ' ' + book.author).includes(query));
  $('match-count').textContent = visible.length + (visible.length === 1 ? ' libro' : ' libros') + (route ? ' · ' + route.title : '');
  $('clear-filters').hidden = !query && !genre && !route && !$('query').value;
  $('book-grid').innerHTML = visible.length ? visible.map(book => '<article>' +
    '<button class="cover-button" data-read="' + book.id + '" aria-label="Abrir ' + book.title + '">' + cover(book) + '</button>' +
    '<p class="byline">' + book.genre + ' <i></i> ' + book.author + '</p>' +
    '<h3><button data-read="' + book.id + '">' + book.title + '</button></h3><p class="book-note">' + book.note + '</p>' +
    '<div class="book-actions"><button class="under" data-read="' + book.id + '">Leer fragmento</button><button class="save" data-save="' + book.id + '"></button></div></article>').join('') :
    '<div class="empty"><h3>No encontramos ese libro.</h3><p>Prueba con el apellido del autor o cambia el género y el recorrido.</p><button class="under" data-clear>Ver todo el catálogo</button></div>';
  syncSaveButtons();
}
function clearFilters() {
  $('query').value = ''; $('genre').value = ''; $('route').value = ''; renderCatalog();
  $('query').focus({ preventScroll: true });
}
function syncSaveButtons() {
  document.querySelectorAll('[data-save]').forEach(button => {
    const book = byId.get(button.dataset.save);
    const saved = preferences.saved.includes(book.id);
    button.textContent = saved ? 'Guardado' : 'Guardar';
    button.setAttribute('aria-pressed', String(saved));
    button.setAttribute('aria-label', (saved ? 'Quitar de mi lista ' : 'Guardar en mi lista ') + book.title);
  });
}
function renderShelf() {
  const list = preferences.saved;
  $('nav-count').textContent = String(list.length);
  $('shelf-count').textContent = list.length + (list.length === 1 ? ' libro guardado' : ' libros guardados');
  $('shelf-empty').hidden = list.length > 0;
  $('saved-books').innerHTML = list.map(id => {
    const book = byId.get(id);
    const mark = preferences.marks[id];
    return '<li><button class="shelf-book" data-read="' + id + '"><strong>' + book.title + '</strong><span>' + book.author +
      (mark === undefined ? '' : ' · Marcapáginas en la página ' + (mark + 1)) + '</span></button><button class="under" data-remove="' + id +
      '" aria-label="Quitar ' + book.title + ' de mi lista">Quitar</button></li>';
  }).join('');
}
function toggleSave(id) {
  const index = preferences.saved.indexOf(id);
  if (index === -1) preferences.saved.push(id);
  else { preferences.saved.splice(index, 1); delete preferences.marks[id]; }
  store(); renderShelf(); syncSaveButtons();
  if ($('reader').open) updateReaderControls();
}
function updateReaderControls() {
  const saved = preferences.saved.includes(activeBook.id);
  const marked = preferences.marks[activeBook.id] === pageIndex;
  $('reader-save').textContent = saved ? 'Quitar de mi lista' : 'Guardar en mi lista';
  $('reader-save').setAttribute('aria-pressed', String(saved));
  $('mark-page').textContent = marked ? 'Quitar este marcapáginas' : 'Marcar esta página';
  $('mark-page').setAttribute('aria-pressed', String(marked));
}
function renderPage() {
  const page = activeBook.pages[pageIndex];
  $('reader-genre').textContent = activeBook.genre + ' · Fragmento';
  $('reader-title').textContent = activeBook.title;
  $('reader-author').textContent = activeBook.author;
  $('passage-title').textContent = page.title;
  $('passage').replaceChildren(...page.paragraphs.map(text => {
    const p = document.createElement('p'); p.textContent = text; return p;
  }));
  $('page-count').textContent = (pageIndex + 1) + ' / ' + activeBook.pages.length;
  $('previous').disabled = pageIndex === 0;
  $('next').disabled = pageIndex === activeBook.pages.length - 1;
  $('reader').dataset.size = preferences.size; $('font-size').value = preferences.size;
  $('reader-status').textContent = '';
  updateReaderControls();
}
function openBook(id) {
  activeBook = byId.get(id);
  if (!activeBook) return;
  pageIndex = preferences.marks[id] ?? 0;
  renderPage();
  $('reader').showModal(); $('reader').scrollTop = 0;
}
function turnPage(offset) {
  const next = pageIndex + offset;
  if (next < 0 || next >= activeBook.pages.length) return;
  pageIndex = next; renderPage(); $('passage-title').focus();
}
function renderClub() {
  const book = byId.get(clubId);
  $('club-book').value = clubId;
  $('club-genre').textContent = book.genre + ' · ' + book.author;
  $('club-book-title').textContent = book.title;
  $('club-questions').replaceChildren(...conversaciones[clubId].map(question => {
    const li = document.createElement('li'); li.textContent = question; return li;
  }));
  $('note').value = drafts.get(clubId) ?? preferences.notes[clubId] ?? '';
  $('note-status').textContent = drafts.has(clubId) ? 'Apunte sin guardar.' : preferences.notes[clubId] ? 'Apunte guardado.' : '';
}

renderRoutes(); renderCatalog(); renderShelf();
for (const id of Object.keys(conversaciones)) $('club-book').add(new Option(byId.get(id).title, id));
renderClub();
$('query').addEventListener('input', renderCatalog);
$('genre').addEventListener('change', renderCatalog);
$('route').addEventListener('change', renderCatalog);
$('clear-filters').addEventListener('click', clearFilters);
document.addEventListener('click', event => {
  const target = event.target.closest('button');
  if (!target) return;
  if (target.dataset.read) openBook(target.dataset.read);
  if (target.dataset.save) toggleSave(target.dataset.save);
  if (target.dataset.remove) {
    toggleSave(target.dataset.remove);
    ($('saved-books').querySelector('button') || $('shelf-empty')).focus({ preventScroll: true });
  }
  if (target.hasAttribute('data-clear')) clearFilters();
  if (target.dataset.route) {
    $('query').value = ''; $('genre').value = ''; $('route').value = target.dataset.route;
    renderCatalog(); $('catalog-title').focus({ preventScroll: true }); $('catalogo').scrollIntoView();
  }
});
$('close-reader').addEventListener('click', () => $('reader').close());
$('reader').addEventListener('click', event => {
  if (event.target !== $('reader')) return;
  const bounds = $('reader').getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) $('reader').close();
});
$('previous').addEventListener('click', () => turnPage(-1));
$('next').addEventListener('click', () => turnPage(1));
$('font-size').addEventListener('change', () => {
  preferences.size = $('font-size').value; $('reader').dataset.size = preferences.size; store();
});
$('reader-save').addEventListener('click', () => {
  toggleSave(activeBook.id);
  $('reader-status').textContent = preferences.saved.includes(activeBook.id) ? 'Libro añadido a tu lista.' : 'Libro retirado de tu lista.';
});
$('mark-page').addEventListener('click', () => {
  const id = activeBook.id;
  const removing = preferences.marks[id] === pageIndex;
  if (removing) delete preferences.marks[id];
  else { preferences.marks[id] = pageIndex; if (!preferences.saved.includes(id)) preferences.saved.push(id); }
  const persisted = store(); renderShelf(); syncSaveButtons(); updateReaderControls();
  $('reader-status').textContent = removing ? 'Marcapáginas retirado.' : persisted ? 'Marcapáginas guardado en tu lista.' : 'Marcapáginas disponible durante esta visita.';
});
$('club-book').addEventListener('change', () => { clubId = $('club-book').value; renderClub(); });
$('club-read').addEventListener('click', () => openBook(clubId));
$('note').addEventListener('input', () => { drafts.set(clubId, $('note').value); $('note-status').textContent = 'Apunte sin guardar.'; });
$('note-form').addEventListener('submit', event => {
  event.preventDefault();
  const note = $('note').value.trim();
  if (note) preferences.notes[clubId] = note;
  else delete preferences.notes[clubId];
  drafts.delete(clubId);
  const persisted = store(); renderClub();
  $('note-status').textContent = !persisted ? 'Apunte disponible durante esta visita.' : note ? 'Apunte guardado.' : 'Apunte eliminado.';
});
window.addEventListener('storage', event => {
  if (event.key !== storageKey && event.key !== null) return;
  preferences = readPreferences(); syncSaveButtons(); renderShelf(); renderClub();
  if ($('reader').open) {
    $('font-size').value = preferences.size; $('reader').dataset.size = preferences.size; updateReaderControls();
  }
});
