/* Preguntas del juego: salen solas de las fichas de los animales. Lo usan la portada y la página de juegos. */
function mezclar(l) { l = l.slice(); for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = l[i]; l[i] = l[j]; l[j] = x; } return l; }
function azar(l) { return l[Math.floor(Math.random() * l.length)]; }
function animalPorId(id) { return ANIMALES.find(function (x) { return x.id === id; }); }
function mayorDe(a) { var m = /^Desconocid/.test(a.tamaño) ? null : medidasDe(a);   /* sin tamaño conocido no se pregunta */ return m ? Math.max(m.largo, m.alto) : 0; }
// Si la ficha solo dice hasta cuándo vivió, no se sabe cuándo apareció
function edadSegura(a) { return /hasta hace/.test(a.periodo) ? 0 : edadDe(a); }
// La descripción solo sirve de pregunta si no dice el nombre del animal
function descripcionSinNombre(a) {
  var t = trAnimal(a), d = normalizar(t.descripcion);
  return t.nombre.split(/[ ,]+/).concat(a.nombre.split(/[ ,]+/), a.cientifico.split(' ')).every(function (p) { return p.length < 5 || !d.includes(normalizar(p)); });
}
var TIPOS_QUIZ = {
  nombre: { sirve: function (a) { return a.significado; }, distinto: function (a, b) { return a.significado !== b.significado; } },
  grande: { sirve: mayorDe, distinto: function (a, b) { return mayorDe(a) > mayorDe(b) * 1.4; } },
  antiguo: { sirve: edadSegura, distinto: function (a, b) { return edadDe(a) > edadDe(b) * 1.3; } },
  descripcion: { sirve: descripcionSinNombre, distinto: function () { return true; } },
  foto: { sirve: function () { return true; }, distinto: function (a, b) { return iconoAnimal(a) === iconoAnimal(b); } }
};
// tipos: lista de tipos permitidos; usados: ids que no deben repetirse
function crearPregunta(tipos, usados) {
  for (;;) {
    var tipo = azar(tipos), T = TIPOS_QUIZ[tipo], a = azar(ANIMALES);
    if ((usados || []).indexOf(a.id) > -1 || !T.sirve(a)) continue;
    var otros = mezclar(ANIMALES.filter(function (b) { return b.id !== a.id && (tipo === 'descripcion' || T.sirve(b)) && T.distinto(a, b); })).slice(0, 3);
    if (otros.length === 3) return { tipo: tipo, id: a.id, ops: mezclar([a].concat(otros)).map(function (x) { return x.id; }) };
  }
}
function tituloPregunta(p) {
  var a = trAnimal(animalPorId(p.id));
  return {
    nombre: dos('¿Qué animal tiene un nombre que significa «' + a.significado + '»?', 'Quel animal a un nom qui signifie « ' + a.significado + ' » ?'),
    grande: dos('¿Cuál de estos animales era más grande?', 'Lequel de ces animaux était le plus grand ?'),
    antiguo: dos('¿Cuál de estos animales apareció antes?', 'Lequel de ces animaux est apparu en premier ?'),
    descripcion: dos('¿A qué animal describe este texto?', 'Quel animal ce texte décrit-il ?'),
    foto: dos('¿Qué animal es este?', 'Quel est cet animal ?')
  }[p.tipo];
}
function datoPregunta(p) {
  var a = trAnimal(animalPorId(p.id));
  return p.tipo === 'grande' ? a.tamaño : p.tipo === 'antiguo' ? a.periodo : a.cientifico;
}
// Pregunta completa en HTML. elegida: id pulsado o null; alPulsar y pie: código y texto de la página que la usa
function htmlPregunta(p, elegida, alPulsar, pie, raiz) {
  var ya = elegida !== null, a = trAnimal(animalPorId(p.id));
  return '<div class="quiz"><h3>' + tituloPregunta(p) + '</h3>' +
    (p.tipo === 'descripcion' ? '<p class="quiz-texto">' + a.descripcion + '</p>' : '') +
    (p.tipo === 'foto' ? '<div class="quiz-foto">' + media(a.wiki || a.cientifico, 'bone', '') + '</div><p class="quiz-texto">' + dos('Pista: ', 'Indice : ') + a.periodo + ' · ' + a.dieta + '</p>' : '') +
    '<div class="quiz-ops">' + p.ops.map(function (id) {
      return '<button class="quiz-op' + (ya && id === p.id ? ' bien' : ya && id === elegida ? ' mal' : '') + '"' + (ya ? ' disabled' : '') + ' onclick="' + alPulsar + '(' + id + ')">' + trAnimal(animalPorId(id)).nombre + '</button>';
    }).join('') + '</div><div class="quiz-pie" aria-live="polite">' +
    (ya ? '<span>' + (elegida === p.id ? dos('¡Correcto! ', 'Exact ! ') : dos('No. Era ', "Non. C'était ")) + '<a href="' + raiz + 'explorer/index.html?id=' + a.id + '">' + a.nombre + '</a> (' + datoPregunta(p) + ')</span>' : '') + pie + '</div></div>';
}
