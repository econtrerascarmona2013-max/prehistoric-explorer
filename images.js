/* Imagenes reales desde la API de Wikipedia. Uso: <img data-wiki="Titulo;Alternativa"> y WikiImg.fill(contenedor). */
(function () {
  var API = 'https://en.wikipedia.org/w/api.php', KEY = 'wikiimg-v1', TTL = 7 * 864e5, cache = {};
  try { cache = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  function fresh(t) { return cache[t] && Date.now() - cache[t].d < TTL; }
  async function lookup(titles) {
    var todo = Array.from(new Set(titles)).filter(function (t) { return !fresh(t); });
    for (var i = 0; i < todo.length; i += 40) {
      var chunk = todo.slice(i, i + 40);
      var url = API + '?action=query&format=json&origin=*&redirects=1&prop=pageimages&piprop=thumbnail&pithumbsize=900&titles=' + encodeURIComponent(chunk.join('|'));
      try {
        var q = (await (await fetch(url)).json()).query || {}, map = {}, byTitle = {};
        chunk.forEach(function (t) { map[t] = t; });
        (q.normalized || []).concat(q.redirects || []).forEach(function (r) { for (var k in map) if (map[k] === r.from) map[k] = r.to; });
        Object.values(q.pages || {}).forEach(function (p) { byTitle[p.title] = p.thumbnail ? p.thumbnail.source : null; });
        chunk.forEach(function (t) { cache[t] = { u: byTitle[map[t]] || null, d: Date.now() }; });
      } catch (e) { /* sin red: se queda el icono */ }
    }
    try { localStorage.setItem(KEY, JSON.stringify(cache)); } catch (e) {}
  }
  async function fill(root) {
    var groups = Array.from((root || document).querySelectorAll('img[data-wiki]:not([data-done])')).map(function (im) {
      return [im, im.dataset.wiki.split(';').map(function (s) { return s.trim(); }).filter(Boolean)];
    });
    await lookup([].concat.apply([], groups.map(function (g) { return g[1]; })));
    groups.forEach(function (g) {
      var im = g[0], hit = g[1].map(function (t) { return cache[t] && cache[t].u; }).find(Boolean);
      im.dataset.done = 1;
      if (!hit) return im.remove();
      im.onload = function () { im.classList.add('ok'); };
      im.onerror = function () { im.remove(); };
      im.src = hit;
    });
  }
  window.WikiImg = { fill: fill };
  var timer;
  function programar() { clearTimeout(timer); timer = setTimeout(function () { fill(document); }, 40); }
  document.addEventListener('DOMContentLoaded', programar);
  new MutationObserver(programar).observe(document.documentElement, { childList: true, subtree: true });
})();
