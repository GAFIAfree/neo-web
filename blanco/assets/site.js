/* NEO · interacción. Sin librerías. */
(function () {
  // EN_PRUEBAS = true: ni el formulario ni WhatsApp envían nada (versión provisional).
  var EN_PRUEBAS = false;   // 19/12: llamar y WhatsApp ya funcionan (con el número de pruebas) para poder probarlo todo
  var NPARES = 40;
  // mismos nombres que NOMBRES en build.py
  var NOMBRES = { 1: 'Reforma de baño', 2: 'Reforma de cocina', 3: 'Salón comedor', 4: 'Baño con bañera exenta', 5: 'Portal de comunidad', 6: 'Fachada de adosado', 7: 'Porche y exterior', 8: 'Jardín con piscina', 9: 'Salón en madera', 10: 'Baño con ducha azul', 11: 'Salón con chimenea', 12: 'Escalera de comunidad', 13: 'Solo los muebles de la cocina', 14: 'Habitación: pintura y papel', 15: 'Salón con pared azul', 16: 'Cocina abierta al comedor', 17: 'Porche con cocina de exterior', 18: 'Salón abierto al jardín', 19: 'Salón de doble altura', 20: 'Baño convertido en spa', 21: 'Salón con cocina y color', 22: 'Cocina con isla', 23: 'Gotera en el techo', 24: 'Azulejos del baño', 25: 'Imperial 295', 26: 'Ibiza 72', 27: 'Plaza Mayor', 28: 'Bañera por ducha', 29: 'Suelo del pasillo', 30: 'Puerta de entrada', 31: 'Chalet convertido en loft', 32: 'Salón con vigas de madera', 33: 'Casa nueva en la parcela', 34: 'Ventana de la habitación', 35: 'Suelo de la terraza', 36: 'Dormitorio principal', 37: 'Habitación de Nico', 38: 'Portal sin escalones', 39: 'Patio de comunidad', 40: 'Patio trasero con jardín' };
  // qué pidió el cliente y qué hicimos, foto a foto (se lee en la foto ampliada)
  var DESC = {
    1: '<b>Carmen</b> <em>quería entrar y salir de la ducha sin miedo.</em> Lleva cuarenta años en esa casa y no pensaba irse. Fuera la bañera: ducha a ras de suelo y fontanería nueva.',
    2: '<em>Desayunar mirando por la ventana.</em> Eso pedían <b>Lucía y Dani</b>; la abuela de Dani vivió toda la vida en el piso de enfrente. Cocina entera, con una barra justo ahí.',
    3: '<em>Llegar a casa y notarlo.</em> <b>Marta</b> trabaja de noche y el salón es su rato de calma. Suelo de madera, un mueble de pared a pared y luz para cada rincón.',
    4: '<b>Tenían jardín</b> <em>y un baño que le daba la espalda.</em> Querían bañarse viéndolo, y que los nietos cupieran en la bañera. Abrimos un ventanal: bañera exenta y ducha de obra.',
    5: '<b>Los vecinos</b> <em>votaron que el portal fuera accesible y que diera gusto llegar.</em> La primera en estrenar la rampa fue la vecina del segundo, con su carro de la compra.',
    6: 'Era la casa de los veranos de su infancia. <b>José y Elisa</b> <em>la heredaron y quisieron empezar por lo que se ve desde la calle.</em> Fachada saneada, aislada y con ventanas nuevas.',
    7: 'Los domingos se juntan doce a la mesa. <b>Antonio</b> <em>quería comer fuera todo el año.</em> Restauramos la madera y el ladrillo, cambiamos el suelo y rehicimos la barbacoa.',
    8: '<b>Los niños</b> <em>la pedían cada verano.</em> Pero no había presupuesto. Cuando compararon con el nuestro, sí lo hubo ;) Vaso y depuración nuevos, y suelo para estar alrededor.',
    9: '<b>Pablo</b> <em>quería vivir en el piso de su abuela.</em> Nos pidió salvar el suelo en espiga, y lo salvamos. Pared panelada en madera y luz nueva. También le asesoramos con los muebles: de eso no entendía, nos dijo. Es escritor.',
    10: 'El baño funcionaba, pero no decía nada. <b>Paqui</b> <em>quería carácter.</em> Eligió el azul ella, a la primera. Ducha, suelo de madera y un hueco para las toallas.',
    11: '<b>La chimenea</b> <em>no se tocaba: era lo único que les gustaba.</em> Todo lo demás, fuera. La revestimos en piedra clara y abrimos el salón. Ya la encienden en octubre.',
    12: '<b>La comunidad</b> <em>solo quería arreglar la escalera, y solo hicimos eso.</em> Peldaños, zócalo y pasamanos de madera. Sin derramas de susto.',
    13: '<em>Ni obra, ni polvo, ni quedarse sin cocina.</em> <b>Rosa</b> cocina a diario para sus nietos. Dejamos azulejo y suelo; cambiamos muebles, encimera y grifo.',
    14: '<b>Nuria</b> <em>quería estrenar habitación sin cambiar de muebles.</em> La cama era la de sus padres. En un fin de semana: paredes reparadas, pintura y papel en el cabecero.',
    15: 'Dudaron hasta el último día. <b>Javi y Ana</b> <em>se atrevieron con una pared azul</em> y ahora es su rincón favorito. Suelo, pintura y nuestro consejo para elegir los muebles.',
    16: '<em>De pie, a oscuras y con la bombona a la vista:</em> así desayunaba <b>Inés</b>. Quería luz y una barra para sus dos hijos antes del cole. Abrimos el paso al comedor: barra de madera, muebles nuevos y placa.',
    17: 'El porche era el trastero de la casa. <b>Ramón</b> <em>quería cenar fuera con los amigos sin sacar nada de dentro.</em> Estructura nueva, tarima, cocina de exterior y un jardín que ya da gusto pisar.',
    18: '<em>Ver a los niños en el jardín desde la cocina.</em> Con eso llegaron <b>Elena y Rubén</b>, y con un salón que miraba hacia dentro. Tiramos el tabique, suelo continuo y un mueble a medida.',
    19: 'Una altura preciosa que nadie miraba. Era la casa de los abuelos de <b>Teresa</b>, en el pueblo, <em>y la quería tal cual, pero viva.</em> Dejamos las vigas y la piedra; escalera nueva, ventanales y la chimenea en negro.',
    20: 'Enorme, oscuro y de otra época. <b>Alberto</b> <em>quería un baño para quedarse, no para pasar.</em> Conservamos el mármol y el techo; lo demás es nuevo: pileta, ducha y luz.',
    21: '<b>Irene</b> <em>decía que su piso era correcto, pero sin alma.</em> Le gusta cocinar con gente alrededor. Abrimos la cocina con barra, madera y una pared entera para sus cuadros.',
    22: '<em>Cocinar viendo el salón y a los invitados.</em> <b>Miguel y Laura</b> lo hacían en un pasillo con puertas, lejos de todo. Fuera puertas y tabique: isla, madera oscura y un solo suelo hasta la terraza.',
    23: 'Volvía cada invierno, justo encima de la cama. <b>Pilar</b> <em>ya no se fiaba de su techo.</em> Encontramos por dónde entraba el agua, saneamos el yeso y pintamos. Un día, y el dormitorio como si nada.',
    24: 'Los azulejos se caían y había quedado un hueco en la pared. <b>Fernando</b> <em>solo quería arreglar eso, y solo hicimos eso.</em> Saneamos el paño, alicatamos y cambiamos el mueble.',
    25: '<em>74 m² de los de antes: papel pintado, pasillo y cocina cerrada.</em> Reforma integral con proyecto propio: gran cocina con comedor, dos dormitorios y dos baños.',
    26: '<em>118 m² en una séptima planta, compartimentados y a oscuras.</em> Reforma integral con proyecto propio: salón, comedor y cocina en un solo espacio, tres dormitorios y dos baños.',
    27: '<em>57 m² en un quinto de la calle Toledo, junto a la Plaza Mayor, con goteras y la madera tapada.</em> Reforma integral con proyecto propio: vigas y ladrillo a la vista, y un dormitorio que se esconde tras una cortina.',
    28: 'Nos llamó su hija un lunes. <b>Manolo</b> <em>tiene 82 años y la bañera ya era un peligro.</em> Plato de ducha a ras, mampara y un asidero. Mismos azulejos, dos días de obra.',
    29: '<em>Un tropezón cada mañana.</em> El parqué del pasillo de <b>Cristina</b> estaba levantado y las paredes, rozadas. Tarima nueva, rodapié blanco y una mano de pintura. Las puertas, las mismas.',
    30: 'La puerta estaba descolgada y la cerradura no cerraba. <b>Julia</b> <em>ya no dormía tranquila.</em> Puerta de seguridad nueva y la tapa del contador en su sitio. Una mañana.',
    31: '<b>Hugo y Bea</b> <em>tenían un chalet cómodo, simplón… como todos.</em> Él colecciona libros; ella quería espacio y carácter. Abrimos la doble altura: altillo con biblioteca, escalera de hierro y madera, hormigón visto y cocina negra al fondo.',
    32: '<em>Debajo de tanto estampado había unas vigas preciosas.</em> <b>Mercedes</b> no quería otra casa, solo ver mejor la suya. Paredes claras, tarima, chimenea nueva en negro y cortinas ligeras.',
    33: 'Una parcela con una encina en medio. <b>Raúl y Noelia</b> <em>la compraron y no quisieron cortarla.</em> Hicimos la casa alrededor del árbol: dos plantas, madera y blanco, y el jardín ya plantado.',
    34: 'La ventana no cerraba, la persiana estaba rota y entraba agua. <b>Amparo</b> <em>pasaba frío en su propia habitación.</em> Ventana nueva que cierra y aísla, y la pared saneada y pintada. Un día.',
    35: 'Baldosas sueltas y un charco cada vez que llovía. <b>Luis</b> <em>había dejado de salir a su terraza.</em> Impermeabilizamos, dimos pendiente y pusimos suelo nuevo. Ya desayuna fuera.',
    36: 'Treinta años con el mismo papel pintado. <b>Charo y Emilio</b> <em>querían un dormitorio para descansar de verdad.</em> Armario de suelo a techo, cabecero a medida, tarima y un verde suave.',
    37: '<em>Sitio para estudiar, para jugar y para guardarlo todo.</em> <b>Nico</b> tiene doce años y la habitación se le había quedado pequeña. Cama con cajones, mesa bajo la ventana y armario hasta el techo.',
    38: 'Tres escalones separaban el portal de la calle. <b>La comunidad</b> <em>quería que pudiera entrar todo el mundo: el carrito, la compra y la silla de Julián, el del segundo.</em> Rampa con barandilla, buzones nuevos, suelo, luz y pintura.',
    39: 'Nadie abría las ventanas que daban al patio. <b>La comunidad</b> <em>llevaba años con desconchones, humedades y bajantes viejas.</em> Saneamos las cuatro fachadas, cambiamos las bajantes, pintamos y pusimos suelo nuevo.',
    40: 'El patio de atrás era tierra, palés y un muro de bloque visto. <b>Marta y Dani</b> <em>querían salir a cenar fuera sin pisar barro.</em> Enfoscamos y pintamos el muro, pusimos tarima, césped y un rincón para sentarse. La higuera y el limonero se quedaron.'
  };
  var d = document;
  var SRC = d.currentScript && d.currentScript.src || '';
  var BASE = SRC.replace(/site\.js.*$/, ''), VQ = '?v=1797797200';
  var quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- aparición al bajar
  var rv = d.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    rv.forEach(function (el) { io.observe(el); });
  } else { rv.forEach(function (el) { el.classList.add('in'); }); }

  // ---------- menú de móvil
  var menu = d.querySelector('.menu'), abre = d.querySelector('.menu .abre');
  if (abre) {
    abre.addEventListener('click', function () {
      var on = !menu.classList.contains('abierto'), raiz = d.documentElement;
      // el menú se abre donde está, sin mover la página: ocupa desde su sitio hasta el final de la pantalla
      raiz.style.overflowAnchor = 'none';
      if (on) menu.style.setProperty('--alto', (window.innerHeight - Math.max(0, menu.getBoundingClientRect().top)) + 'px');
      var y = window.scrollY;
      menu.classList.toggle('fijo', on && menu.getBoundingClientRect().top <= 1.5);
      menu.classList.toggle('abierto', on);
      abre.setAttribute('aria-expanded', on);
      // el botón dice siempre «Menú»; el + pasa a ser un − que parpadea para que se vea por dónde se sale
      window.scrollTo(0, y);
      if (!on) raiz.style.overflowAnchor = '';
    });
    // con el menú abierto la página de detrás no se mueve; el menú sí se desliza por dentro
    ['touchmove', 'wheel'].forEach(function (ev) {
      d.addEventListener(ev, function (e) { if (menu.classList.contains('abierto') && !menu.contains(e.target)) e.preventDefault(); }, { passive: false });
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a') && menu.classList.contains('abierto')) abre.click();
    });
  }

  // ---------- servicios: se ve el negro un segundo antes de saltar; y recordamos dónde estabas
  d.querySelectorAll('a.fila').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      a.classList.add('ida');
      try { sessionStorage.setItem('neo-vuelta', String(window.scrollY)); } catch (x) {}
      setTimeout(function () { location.href = a.href; }, quieto ? 0 : 950);
    });
  });
  window.addEventListener('pageshow', function () {
    d.querySelectorAll('a.fila.ida').forEach(function (a) { a.classList.remove('ida'); });
  });
  // volver al punto exacto de la portada
  d.querySelectorAll('[data-volver]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      // «Volver» lleva SIEMPRE a la portada, al punto donde estabas (antes hacía «atrás» y se quedaba pillado en la misma página)
      try { if (sessionStorage.getItem('neo-vuelta') != null) sessionStorage.setItem('neo-volviendo', '1'); } catch (x) {}
    });
  });
  try { sessionStorage.setItem('neo-nav', '1'); } catch (x) {}
  // en las páginas interiores, los saltos dentro de la página no cuentan como «páginas»: el «atrás» del móvil sale a la portada a la primera
  if (d.querySelector('.menu.int')) d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a || a.getAttribute('href').length < 2) return;
    var t = d.getElementById(a.getAttribute('href').slice(1)); if (!t) return;
    e.preventDefault(); t.scrollIntoView();
    try { history.replaceState(null, '', a.getAttribute('href')); } catch (x) {}
  });
  // al volver atrás, cada página se abre donde la dejaste
  try {
    var KY = 'neo-y:' + location.pathname;
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.addEventListener('pagehide', function () { sessionStorage.setItem(KY, window.scrollY); });
    var nv = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
    var yy = parseFloat(sessionStorage.getItem(KY));
    if (nv && nv.type === 'back_forward' && !isNaN(yy)) {
      d.documentElement.style.scrollBehavior = 'auto';
      var ve = function () { window.scrollTo(0, yy); setTimeout(function () { d.documentElement.style.scrollBehavior = ''; }, 80); };
      if (d.readyState === 'complete') ve(); else window.addEventListener('load', ve);
    }
    window.addEventListener('pageshow', function (e) { if (e.persisted) { var v = parseFloat(sessionStorage.getItem(KY)); if (!isNaN(v)) window.scrollTo(0, v); } });
  } catch (x) {}
  try {
    if (d.querySelector('.portada') && sessionStorage.getItem('neo-volviendo')) {
      var y = parseFloat(sessionStorage.getItem('neo-vuelta'));
      sessionStorage.removeItem('neo-volviendo');
      if (!isNaN(y)) {
        d.documentElement.style.scrollBehavior = 'auto';
        var baja = function () { window.scrollTo(0, y); setTimeout(function () { d.documentElement.style.scrollBehavior = ''; }, 60); };
        if (d.readyState === 'complete') baja(); else window.addEventListener('load', baja);
      }
    }
  } catch (x) {}

  // ---------- antes / después en diagonal
  function pon(duo, p) {
    duo._p = p;
    duo.style.setProperty('--p', p);
    var l = duo.querySelector('.corte line');
    if (l) { l.setAttribute('x1', p + 18); l.setAttribute('x2', p - 18); }
    duo.classList.toggle('todo-des', p < -14);
    duo.classList.toggle('todo-ant', p > 114);
  }
  function mueve(duo, a, ms, fin) {
    cancelAnimationFrame(duo._raf);
    var de = duo._p == null ? 50 : duo._p, t0 = performance.now();
    if (quieto || ms <= 0) { pon(duo, a); if (fin) fin(); return; }
    (function paso(t) {
      var k = Math.min(1, (t - t0) / ms), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      pon(duo, de + (a - de) * e);
      if (k < 1) duo._raf = requestAnimationFrame(paso); else if (fin) fin();
    })(t0);
  }
  var ANT = 66, DES = -20;   // posición «casi todo antes» y «todo reformado»

  // miniaturas: al pasar se reforma
  d.querySelectorAll('.duo.mini').forEach(function (duo) {
    pon(duo, 50);
    duo.addEventListener('pointerenter', function () { mueve(duo, DES, 700); });
    duo.addEventListener('pointerleave', function () { mueve(duo, 50, 600); });
    duo.addEventListener('click', function () { abre_visor(+duo.dataset.par); });
  });
  // foto ancha de las páginas interiores: barre sola
  d.querySelectorAll('.duo.auto').forEach(function (duo) {
    pon(duo, ANT);
    (function ciclo() {
      duo._t = setTimeout(function () { mueve(duo, DES, 1700, function () {
        duo._t = setTimeout(function () { mueve(duo, ANT, 1300, ciclo); }, 2600); }); }, 1500);
    })();
    duo.addEventListener('click', function () { abre_visor(+duo.dataset.par); });
  });
  d.querySelectorAll('.duo').forEach(function (duo) {
    duo.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abre_visor(+duo.dataset.par); } });
  });

  // pase de la portada: cada foto empieza en «antes», la diagonal barre y pasa a la siguiente
  var pase = d.querySelector('.pase');
  if (pase) {
    var figs = pase.querySelectorAll('figure'), puntos = pase.querySelector('.puntos'), i = 0, t, parado = false, visible = true;
    figs.forEach(function (f) { pon(f.querySelector('.duo'), 50); });
    // hilera sin fin de puntos: el del centro es la foto actual y los lados se van apagando
    var tira = d.createElement('div'), LADO = 4; tira.className = 'tira'; puntos.appendChild(tira);
    for (var k = -LADO; k <= LADO; k++) (function (k) {
      var b = d.createElement('button');
      b.type = 'button'; b.style.setProperty('--k', Math.abs(k));
      b.setAttribute('aria-label', k === 0 ? 'Foto actual' : (k < 0 ? 'Fotos anteriores' : 'Más fotos'));
      if (k === 0) b.setAttribute('aria-current', 'true');
      b.addEventListener('click', function () { if (k) ir(i + k, k); });
      tira.appendChild(b);
    })(k);
    function desliza(k) {
      if (!k || !tira.animate) return;
      tira.animate([{ transform: 'translateX(' + (k * 40) + 'px)' }, { transform: 'translateX(0)' }], { duration: 1400, easing: 'cubic-bezier(.45,0,.2,1)' });
    }
    var rotulo = pase.querySelector('.rotulo'), MED = 50;
    function nombra() { if (rotulo) rotulo.textContent = figs[i].dataset.nombre || ''; }
    function ir(n, paso) {
      clearTimeout(t);
      var viejo = figs[i], dir = paso === undefined ? 1 : (paso < 0 ? -1 : 1), cambia;
      var ni = ((n % figs.length) + figs.length) % figs.length;
      cambia = ni !== i;
      viejo.classList.remove('on');
      i = ni;
      var nuevo = figs[i], duo = nuevo.querySelector('.duo');
      nuevo.classList.add('on');
      pon(duo, MED);
      if (cambia) {
        desliza(paso === undefined ? 1 : paso);
        if (nuevo.animate && !quieto) {
          var op = { duration: 1400, easing: 'cubic-bezier(.45,0,.2,1)' };
          viejo.animate([{ transform: 'translateX(0)', opacity: 1 }, { transform: 'translateX(' + (-100 * dir) + '%)', opacity: 1 }], op);
          nuevo.animate([{ transform: 'translateX(' + (100 * dir) + '%)' }, { transform: 'translateX(0)' }], op);
        }
      }
      nombra();
      if (parado || !visible) return;
      // media foto en gris, barre a la izquierda, se ve reformada y pasa a la siguiente
      t = setTimeout(function () {
        mueve(duo, DES, 1100, function () { t = setTimeout(function () { if (!parado && visible) ir(i + 1); }, 1200); });
      }, cambia ? 2000 : 700);
    }
    function sigue() { parado = false; ir(i); }
    // el dedo o el ratón mueven la diagonal y la foto se queda quieta; un punto la vuelve a poner en marcha
    var x0, y0, movido, tr;
    pase.addEventListener('pointerdown', function (e) {
      if (e.target.closest('.puntos')) { parado = false; clearTimeout(tr); return; }
      x0 = e.clientX; y0 = e.clientY; movido = false; parado = true;
      try { pase.setPointerCapture(e.pointerId); } catch (x) {}
      clearTimeout(t); clearTimeout(tr);
      cancelAnimationFrame(figs[i].querySelector('.duo')._raf);
    });
    pase.addEventListener('pointermove', function (e) {
      if (x0 == null) return;
      if (Math.abs(e.clientX - x0) > 8) movido = true;
      if (!movido) return;
      var r = pase.getBoundingClientRect();
      pon(figs[i].querySelector('.duo'), (e.clientX - r.left) / r.width * 136 - 18);
    });
    function suelta(e) {
      if (x0 == null) return;
      var toque = !movido && Math.abs(e.clientY - y0) < 8;
      x0 = null;
      if (toque && e.type === 'pointerup') { abre_visor(+figs[i].querySelector('.duo').dataset.par); tr = setTimeout(sigue, 4000); return; }
      if (!movido) tr = setTimeout(sigue, 2500);
    }
    pase.addEventListener('pointerup', suelta);
    pase.addEventListener('pointercancel', suelta);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        visible = es[0].isIntersecting;
        if (visible && !parado) ir(i); else clearTimeout(t);
      }, { threshold: 0.25 }).observe(pase);
    }
    d.addEventListener('visibilitychange', function () { if (d.hidden) clearTimeout(t); else if (!parado && visible) ir(i); });
    pase._sigue = sigue;
    ir(0);
  }

  // ---------- visor a pantalla completa
  // Parejas que son un proyecto entero: letrero de arriba y más fotos (archivos de assets/img) que se pasan con las bolitas.
  // Mismos proyectos que PROYECTOS en build.py.
  var PROY = {
    25: { cat: 'Reforma integral', fotos: ['proy-imperial-salon.jpg', 'proy-imperial-cocina-2.jpg', 'proy-imperial-comedor.jpg', 'proy-imperial-barra.jpg', 'proy-imperial-dormitorio-1.jpg', 'proy-imperial-bano.jpg', 'proy-imperial-dormitorio-2.jpg'] },
    26: { cat: 'Reforma integral', fotos: ['proy-ibiza-salon.jpg', 'proy-ibiza-cocina-barra.jpg', 'proy-ibiza-bano.jpg', 'proy-ibiza-dormitorio.jpg'] },
    27: { cat: 'Reforma integral', fotos: ['proy-plazamayor-salon-2.jpg', 'proy-plazamayor-salon-cama.jpg', 'proy-plazamayor-cocina.jpg', 'proy-plazamayor-cocina-pasillo.jpg', 'proy-plazamayor-comedor.jpg', 'proy-plazamayor-bano.jpg', 'proy-plazamayor-habitacion.jpg'] }
  };
  var visor, vduo, vnum, vi = 1, vt, LISTA = null, vpos = 0, vk = 0;
  function img(n, tipo) { return BASE + '../../assets/img/par-' + ('0' + n).slice(-2) + '-' + tipo + '.jpg' + VQ; }
  function monta_visor() {
    visor = d.createElement('div');
    visor.className = 'visor'; visor.setAttribute('role', 'dialog'); visor.setAttribute('aria-modal', 'true'); visor.setAttribute('aria-label', 'Fotos de antes y después');
    visor.innerHTML = '<div class="duo"><img class="des" alt=""><img class="ant" alt="">' +
      '<svg class="corte" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><line x1="68" y1="0" x2="32" y2="100"/></svg>' +
      '</div>' +
      '<div class="nav"><button class="pr" type="button" aria-label="Anterior"><b></b></button><span class="num mono" hidden></span><button class="sg" type="button" aria-label="Siguiente"><b></b></button></div>' +
      '<div class="bolas-v"></div><p class="cat-v mono"></p><p class="rotulo-v"></p><p class="desc-v"></p>' +
      '<button class="x" type="button" aria-label="Cerrar">−</button>';
    d.body.appendChild(visor);
    vduo = visor.querySelector('.duo'); vnum = visor.querySelector('.num');
    visor.querySelector('.x').addEventListener('click', cierra_visor);
    visor.querySelector('.pr').addEventListener('click', function () { paso(-1); });
    visor.querySelector('.sg').addEventListener('click', function () { paso(1); });
    visor.querySelector('.bolas-v').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) foto(+b.dataset.k, +b.dataset.k > vk ? 1 : -1); });
    visor.addEventListener('click', function (e) { if (e.target === visor) cierra_visor(); });
    d.addEventListener('keydown', function (e) {
      if (!visor.classList.contains('on')) return;
      if (e.key === 'Escape') cierra_visor();
      if (e.key === 'ArrowLeft') paso(-1);
      if (e.key === 'ArrowRight') paso(1);
    });
    // el dedo mueve la diagonal en el antes y después; en las fotos sueltas de un proyecto, pasa de foto
    var baja = false;
    function lleva(e) { var r = vduo.getBoundingClientRect(); pon(vduo, (e.clientX - r.left) / r.width * 136 - 18); }
    var x0 = null, y0 = 0, d0 = null;
    vduo.addEventListener('pointerdown', function (e) {
      // en las fotos sueltas de un proyecto, el dedo pasa de foto
      if (vduo.classList.contains('sola')) { x0 = e.clientX; y0 = e.clientY; try { vduo.setPointerCapture(e.pointerId); } catch (x) {} return; }
      baja = true; d0 = e.clientX; clearTimeout(vt); cancelAnimationFrame(vduo._raf);
      try { vduo.setPointerCapture(e.pointerId); } catch (x) {}
      lleva(e);
    });
    vduo.addEventListener('pointermove', function (e) { if (baja) lleva(e); });
    vduo.addEventListener('pointerup', function (e) {
      // en el antes y después de un proyecto: si el dedo ya ha quitado casi todo el «antes» y sigue hacia la izquierda, pasa a la foto siguiente
      if (baja && d0 !== null && PROY[vi] && !vduo.classList.contains('sola')) {
        var rr = vduo.getBoundingClientRect();
        if ((e.clientX - rr.left) / rr.width < .2 && e.clientX - d0 < -30) { baja = false; d0 = null; foto(1, 1); return; }
      }
      d0 = null;
      baja = false;
      if (x0 === null) return;
      var dx = e.clientX - x0, dy = e.clientY - y0, P = PROY[vi]; x0 = null;
      if (!P || Math.abs(dx) < 36 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
      var n = P.fotos.length + 1; foto(((vk + (dx < 0 ? 1 : -1)) % n + n) % n, dx < 0 ? 1 : -1);
    });
    vduo.addEventListener('pointercancel', function () { baja = false; x0 = null; });
  }
  function paso(k) { muestra(LISTA[((vpos + k) % LISTA.length + LISTA.length) % LISTA.length]); }
  function muestra(n) {
    // el visor recorre solo las fotos de esta página, en su orden
    if (!LISTA) { LISTA = []; d.querySelectorAll('.duo[data-par]').forEach(function (x) { var q = +x.dataset.par; if (LISTA.indexOf(q) < 0) LISTA.push(q); }); }
    var pos = LISTA.indexOf(n);
    if (pos < 0) pos = ((vpos + (n > vi ? 1 : -1)) % LISTA.length + LISTA.length) % LISTA.length;
    vpos = pos; vi = LISTA[pos];
    visor.classList.toggle('uno', LISTA.length < 2);
    vduo.querySelector('.ant').src = img(vi, 'antes');
    vnum.textContent = (vpos + 1) + ' / ' + LISTA.length;
    var P = PROY[vi], bolas = visor.querySelector('.bolas-v'), n = P ? P.fotos.length + 1 : 1;
    visor.classList.toggle('proy', !!P);
    visor.querySelector('.cat-v').textContent = P ? P.cat : '';
    visor.querySelector('.rotulo-v').textContent = NOMBRES[vi] || '';
    visor.querySelector('.desc-v').innerHTML = DESC[vi] || '';
    bolas.innerHTML = '';
    for (var k = 0; n > 1 && k < n; k++) { var b = d.createElement('button'); b.type = 'button'; b.dataset.k = k; b.setAttribute('aria-label', 'Foto ' + (k + 1) + ' de ' + n); bolas.appendChild(b); }
    foto(0);
  }
  // dentro de un proyecto: la 0 es el antes y después; las demás, fotos sueltas
  function foto(k, dir) {
    var P = PROY[vi], antes = vk; vk = k;
    // al pasar de foto dentro de un proyecto, la que se va se desliza despacio hacia un lado y la nueva entra por el otro
    var des0 = vduo.querySelector('.des');
    if (dir && k !== antes && des0.animate && !(window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches)) {
      var vieja = des0.cloneNode(false), opc = { duration: 720, easing: 'cubic-bezier(.45,.05,.2,1)' };
      vieja.removeAttribute('class'); vieja.className = 'des sale'; vduo.appendChild(vieja);
      vieja.animate([{ transform: 'none' }, { transform: 'translateX(' + (-dir * 100) + '%)' }], opc).onfinish = function () { vieja.remove(); };
      des0.animate([{ transform: 'translateX(' + (dir * 100) + '%)' }, { transform: 'none' }], opc);
    }
    [].forEach.call(visor.querySelectorAll('.bolas-v button'), function (b, q) { b.setAttribute('aria-current', q === k ? 'true' : 'false'); });
    clearTimeout(vt); cancelAnimationFrame(vduo._raf);
    vduo.classList.toggle('sola', k > 0);
    if (k > 0) { vduo.querySelector('.des').src = BASE + '../../assets/img/' + P.fotos[k - 1] + VQ; return; }
    vduo.querySelector('.des').src = img(vi, 'despues');
    pon(vduo, ANT);
    (function ciclo() {
      vt = setTimeout(function () { mueve(vduo, DES, 1700, function () {
        vt = setTimeout(function () { mueve(vduo, ANT, 1300, ciclo); }, 2800); }); }, 1300);
    })();
  }
  function abre_visor(n) {
    if (!visor) monta_visor();
    visor.classList.add('on'); d.body.style.overflow = 'hidden';
    muestra(n || 1);
    visor.querySelector('.x').focus();
  }
  function cierra_visor() {
    visor.classList.remove('on'); d.body.style.overflow = '';
    clearTimeout(vt); cancelAnimationFrame(vduo._raf);
    if (pase && pase._sigue) pase._sigue();
  }

  // ---------- presupuesto jugable (sin cifras)
  d.querySelectorAll('.tabla.juego').forEach(function (tb) {
    var filas = tb.querySelectorAll('.cap'), barra = tb.querySelector('.barra-total i'), cuenta = tb.querySelector('.cuenta'),
        dice = tb.querySelector('.dice'), tipos = tb.querySelectorAll('.tipos button'), tipo = 'llave',
        K = { llave: 1, mano: 0.62, material: 0.45, fases: 1 },
        TXT = {
          llave: 'Llave en mano: nos ocupamos de todo, del diseño a la última llave. Un solo presupuesto.',
          mano: 'Solo mano de obra: tú compras los materiales y nosotros los colocamos.',
          material: 'Solo materiales: te los conseguimos y te los llevamos; los colocas tú o quien tú quieras.',
          fases: 'Por fases: empezamos por lo que más urge y el resto, cuando tú quieras.'
        };
    function pinta(msg) {
      var suma = 0, total = 0, n = 0;
      filas.forEach(function (f) { total += +f.dataset.peso; if (f.getAttribute('aria-pressed') === 'true') { suma += +f.dataset.peso; n++; } });
      barra.style.width = (suma / total * 100 * K[tipo]) + '%';
      tb.classList.toggle('mio', tipo === 'mano');
      cuenta.textContent = n + ' de ' + filas.length + ' partidas';
      dice.textContent = msg || (n === filas.length ? 'Todo incluido. Quita lo que no quieras: el total cambia y lo ves al momento.' : '');
    }
    filas.forEach(function (f) {
      f.addEventListener('click', function () {
        var on = f.getAttribute('aria-pressed') !== 'true', nom = f.querySelector('.nom').textContent;
        f.setAttribute('aria-pressed', on);
        f.querySelector('.est').textContent = on ? 'incluida' : 'fuera';
        pinta(on ? '«' + nom + '» vuelve a entrar. El total sube, y lo ves.' : 'Has quitado «' + nom + '». Sin problema: el total baja y nos adaptamos a ti.');
      });
    });
    tipos.forEach(function (b) {
      b.addEventListener('click', function () {
        tipos.forEach(function (o) { o.setAttribute('aria-pressed', o === b); });
        tipo = b.dataset.tipo; pinta(TXT[tipo]);
      });
    });
    pinta();
  });

  // ---------- «tengo ya el diseño»: se salta ese paso
  var tengo = d.querySelector('[data-tengo]'), saltas = d.querySelectorAll('.paso .salta');
  function diseno(si) {
    try { sessionStorage.setItem('neo-diseno', si ? '1' : ''); } catch (x) {}
    if (tengo) { tengo.setAttribute('aria-pressed', si ? 'true' : 'false'); tengo.textContent = si ? 'Tengo ya el diseño ✓' : 'Tengo ya el diseño'; }
    saltas.forEach(function (b) {
      b.setAttribute('aria-pressed', si);
      b.closest('.paso').classList.toggle('fuera', si);
      b.textContent = si ? 'Paso saltado · volver a incluir' : 'Ya tengo el diseño: saltar';
    });
  }
  if (tengo) tengo.addEventListener('click', function () { diseno(tengo.getAttribute('aria-pressed') !== 'true'); });
  saltas.forEach(function (b) { b.addEventListener('click', function () { diseno(b.getAttribute('aria-pressed') !== 'true'); }); });
  try { if (sessionStorage.getItem('neo-diseno') === '1') diseno(true); } catch (x) {}

  // ---------- aviso de privacidad y cookies (solo la primera vez; aquí no hay cookies que aceptar)
  try {
    if (!localStorage.getItem('neo-aviso')) {
      var g = d.createElement('div');
      g.className = 'galleta'; g.setAttribute('role', 'region'); g.setAttribute('aria-label', 'Privacidad y cookies');
      g.innerHTML = '<p>Esta web <b>no usa cookies de seguimiento</b>: solo guarda lo imprescindible para funcionar. <a href="' + BASE.replace(/assets\/$/, '') + 'cookies/">Más información</a> · <a href="' + BASE.replace(/assets\/$/, '') + 'privacidad/">Privacidad</a></p><button type="button">Entendido</button>';
      d.body.appendChild(g);
      g.querySelector('button').addEventListener('click', function () { try { localStorage.setItem('neo-aviso', '1'); } catch (x) {} g.remove(); });
    }
  } catch (x) {}

  // ---------- barra del móvil: sobre fondo negro se vuelve blanca
  var bm = d.querySelector('.barra-movil'), oscuros = d.querySelectorAll('.negro, .banda .cinta');
  if (bm && oscuros.length) {
    var mira = function () {
      var r = bm.getBoundingClientRect(), y = r.top + r.height / 2, sobre = false;
      if (!r.height) return;
      oscuros.forEach(function (o) { var q = o.getBoundingClientRect(); if (q.top <= y && q.bottom >= y) sobre = true; });
      bm.classList.toggle('clara', sobre);
    };
    window.addEventListener('scroll', mira, { passive: true });
    window.addEventListener('resize', mira);
    mira();
  }

  // ---------- aviso de versión de pruebas
  var tostada = d.createElement('div');
  tostada.className = 'tostada'; tostada.setAttribute('role', 'status');
  d.body.appendChild(tostada);
  var tt;
  function avisa(txt) {
    tostada.textContent = txt; tostada.classList.add('on');
    clearTimeout(tt); tt = setTimeout(function () { tostada.classList.remove('on'); }, 3600);
  }
  d.querySelectorAll('form[data-contacto]').forEach(function (f) {
    var fotos = [], inp = f.querySelector('[data-fotos]'), minis = f.querySelector('.minis'), MAXF = 8;
    // cada foto se reduce en el propio móvil (lado mayor 1600 px) para que pese poco
    function reduce(file) {
      return new Promise(function (ok) {
        if (!/^image\//.test(file.type)) return ok(file);   // los planos en PDF van tal cual
        var im = new Image(), u = URL.createObjectURL(file);
        im.onload = function () {
          var k = Math.min(1, 1600 / Math.max(im.width, im.height)), c = d.createElement('canvas');
          c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
          c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
          URL.revokeObjectURL(u);
          c.toBlob(function (b) { ok(b ? new File([b], 'foto-' + Date.now() + '-' + Math.round(Math.random() * 999) + '.jpg', { type: 'image/jpeg' }) : file); }, 'image/jpeg', 0.82);
        };
        im.onerror = function () { URL.revokeObjectURL(u); ok(file); };
        im.src = u;
      });
    }
    function pinta_fotos() {
      minis.innerHTML = '';
      fotos.forEach(function (ft, n) {
        var m = d.createElement('div'), pdf = ft.type === 'application/pdf', im = d.createElement(pdf ? 'span' : 'img'), x = d.createElement('button');
        m.className = 'mini' + (pdf ? ' pdf' : '');
        if (pdf) im.textContent = 'PDF'; else { im.src = URL.createObjectURL(ft); im.alt = 'Foto ' + (n + 1); }
        x.type = 'button'; x.textContent = '✕'; x.setAttribute('aria-label', 'Quitar foto ' + (n + 1));
        x.addEventListener('click', function () { fotos.splice(n, 1); pinta_fotos(); });
        m.appendChild(im); m.appendChild(x); minis.appendChild(m);
      });
    }
    if (inp) inp.addEventListener('change', function () {
      var nuevas = [].slice.call(inp.files).filter(function (x) { return /^image\//.test(x.type) || x.type === 'application/pdf'; }).slice(0, MAXF - fotos.length);
      if (inp.files.length > nuevas.length) avisa('Máximo ' + MAXF + ' archivos.');
      inp.value = '';
      Promise.all(nuevas.map(reduce)).then(function (r) { fotos = fotos.concat(r); pinta_fotos(); });
    });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = function (n) { return (f.elements[n] && f.elements[n].value || '').trim(); };
      var txt = 'Hola, soy ' + v('nombre') + '.' + (v('donde') ? ' Estoy en ' + v('donde') + '.' : '') + (v('mensaje') ? ' Necesito: ' + v('mensaje').replace(/[.\s]+$/, '') + '.' : '') + ' Mi teléfono: ' + v('telefono') + '.';
      var paq = { files: fotos, text: txt };
      if (fotos.length && navigator.canShare && navigator.canShare(paq)) {
        // con fotos: se abre «Compartir» del móvil y el cliente elige WhatsApp
        navigator.share(paq).catch(function () {});
        return;
      }
      if (EN_PRUEBAS) { avisa('Versión de pruebas: el envío directo se activará al publicar.'); return; }
      if (fotos.length) txt += ' Te mando las fotos y los planos en este chat.';
      window.open(f.dataset.waUrl.split('?')[0] + '?text=' + encodeURIComponent(txt), '_blank');
    });
  });
  d.querySelectorAll('a[href^="tel:"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (EN_PRUEBAS) { e.preventDefault(); avisa('Versión de pruebas: el teléfono se activará al publicar.'); }
    });
  });
  d.querySelectorAll('a[data-wa]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (EN_PRUEBAS) { e.preventDefault(); avisa('Versión de pruebas: WhatsApp se activará al publicar.'); }
    });
  });
  /* ladrillos del collage: arrancan cuando la imagen ya está cargada */
  var col = d.querySelector('.collage[data-src]');
  if (col) {
    var im = new Image(), ya = function () {
      col.querySelectorAll('i').forEach(function (b) { b.style.backgroundImage = 'url(' + col.dataset.src + ')'; });
      requestAnimationFrame(function () { col.classList.add('ya'); });
    };
    im.onload = im.onerror = ya; im.src = col.dataset.src;
    // focos: cada poco, un ladrillo al azar de los que se ven pierde el velo, y luego lo recupera
    if (!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) {
      var ult = null;
      setTimeout(function foco() {
        var W = window.innerWidth, vis = [].filter.call(col.querySelectorAll('i:not(.luz)'), function (b) {
          var r = b.getBoundingClientRect(); return r.right > 20 && r.left < W - 20 && r.bottom > 0 && b !== ult;
        });
        if (vis.length && !d.hidden) {
          var b = ult = vis[Math.floor(Math.random() * vis.length)];
          b.classList.add('luz');
          setTimeout(function () { b.classList.remove('luz'); }, 2600 + Math.random() * 1400);
        }
        setTimeout(foco, 500 + Math.random() * 700);
      }, 2600);
    }
  }
})();

