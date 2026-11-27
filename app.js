/* ====== Lógica del sitio: menú, render, búsqueda, progreso ====== */
'use strict';

const ORDEN_LINKS = [
  ['https://pitch.com/v/programacin-i---programacin-modular-qfykbv', 'Programación Modular'],
  ['https://pitch.com/v/programacin-i---estructuras-fundamentales-de-datos-csjgub', 'Estructuras Fundamentales de Datos'],
  ['https://pitch.com/v/programacin-i---punteros-b6t963', 'Tipos Dinámicos de Datos'],
  ['https://pitch.com/v/programacin-i---recursividad-kg3ski', 'Recursividad'],
  ['https://pitch.com/v/programacin-i---ordenamiento-y-bsqueda-msv7ww', 'Ordenamiento y Búsqueda'],
  ['https://pitch.com/v/programacin-i---archivos-inhbhc', 'Archivos']
];

const $ = (sel) => document.querySelector(sel);
const contenido = $('#contenido');
const menuUl = $('#menuTemas');

/* ---------- progreso (localStorage) ---------- */
function leerProgreso() {
  try { return JSON.parse(localStorage.getItem('prog1_final') || '{}'); }
  catch (e) { return {}; }
}
function guardarProgreso(p) {
  try { localStorage.setItem('prog1_final', JSON.stringify(p)); } catch (e) {}
}
function actualizarBarra() {
  const p = leerProgreso();
  const vistos = TOPICS.filter(t => p[t.id]).length;
  $('#barraProgreso').style.width = (TOPICS.length ? (vistos / TOPICS.length * 100) : 0) + '%';
  $('#textoProgreso').textContent = vistos + ' de ' + TOPICS.length + ' temas vistos';
}

/* ---------- helpers ---------- */
function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function marcar(html, q) {
  if (!q) return html;
  const safe = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp('(' + safe + ')(?![^<]*>)', 'gi');
  return html.replace(re, '<mark class="marcar">$1</mark>');
}

/* ---------- menú lateral ---------- */
function pintarMenu() {
  menuUl.innerHTML = TOPICS.map((t, i) =>
    '<li><a href="#" data-id="' + t.id + '"><span>' + t.icon + '</span><span>' + t.title + '</span>' +
    '<span class="ok" data-ok="' + t.id + '"></span></a></li>'
  ).join('');
  marcarVistosMenu();
}
function marcarVistosMenu() {
  const p = leerProgreso();
  document.querySelectorAll('[data-ok]').forEach(el => {
    el.textContent = p[el.dataset.ok] ? '✓' : '';
  });
  actualizarBarra();
}

/* ---------- render de un tema ---------- */
function renderTema(t, q) {
  const p = leerProgreso();
  const visto = !!p[t.id];

  let html = '';
  html += '<article class="cabecera-tema">';
  html += '<div class="kicker">TEMA ' + (TOPICS.indexOf(t) + 1) + ' · TEORÍA COMPLETA</div>';
  html += '<h2>' + t.icon + ' ' + t.title + '</h2>';
  html += '<p class="resumen">' + t.resumen + '</p>';
  html += '<div class="acciones-cabecera">';
  html += '<button class="btn" id="btnVisto">' + (visto ? '✓ Marcado como visto' : 'Marcar tema como visto') + '</button>';
  if (t.slides && t.slides.length) {
    html += '<button class="btn fantasma" id="btnSlides">Ver diapositivas originales (' + t.slides.length + ')</button>';
  }
  html += '</div>';
  if (t.notaFuente) html += '<p class="nota" style="margin-top:12px">📌 ' + t.notaFuente + '</p>';
  html += '</article>';

  // tres explicaciones
  html += '<div class="seccion tres-col">';
  html += '<div class="tarjeta"><h3><span class="tag simple">SIMPLE</span> Explicación para cualquiera</h3>' + marcar(t.simple, q) + '</div>';
  html += '<div class="tarjeta"><h3><span class="tag tecnico">TÉCNICA</span> Lenguaje de examen</h3>' + marcar(t.tecnico, q) + '</div>';
  html += '<div class="tarjeta"><h3><span class="tag pseudo">SEUDOCÓDIGO</span> Cómo funciona por dentro</h3>' + marcar(t.seudocodigo, q) + '</div>';
  html += '</div>';

  // diapositivas
  if (t.slides && t.slides.length) {
    html += '<div class="seccion tarjeta"><h3>🎞️ Diapositivas Pitch de este tema (teoría original de la cátedra)</h3>';
    html += '<p class="nota">Cada chip abre la diapositiva exacta enlazada en <em>“resumen programacion 1”</em>. Estúdialas junto a las explicaciones: en el final se evalúa esta teoría.</p>';
    html += '<div class="slidewrap"><div class="sliderow" id="slideRow" style="display:none">';
    html += t.slides.map((u, i) => '<a class="slidechip" target="_blank" rel="noopener" href="' + u + '">Diapositiva ' + (i + 1) + '</a>').join('');
    html += '</div></div></div>';
  }

  // preguntas
  html += '<div class="seccion tarjeta"><h3>❓ Preguntas de examen oral (tocá para ver la respuesta)</h3>';
  html += t.preguntas.map((pq, i) =>
    '<div class="pregunta"><button type="button">' + (i + 1) + '. ' + marcar(pq.q, q) + '</button>' +
    '<div class="respuesta">' + marcar(pq.a, q) + '</div></div>'
  ).join('');
  html += '</div>';

  // actividades
  html += '<div class="seccion tarjeta"><h3>✍️ Actividades para practicar (tocá para ver la resolución)</h3>';
  html += t.actividades.map((ac, i) =>
    '<div class="pregunta"><button type="button">Actividad ' + (i + 1) + ': ' + marcar(ac.t, q) + '</button>' +
    '<div class="respuesta">' + marcar(ac.a, q) + '</div></div>'
  ).join('');
  html += '</div>';

  // links por deck
  html += '<div class="seccion tarjeta"><h3>🔗 Presentaciones completas de la materia (orden del resumen)</h3><ul>' +
    ORDEN_LINKS.map(l => '<li><a href="' + l[0] + '" target="_blank" rel="noopener">' + l[1] + '</a></li>').join('') +
    '</ul></div>';

  contenido.innerHTML = html;

  // eventos del tema
  $('#btnVisto').addEventListener('click', () => {
    const pr = leerProgreso();
    pr[t.id] = !pr[t.id];
    guardarProgreso(pr);
    renderTema(t, q);
    marcarVistosMenu();
  });
  const bs = $('#btnSlides');
  if (bs) bs.addEventListener('click', () => {
    const row = $('#slideRow');
    row.style.display = row.style.display === 'none' ? 'flex' : 'none';
  });
  document.querySelectorAll('.pregunta > button').forEach(b =>
    b.addEventListener('click', () => b.nextElementSibling.classList.toggle('visible'))
  );
  window.scrollTo({ top: 0 });
}

