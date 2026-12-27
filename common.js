/* Menu, pie, modo claro/oscuro y helper de imagen. Cada pagina llama a chrome('nombre') dentro de renderPagina(). */
(function () {
  var NAV = [['explorer', 'bone'], ['landscapes', 'mountain'], ['fossil', 'microscope'], ['gallery', 'images'], ['news', 'newspaper'], ['books', 'book-open'], ['updates', 'history'], ['comparator', 'ruler'], ['timeline', 'hourglass'], ['fossilmap', 'map-pin'], ['arbol', 'tree-deciduous'], ['juegos', 'lightbulb'], ['glosario', 'library']];;
  var EXTRA = { timeline: ['Línea del tiempo', 'Chronologie'], fossilmap: ['Mapa fósil', 'Carte fossile'], arbol: ['Árbol', 'Arbre'], juegos: ['Juegos', 'Jeux'], glosario: ['Glosario', 'Glossaire'] };
  // Título y descripción de cada página (los usan el navegador y los buscadores)
  var PAGINAS = {
    home: [['', 'Fichas de ' + ANIMALES.length + ' animales, noticias, mapa de fósiles y una línea del tiempo de la Tierra.'], ['', 'Fiches de ' + ANIMALES.length + ' animaux, actualités, carte des fossiles et chronologie de la Terre.']],
    explorer: [['Explorador de animales', 'Fichas de animales prehistóricos y actuales: tamaño, dieta, época y curiosidades.'], ["Explorateur d'animaux", 'Fiches d\'animaux préhistoriques et actuels : taille, régime, époque et curiosités.']],
    landscapes: [['Paisajes antiguos', 'Ecosistemas del pasado, grandes extinciones y cómo ha cambiado cada lugar.'], ['Paysages anciens', 'Écosystèmes du passé, grandes extinctions et changements de chaque lieu.']],
    fossil: [['Ciencia de los fósiles', 'Cómo se forman los fósiles, cómo se encuentran y cómo se sabe su edad.'], ['Science des fossiles', 'Comment se forment les fossiles, comment on les trouve et comment on les date.']],
    gallery: [['Galería', 'Imágenes de animales prehistóricos, fósiles y ecosistemas.'], ['Galerie', "Images d'animaux préhistoriques, de fossiles et d'écosystèmes."]],
    news: [['Noticias', 'Descubrimientos recientes de paleontología, cada uno con su fuente.'], ['Actualités', 'Découvertes récentes en paléontologie, chacune avec sa source.']],
    books: [['Libros y recursos', 'Libros y webs para aprender más sobre paleontología.'], ['Livres et ressources', 'Livres et sites pour en apprendre plus sur la paléontologie.']],
    updates: [['Actualizaciones', 'Qué ha cambiado en la web.'], ['Mises à jour', 'Ce qui a changé sur le site.']],
    comparator: [['Comparador de tamaños', 'Compara el tamaño de dos animales con el de una persona.'], ['Comparateur de tailles', "Compare la taille de deux animaux avec celle d'une personne."]],
    timeline: [['Línea del tiempo', 'Los 17 períodos de la Tierra en un globo 3D.'], ['Chronologie', 'Les 17 périodes de la Terre sur un globe 3D.']],
    fossilmap: [['Mapa de fósiles', '50 yacimientos importantes en un mapa.'], ['Carte des fossiles', '50 sites importants sur une carte.']],
    arbol: [['Árbol de la vida', 'Cómo se relacionan entre sí todos los animales de la web.'], ['Arbre de la vie', 'Les liens de parenté entre tous les animaux du site.']],
    juegos: [['Juegos', 'Preguntas, parejas y retos sobre animales prehistóricos.'], ['Jeux', 'Questions, paires et défis sur les animaux préhistoriques.']],
    glosario: [['Glosario', 'Palabras de paleontología explicadas de forma sencilla.'], ['Glossaire', 'Des mots de paléontologie expliqués simplement.']]
  };
  // Elige el texto según el idioma: dos('Hola', 'Salut')
  window.dos = function (es, fr) { return getLang() === 'fr' ? fr : es; };
  function cabecera(page, root) {
    var p = PAGINAS[page], x = p && p[getLang() === 'fr' ? 1 : 0];
    document.documentElement.lang = getLang();
    if (x) {
      document.title = (x[0] ? x[0] + ' | ' : '') + "Edu's Prehistoric Explorer";
      var m = document.querySelector('meta[name="description"]') || document.head.appendChild(Object.assign(document.createElement('meta'), { name: 'description' }));
      m.content = x[1];
    }
    if (!document.querySelector('link[rel="icon"]')) document.head.appendChild(Object.assign(document.createElement('link'), { rel: 'icon', type: 'image/svg+xml', href: root + 'favicon.svg' }));
  }
  function label(k) { return EXTRA[k] ? EXTRA[k][getLang() === 'fr' ? 1 : 0] : t('nav_' + k); }
  window.chrome = function (page) {
    var root = page === 'home' || page === 'admin' ? '' : '../';
    cabecera(page, root);
    document.getElementById('nav').classList.remove('abierto');
    document.getElementById('nav').innerHTML =
      '<a class="nav-logo" href="' + root + 'index.html">' + ico('bone', 22) + '<span>Edu\'s Prehistoric Explorer</span></a>' +
      '<ul class="nav-links" id="nav-links">' + NAV.map(function (n) {
        return '<li><a href="' + root + n[0] + '/index.html" class="' + (n[0] === page ? 'activo' : '') + '" title="' + label(n[0]) + '">' + ico(n[1], 16) + '<span>' + label(n[0]) + '</span></a></li>';
      }).join('') + '</ul>' +
      '<div class="selector-idioma">' + ['es', 'fr'].map(function (l) {
        return '<button class="btn-idioma ' + (getLang() === l ? 'activo' : '') + '" lang="' + l + '" aria-label="' + (l === 'fr' ? 'Français' : 'Español') + '" aria-pressed="' + (getLang() === l) + '" onclick="setLang(\'' + l + '\')">' + l.toUpperCase() + '</button>';
      }).join('') + '</div>' +
      '<button class="btn-modo" id="btn-global" onclick="buscadorGlobal()" aria-label="' + dos('Buscar en toda la web', 'Rechercher sur tout le site') + '" title="' + dos('Buscar en toda la web (tecla /)', 'Rechercher sur tout le site (touche /)') + '">' + ico('search', 16) + '</button>' +
      '<button class="btn-modo" onclick="toggleModo()" aria-label="' + dos('Cambiar entre modo claro y oscuro', 'Changer entre mode clair et sombre') + '">' + ico(document.body.classList.contains('claro') ? 'moon' : 'sun', 16) + '</button>' +
      '<button class="btn-modo btn-menu" onclick="toggleMenu()" aria-label="' + (getLang() === 'fr' ? 'Menu' : 'Menú') + '" aria-expanded="false" aria-controls="nav-links">' + ico('menu', 18) + '</button>';
    var pie = document.getElementById('footer'); if (pie) pie.innerHTML = '<div class="footer-logo">' + ico('bone', 18) + 'Edu\'s Prehistoric Explorer</div><p>' + t('footer_copy') + '</p><p class="creditos">' + dos('Imágenes: Wikipedia y Wikimedia Commons. Iconos: Lucide.', 'Images : Wikipédia et Wikimedia Commons. Icônes : Lucide.') + '</p>';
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
  if (/mollusca/.test(c)) return 'shell';
  if (/lobopodia/.test(c)) return 'worm';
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
  var fr = window.FR_TABLAS && FR_TABLAS.nombres[a.id];   // también por el nombre en francés
  if (fr && coincide(consulta, fr[0])) return true;
  // Abreviatura científica: Tyrannosaurus rex -> "trex"
  var p = normalizar(a.cientifico).split(/\s+/), q = normalizar(consulta).replace(/[^a-z0-9]+/g, '');
  return p.length > 1 && q.length > 1 && (p[0][0] + p[1]).indexOf(q) === 0;
};

/* Medidas de un animal, para ordenar y comparar */
window.medidasDe = function (a) { return MEDIDAS[a.id] || a.medidas || null; };
function numeros(s) { return (String(s).match(/\d[\d.]*(?:,\d+)?/g) || []).map(function (n) { return parseFloat(n.replace(/\./g, '').replace(',', '.')); }); }
// Peso medio en kilos (o null si no se sabe)
window.pesoDe = function (a) { var n = numeros(a.peso).slice(0, 2); return n.length ? n.reduce(function (x, y) { return x + y; }) / n.length : null; };
// Cuándo apareció, en millones de años
window.edadDe = function (a) {
  if (/^Actual/.test(a.periodo)) return 0;
  if (/^Holoceno/.test(a.periodo)) return 0.001;
  var m = a.periodo.match(/(\d[\d.]*(?:,\d+)?)[^a-zA-Z]*(Ma|años)?/), resto = a.periodo.slice(m ? m.index : 0);
  if (!m) return 0;
  var ma = resto.indexOf('Ma'), an = resto.indexOf('años'), n = numeros(m[1])[0];
  return ma > -1 && (an < 0 || ma < an) ? n : n / 1e6;
};

/* Favoritos: se guardan solo en este navegador */
window.Favoritos = {
  lista: function () { try { return JSON.parse(localStorage.getItem('favoritos')) || []; } catch (e) { return []; } },
  tiene: function (id) { return this.lista().indexOf(id) > -1; },
  alternar: function (id) { var l = this.lista(), i = l.indexOf(id); if (i > -1) l.splice(i, 1); else l.push(id); localStorage.setItem('favoritos', JSON.stringify(l)); return i < 0; }
};

/* Aviso breve abajo de la pantalla */
window.aviso = function (txt) {
  var el = document.getElementById('aviso') || document.body.appendChild(Object.assign(document.createElement('div'), { id: 'aviso', role: 'status' }));
  el.textContent = txt; el.classList.add('visible');
  clearTimeout(el._t); el._t = setTimeout(function () { el.classList.remove('visible'); }, 2400);
};
window.compartir = function (titulo) {
  if (navigator.share && matchMedia('(pointer: coarse)').matches) return navigator.share({ title: titulo, url: location.href }).catch(function () {});
  navigator.clipboard.writeText(location.href).then(function () { aviso(dos('Enlace copiado', 'Lien copié')); }, function () { prompt(dos('Copia este enlace:', 'Copie ce lien :'), location.href); });
};

/* Buscador de toda la web: animales, yacimientos, noticias y libros. Se abre con la lupa del menú o con la tecla / */
(function () {
  var dlg;
  function raiz() { return /home|admin/.test(document.body.dataset.page || 'home') ? '' : '../'; }
  function buscar(q) {
    var r = raiz(), grupos = [
      [dos('Animales', 'Animaux'), ANIMALES.filter(function (a) { return coincideAnimal(a, q); }).map(function (a) { return [trAnimal(a).nombre, a.cientifico, r + 'explorer/index.html?id=' + a.id, iconoAnimal(a)]; })],
      [dos('Yacimientos', 'Sites fossiles'), YACIMIENTOS.filter(function (y) { var f = trYacimiento(y); return coincide(q, y.nombre) || coincide(q, f.nombre + ' · ' + f.pais); }).map(function (y) { y = trYacimiento(y); return [y.nombre, y.pais, r + 'fossilmap/index.html?id=' + y.id, 'map-pin']; })],
      [dos('Noticias', 'Actualités'), NOTICIAS.map(trNoticia).filter(function (n) { return coincide(q, n.titulo); }).map(function (n) { return [n.titulo, n.fecha, r + 'news/index.html?q=' + encodeURIComponent(n.titulo), 'newspaper']; })],
      [dos('Libros', 'Livres'), LIBROS_DATA.filter(function (l) { return coincide(q, l.titulo + ' · ' + l.autor); }).map(function (l) { return [l.titulo, getLang() === 'fr' ? trLibro(l).autor : l.autor, r + 'books/index.html?id=' + l.id, 'book-open']; })]
    ].filter(function (g) { return g[1].length; });
    if (!q.trim()) return '<p class="global-vacio">' + dos('Escribe el nombre de un animal, un lugar, una noticia o un libro.', "Écris le nom d'un animal, d'un lieu, d'une actualité ou d'un livre.") + '</p>';
    if (!grupos.length) return '<p class="global-vacio">' + dos('No hay nada con ese nombre.', 'Aucun résultat pour ce nom.') + '</p>';
    return grupos.map(function (g) {
      return '<h2>' + g[0] + ' (' + g[1].length + ')</h2>' + g[1].slice(0, 6).map(function (x) { return '<a href="' + x[2] + '">' + ico(x[3], 18) + '<span>' + x[0] + '<small>' + x[1] + '</small></span></a>'; }).join('');
    }).join('');
  }
  window.buscadorGlobal = function () {
    if (!dlg) {
      dlg = document.body.appendChild(document.createElement('dialog'));
      dlg.id = 'global';
      dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
      dlg.addEventListener('keydown', function (e) {
        e.stopPropagation();   // que las flechas no muevan la página de detrás
        var l = Array.from(dlg.querySelectorAll('input,a')), i = l.indexOf(document.activeElement);
        if (e.key === 'ArrowDown' && l[i + 1]) { e.preventDefault(); l[i + 1].focus(); }
        if (e.key === 'ArrowUp' && l[i - 1]) { e.preventDefault(); l[i - 1].focus(); }
        if (e.key === 'Enter' && document.activeElement.tagName === 'INPUT' && l[1]) l[1].click();
      });
    }
    dlg.setAttribute('aria-label', dos('Buscar en toda la web', 'Rechercher sur tout le site'));
    dlg.innerHTML = '<div class="global-caja"><div class="global-top"><input class="campo-texto" type="search" autocomplete="off" aria-label="' + dos('Buscar en toda la web', 'Rechercher sur tout le site') + '" placeholder="' + dos('Buscar en toda la web...', 'Rechercher sur tout le site...') + '"><button class="btn-modo" aria-label="' + dos('Cerrar', 'Fermer') + '">' + ico('x', 16) + '</button></div><div class="global-res" aria-live="polite"></div></div>';
    var inp = dlg.querySelector('input'), res = dlg.querySelector('.global-res');
    dlg.querySelector('button').onclick = function () { dlg.close(); };
    // Si el enlace lleva a la página en la que ya estamos, el navegador la recarga con lo elegido
    inp.oninput = function () { res.innerHTML = buscar(inp.value); };
    res.innerHTML = buscar('');
    toggleMenu(false);
    dlg.showModal(); inp.focus();
  };
  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && !e.ctrlKey && !e.metaKey && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) { e.preventDefault(); buscadorGlobal(); }
  });
})();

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