/* tiras del equipo: se pasan con el dedo y las bolitas dicen por dónde vas */
(function () {
  var d = document;
  [].forEach.call(d.querySelectorAll('[data-tira]'), function (caja) {
    var tira = caja.firstElementChild, bolas = caja.querySelector('.bolas'), n = 0;
    function monta() {
      var total = tira.scrollWidth - tira.clientWidth;
      var m = total > 8 ? Math.ceil(tira.scrollWidth / tira.clientWidth - .05) : 0;
      if (m !== n) {
        n = m; bolas.innerHTML = '';
        for (var k = 0; k < n; k++) { var b = d.createElement('button'); b.type = 'button'; b.tabIndex = -1; b.dataset.k = k; bolas.appendChild(b); }
      }
      marca();
    }
    function marca() {
      var total = tira.scrollWidth - tira.clientWidth, a = total > 0 ? Math.round(tira.scrollLeft / total * (n - 1)) : 0;
      [].forEach.call(bolas.children, function (b, k) { b.setAttribute('aria-current', k === a ? 'true' : 'false'); });
    }
    bolas.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var total = tira.scrollWidth - tira.clientWidth;
      tira.scrollTo({ left: n > 1 ? total * b.dataset.k / (n - 1) : 0, behavior: 'smooth' });
    });
    tira.addEventListener('scroll', marca, { passive: true });
    window.addEventListener('resize', monta);
    monta();
  });
})();

