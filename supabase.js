// ============================================
// VALORACIONES (base de datos en Supabase)
// La clave es pública a propósito: solo permite leer votos y añadir uno nuevo.
// No se guarda ningún dato de la persona que vota.
// ============================================
const SUPABASE_URL = 'https://czgfarcrlxigvxlriycp.supabase.co';
const SUPABASE_KEY = 'sb_publishable_TJFJr_9cRAGWVPX_jr2h-A_V5DSn6J9';

async function pedirSupabase(ruta, opciones) {
  const o = opciones || {};
  const res = await fetch(SUPABASE_URL + '/rest/v1/' + ruta, {
    ...o,
    headers: { apikey: SUPABASE_KEY, ...(o.headers || {}) },
    signal: AbortSignal.timeout(10000)
  });
  if (!res.ok) throw new Error('Supabase respondió ' + res.status);
  return res;
}

// Media y total de un elemento
async function obtenerValoracion(tipo, itemId) {
  const res = await pedirSupabase(`valoraciones_resumen?tipo=eq.${tipo}&item_id=eq.${itemId}&select=media,total`);
  return (await res.json())[0] || { media: 0, total: 0 };
}

// Todas las medias de un tipo: { id: { media, total } }
async function obtenerRanking(tipo) {
  const res = await pedirSupabase(`valoraciones_resumen?tipo=eq.${tipo}&select=item_id,media,total`);
  const mapa = {};
  (await res.json()).forEach(f => { mapa[f.item_id] = f; });
  return mapa;
}

async function enviarValoracion(tipo, itemId, estrellas) {
  await pedirSupabase('valoraciones', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: JSON.stringify({ tipo, item_id: itemId, estrellas })
  });
}

const claveVoto = (tipo, itemId) => `voto2-${tipo}-${itemId}`;

// HTML de las estrellas. Son botones: también se puede votar con el teclado
function widgetEstrellas(tipo, itemId, containerId) {
  const fr = getLang() === 'fr';
  return `
    <div class="valoracion-widget" id="${containerId}">
      <div class="val-estrellas" id="stars-${containerId}" role="group" aria-label="${fr ? 'Note cet animal' : 'Valora este animal'}" onmouseleave="resetEstrellas('${containerId}')">
        ${[1, 2, 3, 4, 5].map(n => `
          <button type="button" class="estrella" aria-label="${n} ${n > 1 ? (fr ? 'étoiles' : 'estrellas') : (fr ? 'étoile' : 'estrella')}"
            onmouseenter="hoverEstrellas('${containerId}',${n})" onfocus="hoverEstrellas('${containerId}',${n})" onblur="resetEstrellas('${containerId}')"
            onclick="votar('${tipo}',${itemId},${n},'${containerId}')">☆</button>
        `).join('')}
      </div>
      <div class="val-info" id="info-${containerId}" aria-live="polite">${t('val_cargando')}</div>
    </div>
  `;
}

const estrellasDe = containerId => document.querySelectorAll(`#stars-${containerId} .estrella`);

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
  const numero = String(media).replace('.', ',');
  info.textContent = total ? `${numero} ★ (${total} ${t(total !== 1 ? 'val_votos' : 'val_voto')})` : t('val_sin_votos');
  const mio = localStorage.getItem(claveVoto(tipo, itemId));
  if (mio) info.textContent += ` · ${t('val_ya_votaste')} (${mio} ★)`;
  estrellasDe(containerId).forEach((s, i) => {
    s.classList.toggle('llena', i < Math.round(media));
    s.disabled = !!mio;
  });
  resetEstrellas(containerId);
}

function hoverEstrellas(containerId, n) {
  estrellasDe(containerId).forEach((s, i) => { if (!s.disabled) s.textContent = i < n ? '★' : '☆'; });
}

function resetEstrellas(containerId) {
  estrellasDe(containerId).forEach(s => { s.textContent = s.classList.contains('llena') ? '★' : '☆'; });
}

async function votar(tipo, itemId, estrellas, containerId) {
  if (localStorage.getItem(claveVoto(tipo, itemId))) return;
  const botones = estrellasDe(containerId);
  botones.forEach(b => { b.disabled = true; });   // evita dos votos con un doble clic
  try {
    await enviarValoracion(tipo, itemId, estrellas);
  } catch (e) {
    console.warn('No se pudo votar:', e.message);
    botones.forEach(b => { b.disabled = false; });
    const info = document.getElementById(`info-${containerId}`);
    if (info) info.textContent = t('val_error_voto');
    return;
  }
  localStorage.setItem(claveVoto(tipo, itemId), estrellas);
  await cargarWidget(tipo, itemId, containerId);
  // El explorador enseña las notas en las tarjetas
  if (typeof ranking !== 'undefined') obtenerRanking(tipo).then(r => { ranking = r; filtrarAnimales(); }).catch(() => {});
}
