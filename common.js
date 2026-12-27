/* Menu, pie, modo claro/oscuro y helper de imagen. Cada pagina llama a chrome('nombre') dentro de renderPagina(). */
(function () {
  var NAV = [['explorer', 'bone'], ['landscapes', 'mountain'], ['fossil', 'microscope'], ['gallery', 'images'], ['news', 'newspaper'], ['books', 'book-open'], ['updates', 'history'], ['comparator', 'ruler'], ['timeline', 'hourglass'], ['fossilmap', 'map-pin']];
  var EXTRA = { timeline: ['Timeline', 'Chronologie'], fossilmap: ['Mapa fósil', 'Carte fossile'] };
  function label(k) { return EXTRA[k] ? EXTRA[k][getLang() === 'fr' ? 1 : 0] : t('nav_' + k); }
  window.chrome = function (page) {
    var root = page === 'home' || page === 'admin' ? '' : '../';
    document.getElementById('nav').classList.remove('abierto');
    document.getElementById('nav').innerHTML =
      '<a class="nav-logo" href="' + root + 'index.html">' + ico('bone', 22) + '<span>Edu\'s Prehistoric Explorer</span></a>' +
      '<ul class="nav-links" id="nav-links">' + NAV.map(function (n) {
        return '<li><a href="' + root + n[0] + '/index.html" class="' + (n[0] === page ? 'activo' : '') + '" title="' + label(n[0]) + '">' + ico(n[1], 16) + '<span>' + label(n[0]) + '</span></a></li>';
      }).join('') + '</ul>' +
      '<div class="selector-idioma">' + ['es', 'fr'].map(function (l) {
        return '<button class="btn-idioma ' + (getLang() === l ? 'activo' : '') + '" onclick="setLang(\'' + l + '\')">' + l.toUpperCase() + '</button>';
      }).join('') + '</div>' +
      '<button class="btn-modo" onclick="toggleModo()" aria-label="Cambiar modo">' + ico(document.body.classList.contains('claro') ? 'moon' : 'sun', 16) + '</button>' +
      '<button class="btn-modo btn-menu" onclick="toggleMenu()" aria-label="' + (getLang() === 'fr' ? 'Menu' : 'Menú') + '" aria-expanded="false" aria-controls="nav-links">' + ico('menu', 18) + '</button>';
    var pie = document.getElementById('footer'); if (pie) pie.innerHTML = '<div class="footer-logo">' + ico('bone', 18) + 'Edu\'s Prehistoric Explorer</div><p>' + t('footer_copy') + '</p><p class="creditos">Imágenes: Wikipedia y Wikimedia Commons. Iconos: Lucide.</p>';
  };
  // Menú desplegable en pantallas pequeñas
  window.toggleMenu = function (abrir) {
    var nav = document.getElementById('nav'), btn = nav && nav.querySelector('.btn-menu');
    if (!btn) return;
    var abierto = nav.classList.toggle('abierto', abrir);
    btn.setAttribute('aria-expanded', abierto);
    btn.innerHTML = ico(abierto ? 'x' : 'menu', 18);
  };
  document.addEventListener('click', function (e) {
    var nav = document.getElementById('nav');
    if (nav && nav.classList.contains('abierto') && e.target.isConnected && !nav.contains(e.target)) toggleMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    var nav = document.getElementById('nav');
    if (e.key === 'Escape' && nav && nav.classList.contains('abierto')) { toggleMenu(false); nav.querySelector('.btn-menu').focus(); }
  });
  window.toggleModo = function () {
    var c = document.body.classList.toggle('claro');
    localStorage.setItem('modo', c ? 'claro' : 'oscuro');
    chrome(document.body.dataset.page || 'home');
  };
  window.media = function (wiki, icon, alt) {
    return '<div class="media"><span class="media-ico">' + ico(icon, 44) + '</span><img data-wiki="' + wiki + '" alt="' + (alt || '').replace(/"/g, '&quot;') + '" loading="lazy"></div>';
  };
  if (localStorage.getItem('modo') === 'claro') document.body.classList.add('claro');
})();

window.iconoAnimal = function (a) {
  var c = ((a.clasificacion || []).join(' ') + ' ' + (a.habitat || '') + ' ' + (a.nombre || '')).toLowerCase();
  if (/aves|pterosauria/.test(c)) return 'bird';
  if (/chondrichthyes|mosasaur|plesiosaur|ichthyosaur|océano|oceano/.test(c)) return 'fish';
  if (/crocodylia|archelon/.test(c)) return 'turtle';
  if (/testudines/.test(c)) return 'turtle';
  if (/arthropoda|insecta/.test(c)) return 'bug';
  if (/serpentes/.test(c)) return 'worm';
  if (/mammalia|proboscidea|carnivora|synapsida/.test(c)) return 'paw-print';
  return 'bone';
};

/* Búsqueda: ignora mayúsculas, tildes, guiones y espacios ("tiburon", "trex", "T-Rex"). */
window.normalizar = function (s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
window.coincide = function (consulta, texto) {
  var q = normalizar(consulta).trim(), tx = normalizar(texto), junto = /[^a-z0-9]+/g;
  if (!q) return true;
  if (tx.includes(q)) return true;
  var qj = q.replace(junto, '');
  if (!qj) return false;
  if (tx.replace(junto, '').includes(qj)) return true;
  var palabras = q.split(junto).filter(Boolean);
  return palabras.length > 1 && palabras.every(function (p) { return p.length > 1 && tx.includes(p); });
};
window.coincideAnimal = function (a, consulta) {
  if (coincide(consulta, a.nombre) || coincide(consulta, a.cientifico)) return true;
  // Abreviatura científica: Tyrannosaurus rex -> "trex"
  var p = normalizar(a.cientifico).split(/\s+/), q = normalizar(consulta).replace(/[^a-z0-9]+/g, '');
  return p.length > 1 && q.length > 1 && (p[0][0] + p[1]).indexOf(q) === 0;
};

/* Tarjetas que se abren al pulsarlas: también funcionan con el teclado (Tab y Enter o Espacio). */
document.addEventListener('keydown', function (e) {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('[role="button"][tabindex]')) { e.preventDefault(); e.target.click(); }
});

window.icoDe = function (emoji, def) { return E2I[String(emoji || '').replace(/\uFE0F/g, '')] || def; };

/* Animaciones: aparicion al hacer scroll y contadores de la portada */
(function () {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.documentElement.classList.add('anim');
  var SEL = '.card,.seccion-card,.card-animal,.card-libro,.card-recurso,.item-galeria,.timeline-item,.update-item,.proxima-item,.dato-destacado';
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } });
  }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' }) : null;
  function contar(el) {
    el.dataset.c = 1;
    if (!/^\d+$/.test(el.textContent.trim())) return;
    var fin = +el.textContent, t0 = null;
    el.textContent = '0';
    (function paso(t) {
      if (t0 === null) t0 = t;
      var k = Math.min(1, (t - t0) / 900);
      el.textContent = Math.round(fin * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(paso);
    })(performance.now());
  }
  function etiquetar() {
    document.querySelectorAll(SEL).forEach(function (el) {
      if (el.dataset.rv) return;
      el.dataset.rv = 1; el.classList.add('reveal');
      el.style.setProperty('--d', (Array.prototype.indexOf.call(el.parentNode.children, el) % 10) * 45 + 'ms');
      if (io) io.observe(el); else el.classList.add('visto');
    });
    document.querySelectorAll('.stat-num:not([data-c])').forEach(contar);
  }
  var tm;
  function programar() { clearTimeout(tm); tm = setTimeout(etiquetar, 30); }
  new MutationObserver(programar).observe(document.documentElement, { childList: true, subtree: true });
  programar();
})();