/* modo claro / oscuro */
(function () {
  var h = document.documentElement;
  [].forEach.call(document.querySelectorAll('.tema'), function (b) {
    b.addEventListener('click', function () {
      var o = h.getAttribute('data-tema') !== 'oscuro';
      if (o) h.setAttribute('data-tema', 'oscuro'); else h.removeAttribute('data-tema');
      try { localStorage.setItem('neo-tema', o ? 'oscuro' : 'claro'); } catch (e) {}
    });
  });
})();

/* entrada de la portada */
(function () {
  var d = document, h = d.documentElement, el = d.getElementById('intro');
  if (!el) return;
  if (!h.classList.contains('intro')) { el.parentNode.removeChild(el); h.classList.remove('in-pausa'); return; }
  var N = +el.dataset.n, C = +el.dataset.c, R = +el.dataset.r, src = el.dataset.src;
  var TOP = el.dataset.top.split(',').map(Number), PEQ = el.dataset.peq.split(',').map(Number);
  var W = window.innerWidth, H = window.innerHeight, cols = W < 700 ? 6 : (W < 1200 ? 9 : 12), GR = W < 700 ? 4 : 3;   // GR: lado de la foto más grande, en casillas
  var u = W / cols, v = u * .625, rows = Math.ceil(H / v) + 1, oy = (H - rows * v) / 2;
  var caja = el.querySelector('.in-col'), tiles = [], fin = false, relojes = [], deriva;
  var banda = d.querySelector('.portada .collage'); if (banda) banda.classList.add('quieta');   // los ladrillos de la cabecera esperan ya colocados
  function luego(f, ms) { relojes.push(setTimeout(f, ms)); }
  function baraja(a) { for (var i = a.length - 1; i > 0; i--) { var k = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[k]; a[k] = t; } return a; }
  function acaba() {
    if (fin) return; fin = true; relojes.forEach(clearTimeout);
    h.classList.remove('intro'); h.classList.add('in-llega'); h.classList.add('in-fin'); el.classList.add('fuera');
    if (window.neoCinta) window.neoCinta(1);
    // al irse el telón del todo, la banda echa a andar y la O empieza a girar
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); h.classList.remove('in-pausa'); h.classList.remove('in-llega'); h.classList.remove('in-fin'); }, 1000);
  }
  el.addEventListener('click', acaba);
  var img = new Image(), lista = false;
  luego(function () { if (!lista) acaba(); }, 2500);          // si la hoja de fotos no llega, se entra sin esperar
  img.onload = function () { lista = true; arranca(); };
  img.onerror = acaba; img.src = src;

  // mosaico: casillas iguales que se agrupan en fotos de 1, 2, 3 (y 4 en móvil) casillas de lado
  function mosaico() {
    var libre = [], piezas = [], r, c, s, a, b, cabe;
    for (r = 0; r < rows; r++) { libre.push([]); for (c = 0; c < cols; c++) libre[r].push(true); }
    for (r = 0; r < rows; r++) for (c = 0; c < cols; c++) {
      if (!libre[r][c]) continue;
      var q = Math.random(); s = q < .2 ? GR : (q < .38 ? GR - 1 : (q < .64 ? 2 : 1));
      for (; s > 1; s--) {
        cabe = c + s <= cols && r + s <= rows;
        for (a = 0; cabe && a < s; a++) for (b = 0; b < s; b++) if (!libre[r + a][c + b]) cabe = false;
        if (cabe) break;
      }
      for (a = 0; a < s; a++) for (b = 0; b < s; b++) libre[r + a][c + b] = false;
      piezas.push({ c: c, r: r, s: s });
    }
    return piezas;
  }
  function arranca() {
    var piezas = mosaico(), top = baraja(TOP.slice()), resto = [], todas = [], it = 0, ir = 0, ia = 0, n;
    for (n = 0; n < N; n++) { todas.push(n); if (TOP.indexOf(n) < 0 && PEQ.indexOf(n) < 0) resto.push(n); }
    baraja(resto); baraja(todas);
    piezas.forEach(function (p, k) {
      // las grandes, solo de las más vistosas; las medianas, de cualquiera menos arreglos; las pequeñas, de todas
      var n = p.s >= 3 ? top[it++ % top.length] : (p.s === 2 ? (ir % 3 === 0 ? top[it++ % top.length] : resto[ir % resto.length]) : todas[ia++ % todas.length]);
      if (p.s === 2) ir++;
      var t = d.createElement('i'), w = p.s * u, hh = p.s * v, x = p.c * u, y = p.r * v + oy;
      t.style.cssText = 'left:' + x + 'px;top:' + y + 'px;width:' + (w + .5) + 'px;height:' + (hh + .5) + 'px;background-image:url(' + src + ');background-size:' + (C * 100) + '% ' + (R * 100) + '%;background-position:' +
        ((n % C) / (C - 1) * 100) + '% ' + (R > 1 ? Math.floor(n / C) / (R - 1) * 100 : 0) + '%;clip-path:inset(0px 0px)';
      var luz = d.createElement('b'); t.appendChild(luz); caja.appendChild(t);
      tiles.push({ el: t, luz: luz, x: x + w / 2, y: y + hh / 2, w: w, h: hh, k: k, n: n });
    });
    deriva = caja.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.07)' }], { duration: 6500, fill: 'forwards' });
    // el bombardeo: cada foto sale del centro del fondo y se clava en su sitio
    var total = tiles.length, T = 1750, orden = baraja(tiles.slice()), paso = T / total;
    orden.forEach(function (o, q) {
      var dx = W / 2 - o.x + (Math.random() - .5) * 40, dy = H / 2 - o.y + (Math.random() - .5) * 40, r = q * paso;
      o.el.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.02)', opacity: 0 }, { opacity: 1, offset: .2 },
        { transform: 'translate(0,0) scale(1.16)', opacity: 1, offset: .78 }, { transform: 'translate(0,0) scale(1)', opacity: 1 }],
        { duration: 430, delay: r, easing: 'cubic-bezier(.12,.85,.3,1)', fill: 'both' });
      o.luz.animate([{ opacity: .95 }, { opacity: 0 }], { duration: 360, delay: r + 230, fill: 'backwards' });
    });
    for (var z = 0; z < Math.round(total * .7); z++) {          // luces sueltas, como bombillas
      var o2 = tiles[Math.floor(Math.random() * total)];
      o2.luz.animate([{ opacity: 0 }, { opacity: .75, offset: .3 }, { opacity: 0 }], { duration: 260, delay: 700 + Math.random() * (T - 100) });
    }
    luego(estalla, T + 560);
  }
  function estalla() {
    el.querySelector('.in-flash').animate([{ opacity: 0, transform: 'scale(.2)' }, { opacity: 1, transform: 'scale(1.6)', offset: .3 }, { opacity: 0, transform: 'scale(2.4)' }], { duration: 560, easing: 'ease-out' });
    tiles.forEach(function (o) {
      var f = .1 + Math.random() * .2, g = Math.random() * 16 - 8;
      o.el.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 },
        { transform: 'translate(' + (o.x - W / 2) * f + 'px,' + (o.y - H / 2) * f + 'px) scale(.86) rotate(' + g + 'deg)', opacity: .62 }],
        { duration: 560, easing: 'cubic-bezier(.1,.8,.2,1)', fill: 'forwards' });
    });
    luego(function () { el.classList.add('neo'); }, 180);
    luego(recoge, 3900);   // el logo se forma despacio (unos 2 s) y se queda un momento antes de recogerse
  }
  function recoge() {
    // cada foto vuela a SU ladrillo de la banda de arriba (misma foto, mismo sitio y mismo recorte): al quitar el telón, la banda ya está formada y sigue moviéndose
    var vis = [].filter.call(d.querySelectorAll('.portada .collage .tira i'), function (b) { var r = b.getBoundingClientRect(); b._r = r; return r.width > 0 && r.right > 0 && r.left < W; });
    var esc = getComputedStyle(caja).transform; if (deriva) deriva.cancel();
    caja.animate([{ transform: esc }, { transform: 'none' }], { duration: 1050, easing: 'cubic-bezier(.55,0,.15,1)', fill: 'forwards' });
    // reparto (19/12): NINGÚN ladrillo visible se queda sin foto que le llegue. Primero cada foto va a un ladrillo suyo que esté libre;
    // los ladrillos que sobran se los lleva una foto sin destino, que cambia a la imagen de ese ladrillo antes de salir (está atenuada tras el logo, no se nota)
    var porFoto = {}; vis.forEach(function (b) { (porFoto[b.dataset.n] = porFoto[b.dataset.n] || []).push(b); b._t = 0; });
    var libres = [];
    tiles.forEach(function (o) { var suyos = porFoto[o.n] || [], b = suyos.filter(function (x) { return !x._t; })[0]; if (b) { b._t = 1; o.b = b; } else libres.push(o); });
    vis.forEach(function (b) {
      if (b._t || !libres.length) return; var o = libres.shift(), n = +b.dataset.n; b._t = 1; o.b = b; o.n = n;
      o.el.style.backgroundPosition = ((n % C) / (C - 1) * 100) + '% ' + (R > 1 ? Math.floor(n / C) / (R - 1) * 100 : 0) + '%';
    });
    h.setAttribute('data-intro-sin', vis.filter(function (b) { return !b._t; }).length);
    tiles.forEach(function (o, i) {
      var b = o.b, llega = !!b; if (!b) b = vis[i % (vis.length || 1)];
      if (!b) { o.el.animate([{ opacity: 0 }], { duration: 400, fill: 'forwards' }); return; }
      var r = b._r, s = Math.max(r.width / o.w, r.height / o.h), ix = Math.max(0, (o.w * s - r.width) / 2 / s), iy = Math.max(0, (o.h * s - r.height) / 2 / s);
      if (llega) o.el.style.zIndex = 2;
      o.el.animate([{ transform: 'translate(' + (r.left + r.width / 2 - o.x) + 'px,' + (r.top + r.height / 2 - o.y) + 'px) scale(' + s + ')', clipPath: 'inset(' + iy + 'px ' + ix + 'px)', opacity: llega ? 1 : 0 }],
        { duration: 1050, delay: llega ? 0 : Math.random() * 160, easing: 'cubic-bezier(.55,0,.15,1)', fill: 'forwards' });   // las que llegan, todas a la vez
    });
    h.classList.add('in-llega');   // el NEO de la cabecera, quieto, aparece por encima de las fotos que van llegando
    el.classList.add('sube'); el.classList.add('fondo');
    luego(acaba, 1350);
  }
})();

