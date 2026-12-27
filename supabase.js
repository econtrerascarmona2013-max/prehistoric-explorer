// ============================================
// SUPABASE CONFIG
// ============================================
const SUPABASE_URL = 'https://wdnemhqunkmdlafewpdl.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndkbmVtaHF1bmttZGxhZmV3cGRsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM1MjM1MDksImV4cCI6MjA4OTA5OTUwOX0.qST2b7PwmMYA-Mr3npFCsqx2lS5yi0YcfnLRplQBg3Y';

// ── FUNCIONES DE VALORACIÓN ──

// Obtener media y total de valoraciones para un item
async function obtenerValoracion(tipo, itemId) {
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/valoraciones?tipo=eq.${tipo}&item_id=eq.${itemId}&select=estrellas`,
    { headers: { 'apikey': SUPABASE_KEY, 'Authorization': `Bearer ${SUPABASE_KEY}` }, signal: AbortSignal.timeout(10000) }
  );
  if (!res.ok) throw new Error('Supabase respondió ' + res.status);
  const data = await res.json();
  if (!data.length) return { media: 0, total: 0 };
  const media = data.reduce((a, b) => a + b.estrellas, 0) / data.length;
  return { media: Math.round(media * 10) / 10, total: data.length };
}

// Enviar valoración
async function enviarValoracion(tipo, itemId, estrellas) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/valoraciones`, {
    method: 'POST',
    headers: {
      'apikey': SUPABASE_KEY,
      'Authorization': `Bearer ${SUPABASE_KEY}`,
      'Content-Type': 'application/json',
      'Prefer': 'return=minimal'
    },
    body: JSON.stringify({ tipo, item_id: itemId, estrellas }),
    signal: AbortSignal.timeout(10000)
  });
  return res.ok;
}

// Generar HTML del widget de estrellas
function widgetEstrellas(tipo, itemId, containerId) {
  return `
    <div class="valoracion-widget" id="${containerId}">
      <div class="val-estrellas" id="stars-${containerId}">
        ${[1,2,3,4,5].map(n => `
          <span class="estrella" data-n="${n}" 
            onmouseover="hoverEstrellas('${containerId}',${n})"
            onmouseout="resetEstrellas('${containerId}')"
            onclick="votar('${tipo}',${itemId},${n},'${containerId}')">☆</span>
        `).join('')}
      </div>
      <div class="val-info" id="info-${containerId}">${t('val_cargando')}</div>
    </div>
  `;
}

// Cargar valoración en un widget
async function cargarWidget(tipo, itemId, containerId) {
  let valoracion = null;
  try { valoracion = await obtenerValoracion(tipo, itemId); }
  catch (e) { console.warn('Valoraciones no disponibles:', e.message); }
  const info = document.getElementById(`info-${containerId}`);
  if (!info) return;
  // Sin conexión con la base de datos: se ocultan las estrellas y se avisa
  document.getElementById(`stars-${containerId}`).hidden = !valoracion;
  if (!valoracion) { info.textContent = t('val_no_disponible'); return; }
  const { media, total } = valoracion;
  if (total === 0) {
    info.textContent = t('val_sin_votos');
  } else {
    info.textContent = `${media} ★ (${total} ${t(total !== 1 ? 'val_votos' : 'val_voto')})`;
  }
  // Mostrar estrellas llenas según media
  const stars = document.querySelectorAll(`#stars-${containerId} .estrella`);
  stars.forEach((s, i) => {
    s.textContent = i < Math.round(media) ? '★' : '☆';
    s.classList.toggle('llena', i < Math.round(media));
  });

  // Comprobar si ya votó (localStorage)
  const yaVoto = localStorage.getItem(`voto-${tipo}-${itemId}`);
  if (yaVoto) {
    stars.forEach(s => s.style.cursor = 'default');
    stars.forEach(s => s.onmouseover = null);
    stars.forEach(s => s.onmouseout = null);
    stars.forEach(s => s.onclick = null);
    info.textContent += ' · ' + t('val_ya_votaste');
  }
}

function hoverEstrellas(containerId, n) {
  const stars = document.querySelectorAll(`#stars-${containerId} .estrella`);
  stars.forEach((s, i) => s.textContent = i < n ? '★' : '☆');
}

function resetEstrellas(containerId) {
  const yaVoto = localStorage.getItem(`voto-${containerId}`);
  if (yaVoto) return;
  // Restaurar estado actual
  const stars = document.querySelectorAll(`#stars-${containerId} .estrella`);
  stars.forEach(s => s.textContent = s.classList.contains('llena') ? '★' : '☆');
}

async function votar(tipo, itemId, estrellas, containerId) {
  const yaVoto = localStorage.getItem(`voto-${tipo}-${itemId}`);
  if (yaVoto) return;

  let ok = false;
  try { ok = await enviarValoracion(tipo, itemId, estrellas); }
  catch (e) { console.warn('No se pudo votar:', e.message); }
  if (!ok) {
    const info = document.getElementById(`info-${containerId}`);
    if (info) info.textContent = t('val_error_voto');
    return;
  }
  localStorage.setItem(`voto-${tipo}-${itemId}`, estrellas);
  await cargarWidget(tipo, itemId, containerId);
}