/* ---------- portada ---------- */
function renderPortada() {
  contenido.innerHTML =
    '<article class="cabecera-tema"><div class="kicker">BIENVENIDO/A</div>' +
    '<h2>📚 Todo el final de Programación I en un solo lugar</h2>' +
    '<p class="resumen">Elegí un tema del menú izquierdo. Cada tema tiene <b>tres formas de explicación</b> (simple, técnica y en seudocódigo), los <b>enlaces a las diapositivas originales</b> de la cátedra, y al final <b>preguntas de oral + actividades</b> con respuesta a la vista.</p></article>' +
    '<div class="seccion tres-col">' +
    TOPICS.map(t =>
      '<div class="tarjeta"><h3>' + t.icon + ' ' + t.title + '</h3><p>' + t.resumen + '</p>' +
      '<button class="btn fantasma" data-ir="' + t.id + '">Estudiar este tema →</button></div>'
    ).join('') + '</div>';
  contenido.querySelectorAll('[data-ir]').forEach(b =>
    b.addEventListener('click', () => irATema(b.dataset.ir))
  );
}

/* ---------- navegación ---------- */
function irATema(id) {
  const t = TOPICS.find(x => x.id === id);
  if (!t) return;
  document.querySelectorAll('#menuTemas a').forEach(a =>
    a.classList.toggle('activo', a.dataset.id === id));
  renderTema(t);
}

/* ---------- búsqueda global ---------- */
function buscar(q) {
  q = q.trim();
  $('#contadorBusqueda').textContent = '';
  if (q.length < 2) { renderPortada(); return; }
  const ql = q.toLowerCase();
  const hits = TOPICS.filter(t =>
    (t.title + t.resumen + t.simple + t.tecnico + t.seudocodigo +
     t.preguntas.map(x => x.q + x.a).join(' ') +
     t.actividades.map(x => x.t + x.a).join(' ')).toLowerCase().includes(ql));
  if (!hits.length) {
    contenido.innerHTML = '<div class="aviso-sin-resultados"><b>Sin resultados para “' + escapeHtml(q) + '”.</b><br>Probá con: módulo, parámetro, registro, conjunto, puntero, new, dispose, nil, recursión, pila, inserción, pivote, binaria, secuencial, seek, EOF, nodo, cola, voraz…</div>';
    return;
  }
  $('#contadorBusqueda').textContent = hits.length + ' tema(s)';
  const t = hits[0];
  document.querySelectorAll('#menuTemas a').forEach(a =>
    a.classList.toggle('activo', a.dataset.id === t.id));
  renderTema(t, q);
}

/* ---------- init ---------- */
pintarMenu();
renderPortada();
document.querySelectorAll('#menuTemas a').forEach(a =>
  a.addEventListener('click', e => { e.preventDefault(); irATema(a.dataset.id); $('#sidebar').classList.remove('abierto'); }));
$('#txtBuscar').addEventListener('input', e => buscar(e.target.value));
$('#btnReset').addEventListener('click', () => { guardarProgreso({}); marcarVistosMenu(); renderPortada(); });
$('#btnMenu').addEventListener('click', () => $('#sidebar').classList.toggle('abierto'));
marcarVistosMenu();