/* páginas interiores: al bajar, el nombre de la página (Reformamos, Diseñamos…) se queda fijo bajo el menú para saber siempre dónde estás */
(function () {
  var d = document, menu = d.querySelector('.menu.int'), h1 = d.querySelector('main h1, h1');
  if (!menu || !h1) return;
  var svg = h1.querySelector('svg[aria-label]'), txt = (svg ? svg.getAttribute('aria-label') : h1.textContent).replace(/\.\s*$/, '').trim();
  if (!txt) return;
  var el = d.createElement('div'); el.className = 'donde'; el.setAttribute('aria-hidden', 'true');
  el.appendChild(d.createTextNode(txt)); var p = d.createElement('i'); p.textContent = '.'; el.appendChild(p);
  menu.parentNode.insertBefore(el, menu.nextSibling);
  var visto = null;
  function mira() {
    var m = menu.getBoundingClientRect(), on = h1.getBoundingClientRect().bottom < m.bottom + 4 && !menu.classList.contains('abierto');
    el.style.top = Math.max(0, m.bottom - 1) + 'px';
    var c = menu.querySelector('.marca svg'); if (c) { var cx = c.getBoundingClientRect().left; if (cx > 0) el.style.paddingLeft = cx + 'px'; }
    if (on !== visto) { el.classList.toggle('on', on); visto = on; }
  }
  window.addEventListener('scroll', mira, { passive: true }); window.addEventListener('resize', mira);
  menu.addEventListener('click', function () { setTimeout(mira, 30); });
  mira();
})();

