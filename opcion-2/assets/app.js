/* NEO · área de empresa y área de clientes (PRUEBA).
   Todo se guarda en ESTE navegador (localStorage): sirve para ver y tocar cómo funcionará, no es todavía el sistema real.
   Lo que el dueño apunta en el área de empresa (avance, fotos, incidencias, avisos) es lo que ve el cliente en la suya. */
(function () {
  'use strict';
  var d = document, SRC = (d.currentScript || {}).src || '', BASE = SRC.replace(/[^/]*$/, ''), IMG = BASE + '../../assets/img/', K = 'neo-app-2';
  var GENTE = ['José', 'René', 'Oscar', 'Javi', 'Luis', 'Andrés', 'Miguel', 'Dani'];
  function iso(x) { x = x || new Date(); return x.getFullYear() + '-' + ('0' + (x.getMonth() + 1)).slice(-2) + '-' + ('0' + x.getDate()).slice(-2); }
  function semilla() {
    return { obras: [
      { id: 'carmen', nombre: 'Baño de Carmen', cliente: 'Carmen', tipo: 'Cambio de bañera por ducha', lugar: 'Leganés', inicio: '2026-12-14', presupuesto: 4800,
        partidas: [['Demolición y retirada', 100], ['Fontanería y electricidad', 100], ['Alicatado y suelo', 60], ['Sanitarios y mampara', 0], ['Remates y limpieza', 0]],
        gastos: [{ f: '2026-12-14', c: 'Contenedor de escombros', e: 180 }, { f: '2026-12-16', c: 'Fontanería: tubo y llaves', e: 236.4 }, { f: '2026-12-17', c: 'Azulejo 20×60, 18 m²', e: 412 }],
        personal: { '2026-12-18': ['José', 'René'] }, huchas: [{ f: '2026-12-14', h: 1, e: 1500 }, { f: '2026-12-17', h: 2, e: 500 }],
        fotos: [{ f: '2026-12-18', s: 'par-28-despues.jpg', p: 'Plato y mampara colocados' }, { f: '2026-12-18', s: 'par-24-despues.jpg', p: 'Alicatado terminado' }, { f: '2026-12-16', s: 'par-28-antes.jpg', p: 'Antes de quitar la bañera' }, { f: '2026-12-16', s: 'par-24-antes.jpg', p: 'Pared saneada' }, { f: '2026-12-14', s: 'par-01-antes.jpg', p: 'Así estaba el primer día' }],
        inci: [{ f: '2026-12-16', e: 'Resuelta', t: 'Bajante vieja detrás de la bañera', x: 'Al quitar la bañera apareció una bajante antigua en mal estado. La cambiamos el mismo día.', c: 'No cambia el presupuesto', s: 'par-24-antes.jpg' }],
        avisos: [{ f: '2026-12-18', q: 'José', t: 'El lunes 21 llega el azulejo que elegiste. Ese día no habrá agua en el baño de 9 a 13 h.' }, { f: '2026-12-14', q: 'NEO', t: 'Empezamos. Protegido el pasillo y avisados los vecinos.' }] },
      { id: 'ines', nombre: 'Cocina de Inés', cliente: 'Inés', tipo: 'Cocina abierta al comedor', lugar: 'Boadilla del Monte', inicio: '2026-12-09', presupuesto: 14200,
        partidas: [['Demolición', 100], ['Instalaciones', 100], ['Albañilería y suelo', 80], ['Muebles y encimera', 30], ['Electrodomésticos y remates', 0]],
        gastos: [{ f: '2026-12-09', c: 'Contenedor y sacas', e: 240 }, { f: '2026-12-11', c: 'Electricidad: cuadro y cable', e: 618.5 }, { f: '2026-12-15', c: 'Suelo porcelánico', e: 1320 }, { f: '2026-12-17', c: 'Señal de muebles de cocina', e: 2100 }],
        personal: { '2026-12-18': ['Oscar', 'Javi', 'Luis'] }, huchas: [{ f: '2026-12-09', h: 1, e: 5000 }, { f: '2026-12-16', h: 1, e: 3000 }, { f: '2026-12-16', h: 2, e: 1000 }],
        fotos: [{ f: '2026-12-17', s: 'par-16-despues.jpg', p: 'La barra ya montada' }, { f: '2026-12-09', s: 'par-16-antes.jpg', p: 'El primer día' }], inci: [],
        avisos: [{ f: '2026-12-17', q: 'Oscar', t: 'La encimera se mide el jueves. Necesitamos que alguien esté en casa por la mañana.' }] },
      { id: 'portal', nombre: 'Portal de la calle Olmo', cliente: 'Comunidad Olmo 12', tipo: 'Portal sin escalones', lugar: 'Madrid', inicio: '2026-12-01', presupuesto: 9600,
        partidas: [['Demolición de escalones', 100], ['Rampa y solado', 100], ['Buzones y barandilla', 100], ['Pintura y luz', 90]],
        gastos: [{ f: '2026-12-02', c: 'Solado y cemento', e: 890 }, { f: '2026-12-10', c: 'Buzones (12)', e: 540 }, { f: '2026-12-12', c: 'Barandilla de acero', e: 760 }],
        personal: { '2026-12-18': ['Andrés'] }, huchas: [{ f: '2026-12-01', h: 1, e: 4800 }, { f: '2026-12-15', h: 1, e: 2400 }],
        fotos: [{ f: '2026-12-15', s: 'par-38-despues.jpg', p: 'Rampa, buzones y barandilla' }, { f: '2026-12-01', s: 'par-38-antes.jpg', p: 'Antes de empezar' }], inci: [],
        avisos: [{ f: '2026-12-15', q: 'Andrés', t: 'Queda el último repaso de pintura. El portal ya se puede usar con normalidad.' }] }
    ] };
  }
  function lee() { try { var x = JSON.parse(localStorage.getItem(K)); if (x && x.obras) return x; } catch (e) {} return semilla(); }
  function guarda(x) { try { localStorage.setItem(K, JSON.stringify(x)); return true; } catch (e) { alert('No cabe más en este navegador de prueba. Borra alguna foto.'); return false; } }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function eur(n) { return (Math.round(n * 100) / 100).toLocaleString('es-ES', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }) + ' €'; }
  function src(s) { return /^data:/.test(s) ? s : IMG + s; }
  var DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'], MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  function fecha(f, largo) { var p = f.split('-'), x = new Date(+p[0], +p[1] - 1, +p[2]); return DIAS[x.getDay()] + ' ' + x.getDate() + ' de ' + MESES[x.getMonth()] + (largo ? ' de ' + x.getFullYear() : ''); }
  function suma(a, f) { return a.reduce(function (t, x) { return t + (f ? f(x) : x); }, 0); }
  function avance(o) { return Math.round(suma(o.partidas, function (p) { return p[1]; }) / o.partidas.length); }
  function achica(file, hecho) {   // las fotos se reducen antes de guardarlas
    var r = new FileReader(); r.onload = function () { var i = new Image(); i.onload = function () {
      var m = 900, k = Math.min(1, m / Math.max(i.width, i.height)), c = d.createElement('canvas'); c.width = i.width * k; c.height = i.height * k;
      c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); hecho(c.toDataURL('image/jpeg', .72)); }; i.src = r.result; }; r.readAsDataURL(file);
  }
  var CAMP = '<svg class="campana" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22a2.5 2.5 0 0 0 2.45-2h-4.9A2.5 2.5 0 0 0 12 22Zm7-6V11a7 7 0 0 0-5.5-6.840V3.5a1.5 1.5 0 0 0-3 0v.66A7 7 0 0 0 5 11v5l-2 2v1h18v-1Z"/></svg>';

  /* ---------------- área de clientes: pinta la obra tal como la lleva la empresa ---------------- */
  function pintaCliente(caja, o, todas) {
    var dias = {}; o.fotos.forEach(function (f) { (dias[f.f] = dias[f.f] || []).push(f); });
    var orden = Object.keys(dias).sort().reverse(), h = '';
    h += '<p class="mono cli-ej">Ejemplo · obra de muestra</p>';
    if (todas.length > 1) h += '<p class="cli-nota cli-quien">Ver como: ' + todas.map(function (x) { return '<button type="button" data-ver="' + x.id + '"' + (x.id === o.id ? ' aria-current="true"' : '') + '>' + esc(x.cliente) + '</button>'; }).join('') + '</p>';
    h += '<h2 class="xl">Hola, ' + esc(o.cliente) + '<span class="acc">.</span></h2><p class="cli-nota">' + esc(o.nombre) + ' · ' + esc(o.tipo) + ' · ' + esc(o.lugar) + '</p><p class="cli-nota"><b>Empezamos el ' + fecha(o.inicio, 1).toLowerCase() + '.</b></p>';
    h += '<div class="cab mono"><span>En qué punto está</span><span>' + avance(o) + ' % de la obra</span></div><ul class="cli-fases">' + o.partidas.map(function (p) {
      return '<li class="' + (p[1] >= 100 ? 'hecha' : p[1] ? 'curso' : '') + '"><div><span>' + esc(p[0]) + '</span><b>' + p[1] + ' %</b></div><div class="barra-total"><i style="width:' + p[1] + '%"></i></div></li>'; }).join('') + '</ul>';
    h += '<div class="cab mono"><span>Incidencias</span><span>' + o.inci.length + '</span></div><div class="cli-incis">' + (o.inci.length ? o.inci.map(function (i) {
      return '<article class="cli-inci">' + (i.s ? '<img src="' + src(i.s) + '" alt="">' : '<span></span>') + '<div><span class="mono">' + fecha(i.f) + ' · <b>' + esc(i.e) + '</b></span><h3>' + esc(i.t) + '</h3><p>' + esc(i.x) + '</p>' + (i.c ? '<p class="cli-ok">' + esc(i.c) + '</p>' : '') + '</div></article>'; }).join('') : '<p class="cli-nota">Ninguna. Todo va según lo previsto.</p>') + '</div>';
    h += '<div class="cab mono"><span>Fotos de la obra</span><span>Por días</span></div><div class="cli-tira" data-tira><div class="cli-dias">' + orden.map(function (f, k) {
      return '<article class="cli-dia"><header><b>' + fecha(f) + '</b><span class="mono' + (k ? '' : ' nuevo') + '">' + (k ? '' : CAMP + 'Fotos nuevas · ') + dias[f].length + (dias[f].length > 1 ? ' fotos' : ' foto') + '</span></header><div class="cli-fotos">' +
        dias[f].map(function (x) { return '<figure><img src="' + src(x.s) + '" alt="" loading="lazy"><figcaption class="mono">' + esc(x.p) + '</figcaption></figure>'; }).join('') + '</div></article>'; }).join('') + '</div><div class="bolas" aria-hidden="true"></div></div>';
    h += '<div class="cab mono"><span>Avisos relevantes</span><span>' + o.avisos.length + '</span></div><div class="cli-notas">' + o.avisos.map(function (a) { return '<div><span class="mono">' + fecha(a.f) + ' · ' + esc(a.q) + '</span><p>' + esc(a.t) + '</p></div>'; }).join('') + '</div>';
    caja.innerHTML = h; tira(caja.querySelector('[data-tira]'));
  }
  function tira(c) {   // bolitas (ahora «+») de la tira por días
    if (!c) return; var p = c.firstElementChild, b = c.querySelector('.bolas');
    function monta() { var n = Math.max(1, Math.round(p.scrollWidth / p.clientWidth)); b.innerHTML = ''; if (n < 2) return;
      for (var i = 0; i < n; i++) { var x = d.createElement('button'); x.type = 'button'; x.dataset.k = i; b.appendChild(x); } marca(); }
    function marca() { var k = Math.round(p.scrollLeft / p.clientWidth); [].forEach.call(b.children, function (x, i) { x.setAttribute('aria-current', i === k ? 'true' : 'false'); }); }
    b.onclick = function (e) { var x = e.target.closest('button'); if (x) p.scrollTo({ left: x.dataset.k * p.clientWidth, behavior: 'smooth' }); };
    p.addEventListener('scroll', marca, { passive: true }); setTimeout(monta, 60); window.addEventListener('resize', monta);
  }
  var cli = d.querySelector('[data-cli-obra]');
  if (cli) {
    var pinta = function (id) { var D = lee(), o = D.obras.filter(function (x) { return x.id === id; })[0] || D.obras[0]; pintaCliente(cli, o, D.obras); };
    var q = (location.search.match(/[?&]obra=([\w-]+)/) || [])[1];
    pinta(q); cli.addEventListener('click', function (e) { var b = e.target.closest('[data-ver]'); if (b) pinta(b.dataset.ver); });
    if (q) { var pu = d.querySelector('[data-cli]'); [].forEach.call(pu.querySelectorAll('[data-cli-paso]'), function (p) { p.hidden = p.getAttribute('data-cli-paso') !== '2'; }); setTimeout(function () { window.dispatchEvent(new Event('resize')); }, 80); }
  }

  /* ---------------- área de empresa ---------------- */
  var emp = d.querySelector('[data-emp]'); if (!emp) return;
  var D = lee(), abierta = null, HOY = iso();
  function dentro() { try { return sessionStorage.getItem('neo-emp') === '1'; } catch (e) { return false; } }
  function entra() {
    emp.innerHTML = '<h2 class="xl">Entra en tu empresa.</h2><form class="emp-f" data-entra><label>Correo<input name="correo" type="email" value="marcos@neocontigo.es" autocomplete="username"></label><label>Clave<input name="clave" type="password" autocomplete="current-password"></label>' +
      '<p class="arranca"><button class="btn" type="submit">Entrar</button></p><p class="cli-nota" data-aviso><b>Área de prueba.</b> La clave de prueba es <b>contigo</b>. Lo que apuntes se guarda solo en este móvil.</p></form>';
  }
  function tarjeta(o) {
    var g = suma(o.gastos, function (x) { return x.e; }), c = suma(o.huchas, function (x) { return x.e; }), hoy = (o.personal[HOY] || []);
    return '<button type="button" class="emp-obra" data-abre="' + o.id + '"><b>' + esc(o.nombre) + '</b><span class="mono">' + esc(o.lugar) + ' · ' + avance(o) + ' %</span><div class="barra-total"><i style="width:' + avance(o) + '%"></i></div>' +
      '<dl><div><dt>Gastado</dt><dd>' + eur(g) + '</dd></div><div><dt>Cobrado</dt><dd>' + eur(c) + '</dd></div><div><dt>Falta por cobrar</dt><dd>' + eur(o.presupuesto - c) + '</dd></div><div><dt>Hoy</dt><dd>' + (hoy.length ? esc(hoy.join(', ')) : 'Nadie') + '</dd></div></dl></button>';
  }
  function lista() {
    var G = suma(D.obras, function (o) { return suma(o.gastos, function (x) { return x.e; }); }), C = suma(D.obras, function (o) { return suma(o.huchas, function (x) { return x.e; }); }), P = suma(D.obras, function (o) { return o.presupuesto; });
    emp.innerHTML = '<p class="mono cli-ej">Área de prueba · datos de ejemplo</p><h2 class="xl">Hola, Marcos<span class="acc">.</span></h2><p class="cli-nota">' + fecha(HOY, 1) + ' · ' + D.obras.length + ' obras en marcha</p>' +
      '<dl class="emp-tot"><div><dt>Gastado</dt><dd>' + eur(G) + '</dd></div><div><dt>Cobrado</dt><dd>' + eur(C) + '</dd></div><div><dt>Falta por cobrar</dt><dd>' + eur(P - C) + '</dd></div></dl>' +
      '<div class="cab mono"><span>Tus obras</span><span>Toca una para apuntar</span></div><div class="emp-obras">' + D.obras.map(tarjeta).join('') + '</div>' +
      '<p class="arranca"><button type="button" class="btn line" data-reinicia>Volver a los datos de ejemplo</button><button type="button" class="btn line" data-sal>Salir</button></p>';
  }
  function fila(f, t, e, k, que) { return '<li><span class="mono">' + fecha(f) + '</span><span>' + t + '</span>' + (e != null ? '<b>' + eur(e) + '</b>' : '') + '<button type="button" data-quita="' + que + ':' + k + '" aria-label="Quitar">−</button></li>'; }
  function obra(id) {
    var o = D.obras.filter(function (x) { return x.id === id; })[0]; if (!o) return lista(); abierta = id;
    var g = suma(o.gastos, function (x) { return x.e; }), h1 = suma(o.huchas, function (x) { return x.h === 1 ? x.e : 0; }), h2 = suma(o.huchas, function (x) { return x.h === 2 ? x.e : 0; }), hoy = o.personal[HOY] || [];
    emp.innerHTML = '<p class="arranca"><button type="button" class="btn line" data-lista>‹ Todas las obras</button><a class="btn cli" href="../clientes/?obra=' + o.id + '" target="_blank" rel="noopener">Ver como lo ve el cliente</a></p>' +
      '<h2 class="xl">' + esc(o.nombre) + '<span class="acc">.</span></h2><p class="cli-nota">' + esc(o.cliente) + ' · ' + esc(o.tipo) + ' · ' + esc(o.lugar) + ' · presupuesto ' + eur(o.presupuesto) + '</p>' +
      '<div class="cab mono"><span>1 · Gastos</span><span>' + eur(g) + '</span></div><ul class="emp-l">' + o.gastos.map(function (x, k) { return fila(x.f, (x.s ? '<img src="' + src(x.s) + '" alt="">' : '') + esc(x.c), x.e, k, 'gastos'); }).join('') + '</ul>' +
      '<form class="emp-f" data-mas="gastos"><label>Factura, tique o albarán<input name="c" placeholder="Qué es"></label><label>Importe<input name="e" inputmode="decimal" placeholder="0,00"></label><label class="sube"><input type="file" name="s" accept="image/*" capture="environment"><span>Escanear con la cámara</span></label><button class="btn" type="submit">Apuntar gasto</button></form>' +
      '<p class="cli-nota">La foto de cada factura irá a tu Drive, en la carpeta de esta obra. <b>En la prueba se queda en el móvil.</b></p>' +
      '<div class="cab mono"><span>2 · Personal de hoy</span><span>' + hoy.length + ' en esta obra</span></div><p class="emp-gente">' + GENTE.map(function (n) { return '<button type="button" data-gente="' + n + '" aria-pressed="' + (hoy.indexOf(n) >= 0) + '">' + n + '</button>'; }).join('') + '</p>' +
      '<div class="cab mono"><span>3 · Dinero recibido</span><span>' + eur(h1 + h2) + ' de ' + eur(o.presupuesto) + '</span></div><dl class="emp-tot"><div><dt>Hucha 1</dt><dd>' + eur(h1) + '</dd></div><div><dt>Hucha 2</dt><dd>' + eur(h2) + '</dd></div><div><dt>Falta por cobrar</dt><dd>' + eur(o.presupuesto - h1 - h2) + '</dd></div></dl>' +
      '<ul class="emp-l">' + o.huchas.map(function (x, k) { return fila(x.f, 'Hucha ' + x.h, x.e, k, 'huchas'); }).join('') + '</ul>' +
      '<form class="emp-f" data-mas="huchas"><label>Hucha<select name="h"><option value="1">Hucha 1</option><option value="2">Hucha 2</option></select></label><label>Importe<input name="e" inputmode="decimal" placeholder="0,00"></label><button class="btn" type="submit">Apuntar cobro</button></form>' +
      '<div class="cab mono"><span>4 · Lo que ve el cliente</span><span>' + avance(o) + ' % de la obra</span></div><ul class="emp-av">' + o.partidas.map(function (p, k) { return '<li><label><span>' + esc(p[0]) + '</span><b>' + p[1] + ' %</b><input type="range" min="0" max="100" step="10" value="' + p[1] + '" data-part="' + k + '"></label></li>'; }).join('') + '</ul>' +
      '<p class="eti mono">Fotos</p><ul class="emp-l fotos">' + o.fotos.map(function (x, k) { return fila(x.f, '<img src="' + src(x.s) + '" alt="">' + esc(x.p), null, k, 'fotos'); }).join('') + '</ul>' +
      '<form class="emp-f" data-mas="fotos"><label class="sube"><input type="file" name="s" accept="image/*"><span>Foto de la obra</span></label><label>Pie de foto<input name="p" placeholder="Qué se ve"></label><button class="btn" type="submit">Subir foto</button></form>' +
      '<p class="eti mono">Incidencias</p><ul class="emp-l">' + o.inci.map(function (x, k) { return fila(x.f, '<b>' + esc(x.e) + '</b> · ' + esc(x.t), null, k, 'inci'); }).join('') + '</ul>' +
      '<form class="emp-f" data-mas="inci"><label>Qué ha pasado<input name="t" placeholder="Título"></label><label>Explicación<input name="x" placeholder="Qué hacemos"></label><label>Estado<select name="e"><option>Abierta</option><option>Resuelta</option></select></label><label>Presupuesto<select name="c"><option>No cambia el presupuesto</option><option>Cambia el presupuesto: te llamamos</option></select></label><label class="sube"><input type="file" name="s" accept="image/*"><span>Foto</span></label><button class="btn" type="submit">Añadir incidencia</button></form>' +
      '<p class="eti mono">Avisos relevantes</p><ul class="emp-l">' + o.avisos.map(function (x, k) { return fila(x.f, esc(x.q) + ': ' + esc(x.t), null, k, 'avisos'); }).join('') + '</ul>' +
      '<form class="emp-f" data-mas="avisos"><label>Aviso al cliente<input name="t" placeholder="Lo que quieres contarle"></label><button class="btn" type="submit">Enviar aviso</button></form>';
  }
  function repinta() { guarda(D); abierta ? obra(abierta) : lista(); }
  function num(t) { return parseFloat(String(t).replace(/\./g, '').replace(',', '.')) || 0; }
  emp.addEventListener('submit', function (e) {
    e.preventDefault(); var f = e.target, v = function (x) { return f.elements[x] ? (f.elements[x].value || '').trim() : ''; };
    if (f.hasAttribute('data-entra')) {
      if (v('correo').toLowerCase() === 'marcos@neocontigo.es' && v('clave') === 'contigo') { try { sessionStorage.setItem('neo-emp', '1'); } catch (x) {} lista(); }
      else f.querySelector('[data-aviso]').innerHTML = '<b>No coincide.</b> En la prueba: marcos@neocontigo.es y la clave <b>contigo</b>.';
      return;
    }
    var que = f.getAttribute('data-mas'), o = D.obras.filter(function (x) { return x.id === abierta; })[0], file = f.elements.s && f.elements.s.files[0];
    function mete(s) {
      if (que === 'gastos') { if (!v('c') || !num(v('e'))) return; o.gastos.push({ f: HOY, c: v('c'), e: num(v('e')), s: s }); }
      if (que === 'huchas') { if (!num(v('e'))) return; o.huchas.push({ f: HOY, h: +v('h'), e: num(v('e')) }); }
      if (que === 'fotos') { if (!s) return; o.fotos.unshift({ f: HOY, s: s, p: v('p') || 'Hoy' }); }
      if (que === 'inci') { if (!v('t')) return; o.inci.unshift({ f: HOY, e: v('e'), t: v('t'), x: v('x'), c: v('c'), s: s }); }
      if (que === 'avisos') { if (!v('t')) return; o.avisos.unshift({ f: HOY, q: 'Marcos', t: v('t') }); }
      repinta();
    }
    file ? achica(file, mete) : mete('');
  });
  emp.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; var o = D.obras.filter(function (x) { return x.id === abierta; })[0];
    if (b.dataset.abre) { obra(b.dataset.abre); emp.scrollIntoView(); }
    else if (b.hasAttribute('data-lista')) { abierta = null; lista(); emp.scrollIntoView(); }
    else if (b.hasAttribute('data-sal')) { try { sessionStorage.removeItem('neo-emp'); } catch (x) {} entra(); }
    else if (b.hasAttribute('data-reinicia')) { if (confirm('Se borra lo que hayas apuntado en la prueba y vuelven los datos de ejemplo.')) { D = semilla(); repinta(); } }
    else if (b.dataset.gente) { var a = o.personal[HOY] = o.personal[HOY] || [], k = a.indexOf(b.dataset.gente); k < 0 ? a.push(b.dataset.gente) : a.splice(k, 1); repinta(); }
    else if (b.dataset.quita) { var q = b.dataset.quita.split(':'); o[q[0]].splice(+q[1], 1); repinta(); }
  });
  emp.addEventListener('change', function (e) {
    var r = e.target; if (r.dataset.part == null) { var s = r.closest('.sube'); if (s && r.files[0]) s.querySelector('span').textContent = 'Foto elegida ✓'; return; }
    var o = D.obras.filter(function (x) { return x.id === abierta; })[0]; o.partidas[+r.dataset.part][1] = +r.value; repinta();
  });
  dentro() ? lista() : entra();
})();