/* cinta negra de la portada: la palabra se va tiñendo de azul al acercarse al centro de la pantalla y se destiñe al salir (fundido, sin salto) */
(function () {
  var b = document.querySelector('.banda-neo'); if (!b) return;
  var as = [].slice.call(b.querySelectorAll('a')), vivos = [];
  // 20/12: la cinta arranca con REFORMAMOS en el centro de la pantalla (antes, según el ancho, caía ARREGLAMOS); después sigue su orden
  var pista = b.querySelector('.pista');
  function coloca(antes) {   // antes: segundos que faltan para que deba estar en el centro
    var c = window.innerWidth / 2 + (antes > 0 ? antes * pista.scrollWidth / 2 / 46 : 0), medio = pista.scrollWidth / 2; if (!medio) return;
    for (var i = 0; i < as.length; i++) {
      if (as[i].textContent !== 'REFORMAMOS') continue;
      var x = as[i].offsetLeft + as[i].offsetWidth / 2 - c; if (x < 0) continue;
      pista.style.animation = 'none'; void pista.offsetWidth; pista.style.animation = ''; pista.style.animationDelay = '-' + (x / medio * 46).toFixed(2) + 's';
      return;
    }
  }
  coloca(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { coloca(); });
  window.neoCinta = coloca;   // la entrada de fotos la llama al terminar, para que REFORMAMOS esté en el centro justo cuando aparece el NEO
  (function mira() {
    var r0 = b.getBoundingClientRect();
    if (r0.bottom > 0 && r0.top < window.innerHeight) {
      var c = window.innerWidth / 2, ahora = [];
      for (var i = 0; i < as.length; i++) {
        var r = as[i].getBoundingClientRect(); if (r.right < 0) continue; if (r.left > window.innerWidth) break;
        var d = Math.abs((r.left + r.right) / 2 - c) / r.width, t = 1 - (d - .18) / .5;
        t = t < 0 ? 0 : t > 1 ? 1 : t; t = t * t * (3 - 2 * t);
        if (t > 0) {
          as[i].style.color = 'rgb(' + Math.round(222 + 33 * t) + ',' + Math.round(212 + 43 * t) + ',' + Math.round(201 + 54 * t) + ')'; as[i].style.webkitTextStroke = (t * .055).toFixed(3) + 'em currentColor';
          as[i].style.transform = 'scale(' + (1 + .2 * t).toFixed(3) + ')'; as[i].classList.toggle('on', t > .5); ahora.push(as[i]);
        }
      }
      for (var k = 0; k < vivos.length; k++) if (ahora.indexOf(vivos[k]) < 0) { vivos[k].style.color = ''; vivos[k].style.transform = ''; vivos[k].classList.remove('on'); }
      vivos = ahora;
    }
    requestAnimationFrame(mira);
  })();
})();

/* área de clientes: de la pregunta a la entrada y al ejemplo */
(function () {
  var c = document.querySelector('[data-cli]'); if (!c) return;
  c.addEventListener('click', function (e) {
    var b = e.target.closest('[data-cli-ir]'); if (!b) return;
    [].forEach.call(c.querySelectorAll('[data-cli-paso]'), function (p) { p.hidden = p.getAttribute('data-cli-paso') !== b.getAttribute('data-cli-ir'); });
    c.scrollIntoView();
    if (b.getAttribute('data-cli-ir') === '2') {
      // las tiras calculan sus bolitas ahora que se ven, y suena la campanita de «fotos nuevas»
      window.dispatchEvent(new Event('resize'));
      try {
        var A = new (window.AudioContext || window.webkitAudioContext)(), t = A.currentTime;
        [[1318.5, 0], [1760, .16]].forEach(function (n) {
          var o = A.createOscillator(), g = A.createGain(); o.type = 'sine'; o.frequency.value = n[0];
          g.gain.setValueAtTime(0, t + n[1]); g.gain.linearRampToValueAtTime(.16, t + n[1] + .02); g.gain.exponentialRampToValueAtTime(.0001, t + n[1] + .9);
          o.connect(g); g.connect(A.destination); o.start(t + n[1]); o.stop(t + n[1] + 1);
        });
      } catch (x) {}
    }
  });
})();

/* petición de presupuesto: lo que el cliente rellena se convierte en un WhatsApp ya escrito */
(function () {
  var f = document.querySelector('[data-pide]'); if (!f) return;
  var GAS = 'https://script.google.com/macros/s/AKfycbyFaoc93znxgTEaiG9G5zVHDb7zYga9LZnqjXT3wDm_q9KAUZkBOqxoLnE75VB4B4UNFw/exec';   // PRUEBAS: guarda las fotos del presupuesto en Drive (D_COMERCIAL/D4_PRESUPUESTOS_RECIBIDOS, cuenta NEO)
  var n = f.querySelector('[data-pide-n]'), msg = f.querySelector('[data-pide-msg]'), fotos = f.elements.fotos;
  // fotos y planos elegidos: se ven en miniatura, se pueden quitar y se pueden ir añadiendo en varias veces
  var elegidos = [], MAXF = 8;
  function minis() {
    n.hidden = !elegidos.length; n.innerHTML = '';
    if (!elegidos.length) return;
    var caja = document.createElement('div'); caja.className = 'minis';
    elegidos.forEach(function (ft, i) {
      var m = document.createElement('div'), pdf = ft.type === 'application/pdf', im = document.createElement(pdf ? 'span' : 'img'), x = document.createElement('button');
      m.className = 'mini' + (pdf ? ' pdf' : '');
      if (pdf) im.textContent = 'PDF'; else { im.src = URL.createObjectURL(ft); im.alt = 'Foto ' + (i + 1); }
      x.type = 'button'; x.textContent = '✕'; x.setAttribute('aria-label', 'Quitar archivo ' + (i + 1));
      x.addEventListener('click', function () { elegidos.splice(i, 1); minis(); });
      m.appendChild(im); m.appendChild(x); caja.appendChild(m);
    });
    var t = document.createElement('span'); t.textContent = (elegidos.length === 1 ? '1 archivo' : elegidos.length + ' archivos') + '. Van dentro del WhatsApp.';
    n.appendChild(caja); n.appendChild(t);
  }
  fotos.addEventListener('change', function () {
    [].forEach.call(fotos.files, function (x) { if ((/^image\//.test(x.type) || x.type === 'application/pdf') && elegidos.length < MAXF) elegidos.push(x); });
    fotos.value = ''; minis();
  });
  function telOk(t) { var x = String(t).replace(/[\s().-]/g, ''); return /^(\+34|0034)?[6789]\d{8}$/.test(x) || /^(\+|00)(?!34)\d{8,15}$/.test(x); }   // España: 9 cifras; otro país: con su prefijo
  ['nombre', 'donde'].forEach(function (x) { f.elements[x].addEventListener('input', function () { if (this.value.trim()) this.closest('label').classList.remove('falta'); }); });
  ['modo', 'cuando'].forEach(function (x) { f.elements[x].addEventListener('change', function () { if (this.value) this.closest('label').classList.remove('falta'); }); });
  f.elements.tel.addEventListener('input', function () { if (telOk(this.value)) this.closest('label').classList.remove('falta'); });
  function mailOk(t) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(t).trim()); }
  f.elements.email.addEventListener('input', function () { if (!this.value.trim() || mailOk(this.value)) this.closest('label').classList.remove('falta'); });
  // «* requerido» pierde protagonismo (gris) en cuanto el campo está bien rellenado
  function hechos() {
    var val = function (x) { return (f.elements[x].value || '').trim(); };
    [['modo', !!val('modo')], ['donde', !!val('donde')], ['cuando', !!val('cuando')], ['nombre', !!val('nombre')], ['tel', telOk(val('tel'))], ['email', mailOk(val('email'))]].forEach(function (c) { f.elements[c[0]].closest('label').classList.toggle('ok', c[1]); });
  }
  f.addEventListener('input', hechos); f.addEventListener('change', hechos); hechos();
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = function (x) { return (f.elements[x].value || '').trim(); }, telVacio = !v('tel').replace(/^\+?\d{0,3}$/, ''), faltan = [];
    // obligatorio: cómo lo quieres, dónde, para cuándo, nombre y teléfono. «Cuéntanos» y el email, solo si quiere (el email, si lo pone, bien escrito)
    if (!v('modo')) faltan.push('modo'); if (!v('donde')) faltan.push('donde'); if (!v('cuando')) faltan.push('cuando'); if (!v('nombre')) faltan.push('nombre'); if (!telOk(v('tel'))) faltan.push('tel'); if (v('email') && !mailOk(v('email'))) faltan.push('email');
    ['modo', 'donde', 'cuando', 'nombre', 'tel', 'email'].forEach(function (x) { f.elements[x].closest('label').classList.toggle('falta', faltan.indexOf(x) > -1); });   // lo que falta, en rojo y parpadeando
    if (faltan.length) {
      var nom = { modo: 'cómo lo quieres', cuando: 'para cuándo', donde: 'dónde es la obra', nombre: 'tu nombre', tel: telVacio ? 'tu teléfono' : 'un teléfono válido', email: 'un email bien escrito' }, lista = faltan.map(function (x) { return nom[x]; });
      msg.hidden = false;
      msg.textContent = faltan.length === 1 && faltan[0] === 'tel' && !telVacio ? 'Ese teléfono no parece válido. Revísalo: 9 cifras, o con el prefijo de tu país.' : 'Nos falta ' + (lista.length > 1 ? lista.slice(0, -1).join(', ') + ' y ' + lista[lista.length - 1] : lista[0]) + ' para poder contestarte.';
      f.elements[faltan[0]].closest('label').scrollIntoView({ block: 'center', behavior: 'smooth' }); return;
    }
    var k = elegidos.length, arch = elegidos.slice();
    // el mensaje, con el formato de WhatsApp: *negrita* y _cursiva_. La línea de fotos se decide al final (con sus enlaces, si han subido)
    function mensaje(adj) {   // títulos en mayúscula y negrita, con su emoji delante; los adjuntos, al final, tras una línea de puntos
      var t = ['*¡HOLA, EQUIPO NEO CONTIGO!* 👋', 'Quiero un *presupuesto*.', '', '🏠 *¿QUÉ?*'];
      if (v('texto')) t.push(v('texto').replace(/\s*\n+\s*/g, ' '));
      t.push('Cómo: _' + v('modo') + '_');
      t.push('', '📍 *¿DÓNDE?*', v('donde'));
      t.push('', '🗓️ *¿CUÁNDO?*', v('cuando'));
      t.push('', '🙋 *CLIENTE*', v('nombre'), v('tel')); if (v('email')) t.push(v('email'));
      if (adj && adj.length) t = t.concat(['', '- - - - - - - - - - - - - - -', '📎 *ADJUNTOS*'], adj);
      t.push('', '_Enviado desde la web de NEO CONTIGO_');   // sin escribir el dominio: WhatsApp le pondría delante la tarjeta de la web
      return t.join('\n');
    }
    var base = ((document.querySelector('a[data-wa]') || {}).href || '').split('?')[0];
    msg.hidden = false;
    if (!k) {   // sin fotos: WhatsApp directo, con todo escrito
      msg.innerHTML = '<b>Se abre WhatsApp con todo escrito.</b> Pulsa enviar.';
      window.open(base + '?text=' + encodeURIComponent(mensaje([])), '_blank'); return;
    }
    // con fotos (19/12): primero suben a la carpeta de presupuestos y el WhatsApp se abre directo, con el enlace de cada una dentro del mensaje.
    // La pestaña se abre YA (con el toque del botón) para que el móvil no la bloquee, y se manda a WhatsApp cuando terminan de subir
    var w = window.open('', '_blank'), bot = f.querySelector('button[type=submit]');
    try { if (w) w.document.write('<meta name="viewport" content="width=device-width,initial-scale=1"><body style="margin:0;display:grid;place-items:center;height:100vh;background:#161616;color:#FFFFFF;font:400 18px system-ui,sans-serif">Subiendo tus fotos…</body>'); } catch (x) {}
    msg.innerHTML = '<b>Subiendo ' + (k === 1 ? 'tu archivo' : 'tus ' + k + ' archivos') + '…</b> En unos segundos se abre WhatsApp.'; bot.disabled = true;
    function aTexto(ft) {
      return new Promise(function (ok, mal) {
        if (ft.type === 'application/pdf') { if (ft.size > 4e6) return mal(); var r = new FileReader(); r.onload = function () { ok(r.result); }; r.onerror = mal; r.readAsDataURL(ft); return; }
        var u = URL.createObjectURL(ft), im = new Image();
        im.onload = function () { var q = Math.min(1, 1800 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * q); c.height = Math.round(im.height * q); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); ok(c.toDataURL('image/jpeg', .82)); };
        im.onerror = function () { URL.revokeObjectURL(u); mal(); }; im.src = u;
      });
    }
    Promise.all(arch.map(function (ft, i) {
      return aTexto(ft).then(function (du) { return fetch(GAS, { method: 'POST', body: JSON.stringify({ clave: 'neo-pruebas-2026', tipo: 'presupuestos', obra: 'web', quien: v('nombre'), n: i + 1, datos: du }) }); })
        .then(function (r) { return r.json(); }).catch(function () { return { ok: false }; });
    })).then(function (rs) {
      // cada adjunto va con su nombre («Imagen 1», «Documento 1») y un enlace corto de la casa, que abre el archivo guardado
      var ni = 0, nd = 0, urls = rs.filter(function (r) { return r && r.ok && (r.k || r.url); });
      var fot = urls.length ? urls.map(function (r) { return (r.pdf ? 'Documento ' + (++nd) : 'Imagen ' + (++ni)) + ': ' + (r.k ? 'https://neocontigo.es/v/?' + r.k : r.url); }) : ['_' + k + (k === 1 ? ' archivo: te lo mando' : ' archivos: te los mando') + ' ahora por aquí_'];
      var u = base + '?text=' + encodeURIComponent(mensaje(fot));
      bot.disabled = false;
      msg.innerHTML = urls.length === k ? '<b>Fotos subidas. Se abre WhatsApp con todo escrito.</b> Pulsa enviar.' : '<b>Se abre WhatsApp con todo escrito.</b> ' + (urls.length ? 'Alguna foto no ha subido: ' : 'Las fotos no han podido subir: ') + 'añádela ahí mismo con el clip.';
      if (w && !w.closed) w.location.href = u; else location.href = u;
    });
  });
})();

/* visor: con dos dedos se amplía la foto (la página en sí ya no admite zoom); doble toque vuelve al tamaño normal */
(function () {
  var d = document, pts = {}, z = 1, x = 0, y = 0, d0 = 0, z0 = 1, c0 = null, img = null;
  function pon() { if (img) img.style.transform = z > 1.01 ? 'translate(' + x + 'px,' + y + 'px) scale(' + z + ')' : ''; }
  function limpia() { z = 1; x = y = 0; pon(); pts = {}; }
  d.addEventListener('pointerdown', function (e) {
    var duo = e.target.closest && e.target.closest('.visor .duo.sola'); if (!duo) return;
    var i = duo.querySelector('.des'); if (i !== img) { limpia(); img = i; }
    pts[e.pointerId] = [e.clientX, e.clientY];
    var k = Object.keys(pts);
    if (k.length === 2) { var a = pts[k[0]], b = pts[k[1]]; d0 = Math.hypot(a[0] - b[0], a[1] - b[1]); z0 = z; }
    else if (k.length === 1 && z > 1.01) c0 = [e.clientX - x, e.clientY - y];
  }, true);
  d.addEventListener('pointermove', function (e) {
    if (!pts[e.pointerId] || !img) return; pts[e.pointerId] = [e.clientX, e.clientY];
    var k = Object.keys(pts);
    if (k.length === 2 && d0) { var a = pts[k[0]], b = pts[k[1]]; z = Math.max(1, Math.min(4, z0 * Math.hypot(a[0] - b[0], a[1] - b[1]) / d0)); if (z <= 1.01) x = y = 0; pon(); e.stopPropagation(); }
    else if (k.length === 1 && z > 1.01 && c0) { x = e.clientX - c0[0]; y = e.clientY - c0[1]; pon(); e.stopPropagation(); }
  }, true);
  function fin(e) { var era = z > 1.01; delete pts[e.pointerId]; d0 = 0; c0 = null; if (era) e.stopPropagation(); }
  d.addEventListener('pointerup', fin, true); d.addEventListener('pointercancel', fin, true);
  d.addEventListener('dblclick', function (e) { if (e.target.closest && e.target.closest('.visor .duo')) limpia(); });
  d.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('.visor button')) limpia(); }, true);
})();

/* desplegables propios: cada <select> se queda dentro (guarda el valor y sigue valiendo para el formulario) y lo que se ve y se toca es nuestro */
(function () {
  var d = document;
  function cora(o) { return '<svg class="cora-i" viewBox="-10 -10 128 128" aria-hidden="true"><path d="' + o.getAttribute('data-cora') + '" transform="rotate(14 54 50)"/></svg>'; }   // el corazón de CONTIGO, con su misma inclinación
  function viste(s) {
    if (s.getAttribute('data-ok') || s.multiple || s.hasAttribute('data-nativo')) return;   // data-nativo: se queda como desplegable del sistema (unidad de un gasto)
    s.setAttribute('data-ok', '1'); s.tabIndex = -1;
    var c = d.createElement('div'); c.className = 'sel' + (s.classList.contains('emp-ud') ? ' sel-ud' : '');
    var b = d.createElement('button'); b.type = 'button'; b.className = 'sel-b'; b.setAttribute('aria-haspopup', 'listbox'); b.setAttribute('aria-expanded', 'false'); b.innerHTML = '<span></span><i></i>';
    var l = d.createElement('ul'); l.className = 'sel-l'; l.setAttribute('role', 'listbox'); l.hidden = true;
    function pinta() {
      var o = s.options[s.selectedIndex]; b.firstChild.textContent = o ? o.text : ''; if (o && o.getAttribute('data-cora')) b.firstChild.insertAdjacentHTML('beforeend', cora(o)); b.classList.toggle('vacio', !o || o.value === '');
      [].forEach.call(l.children, function (li) { li.setAttribute('aria-selected', String(+li.getAttribute('data-i') === s.selectedIndex)); });
    }
    [].forEach.call(s.options, function (o, i) {
      if (o.value === '' && i === 0 && s.options.length > 1 && /elige/i.test(o.text)) return;   // la invitación no es una opción
      var li = d.createElement('li'); li.setAttribute('role', 'option'); li.tabIndex = -1; li.setAttribute('data-i', i); li.textContent = o.text; if (o.getAttribute('data-cora')) li.insertAdjacentHTML('beforeend', cora(o)); l.appendChild(li);
    });
    function abre(si) { l.hidden = !si; c.classList.toggle('ab', si); b.setAttribute('aria-expanded', String(si)); }
    b.addEventListener('click', function (e) { e.preventDefault(); abre(l.hidden); });
    l.addEventListener('click', function (e) {
      var li = e.target.closest('li'); if (!li) return; e.preventDefault();
      s.selectedIndex = +li.getAttribute('data-i'); pinta(); abre(false); s.dispatchEvent(new Event('change', { bubbles: true }));
    });
    c.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { abre(false); b.focus(); }
      else if ((e.key === 'Enter' || e.key === ' ') && e.target.tagName === 'LI') { e.preventDefault(); e.target.click(); b.focus(); }
      else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault(); if (l.hidden) abre(true);
        var k = [].indexOf.call(l.children, d.activeElement) + (e.key === 'ArrowDown' ? 1 : -1); k = Math.max(0, Math.min(l.children.length - 1, k)); l.children[k].focus();
      }
    });
    d.addEventListener('click', function (e) { if (!c.contains(e.target)) abre(false); });
    s.addEventListener('change', pinta);
    c.appendChild(b); c.appendChild(l); s.parentNode.insertBefore(c, s); pinta();
  }
  function todos() { [].forEach.call(d.querySelectorAll('select'), viste); }
  todos();
  if (window.MutationObserver) new MutationObserver(todos).observe(d.body, { childList: true, subtree: true });   // los formularios que pinta el área de empresa
})();

/* con una sesión abierta (área de clientes o de empresa), en el menú de la web la casilla «Equipo» pasa a ser el camino de vuelta: «Mi obra» o «Empresa» */
(function () {
  var a = document.querySelector('.menu a.eq'); if (!a) return;
  var cli = null, emp = false; try { cli = localStorage.getItem('neo-cli'); emp = sessionStorage.getItem('neo-emp') === '1'; } catch (e) {}
  if (!cli && !emp) return;
  a.textContent = cli ? 'Mi obra' : 'Empresa'; a.removeAttribute('aria-current'); a.classList.add('mia');
  a.setAttribute('href', a.getAttribute('href').replace(/equipo\/?$/, cli ? 'clientes/' : 'empresa/'));
})();

;(function(){var m=/[?&]neo=(byn|negativo|negro|claroscuro|cristal)/.exec(location.search);if(m)document.documentElement.classList.add({byn:'neo-byn',negativo:'neo-neg',negro:'neo-negro',claroscuro:'neo-claro',cristal:'neo-cristal'}[m[1]]);})();
