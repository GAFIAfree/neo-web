/* NEO · interacción. Sin librerías. */
(function () {
  // EN_PRUEBAS = true: ni el formulario ni WhatsApp envían nada (versión provisional).
  var EN_PRUEBAS = true;
  var NPARES = 8;
  var d = document;
  var SRC = d.currentScript && d.currentScript.src || '';
  var BASE = SRC.replace(/site\.js.*$/, ''), VQ = (SRC.match(/\?v=\d+/) || [''])[0];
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
      var on = menu.classList.toggle('abierto');
      abre.setAttribute('aria-expanded', on);
      abre.firstChild.textContent = on ? 'Cerrar' : 'Menú';
      d.body.style.overflow = on ? 'hidden' : '';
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
      var dentro = false;
      try { dentro = d.referrer && new URL(d.referrer).origin === location.origin || sessionStorage.getItem('neo-nav') === '1'; } catch (x) {}
      if (dentro && history.length > 1) { e.preventDefault(); history.back(); return; }
      try { if (sessionStorage.getItem('neo-vuelta') != null) sessionStorage.setItem('neo-volviendo', '1'); } catch (x) {}
    });
  });
  try { sessionStorage.setItem('neo-nav', '1'); } catch (x) {}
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
    figs.forEach(function (f, n) {
      var b = d.createElement('button');
      b.type = 'button'; b.setAttribute('aria-label', 'Foto ' + (n + 1));
      b.addEventListener('click', function () { ir(n); });
      puntos.appendChild(b);
      pon(f.querySelector('.duo'), ANT);
    });
    var bs = puntos.querySelectorAll('button');
    function ir(n) {
      clearTimeout(t);
      figs[i].classList.remove('on'); bs[i].removeAttribute('aria-current');
      i = (n + figs.length) % figs.length;
      figs[i].classList.add('on'); bs[i].setAttribute('aria-current', 'true');
      var duo = figs[i].querySelector('.duo');
      pon(duo, ANT);
      if (parado || !visible) return;
      t = setTimeout(function () {
        mueve(duo, DES, 1700, function () { t = setTimeout(function () { if (!parado && visible) ir(i + 1); }, 2400); });
      }, 1500);
    }
    function sigue() { parado = false; ir(i); }
    // el dedo o el ratón mueven la diagonal; al soltar, sigue solo
    var x0, y0, movido, tr;
    pase.addEventListener('pointerdown', function (e) {
      if (e.target.closest('.puntos')) return;
      x0 = e.clientX; y0 = e.clientY; movido = false; parado = true;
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
      if (toque && e.type === 'pointerup') { abre_visor(+figs[i].querySelector('.duo').dataset.par); return; }
      tr = setTimeout(sigue, 2800);
    }
    pase.addEventListener('pointerup', suelta);
    pase.addEventListener('pointercancel', suelta);
    pase.addEventListener('pointerleave', suelta);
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
  var visor, vduo, vnum, vi = 1, vt;
  function img(n, tipo) { return BASE + 'img/par-' + ('0' + n).slice(-2) + '-' + tipo + '.jpg' + VQ; }
  function monta_visor() {
    visor = d.createElement('div');
    visor.className = 'visor'; visor.setAttribute('role', 'dialog'); visor.setAttribute('aria-modal', 'true'); visor.setAttribute('aria-label', 'Fotos de antes y después');
    visor.innerHTML = '<div class="duo"><img class="des" alt=""><img class="ant" alt="">' +
      '<svg class="corte" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><line x1="68" y1="0" x2="32" y2="100"/></svg>' +
      '<span class="et a mono">Antes</span><span class="et b mono">Después</span></div>' +
      '<div class="nav"><button class="pr" type="button"><b>‹</b>Anterior</button><span class="num mono"></span><button class="sg" type="button">Siguiente<b>›</b></button></div>' +
      '<p class="ayuda">Mueve el dedo sobre la foto para ver el antes y el después</p>' +
      '<button class="x" type="button" aria-label="Cerrar">✕</button>';
    d.body.appendChild(visor);
    vduo = visor.querySelector('.duo'); vnum = visor.querySelector('.num');
    visor.querySelector('.x').addEventListener('click', cierra_visor);
    visor.querySelector('.pr').addEventListener('click', function () { muestra(vi - 1); });
    visor.querySelector('.sg').addEventListener('click', function () { muestra(vi + 1); });
    visor.addEventListener('click', function (e) { if (e.target === visor) cierra_visor(); });
    d.addEventListener('keydown', function (e) {
      if (!visor.classList.contains('on')) return;
      if (e.key === 'Escape') cierra_visor();
      if (e.key === 'ArrowLeft') muestra(vi - 1);
      if (e.key === 'ArrowRight') muestra(vi + 1);
    });
    // el dedo mueve la diagonal; las fotos se pasan solo con los botones
    var baja = false;
    function lleva(e) { var r = vduo.getBoundingClientRect(); pon(vduo, (e.clientX - r.left) / r.width * 136 - 18); }
    vduo.addEventListener('pointerdown', function (e) {
      baja = true; clearTimeout(vt); cancelAnimationFrame(vduo._raf);
      try { vduo.setPointerCapture(e.pointerId); } catch (x) {}
      lleva(e);
    });
    vduo.addEventListener('pointermove', function (e) { if (baja) lleva(e); });
    vduo.addEventListener('pointerup', function () { baja = false; });
    vduo.addEventListener('pointercancel', function () { baja = false; });
  }
  function muestra(n) {
    vi = (n - 1 + NPARES) % NPARES + 1;
    vduo.querySelector('.des').src = img(vi, 'despues');
    vduo.querySelector('.ant').src = img(vi, 'antes');
    vnum.textContent = vi + ' / ' + NPARES;
    clearTimeout(vt); cancelAnimationFrame(vduo._raf); pon(vduo, ANT);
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
        dice = tb.querySelector('.dice'), mat = tb.querySelector('.mat input'), TODO = 'Todo incluido. Quita lo que no quieras: el total cambia y lo ves al momento.';
    function factor(f, tope) {
      var k = 0, alts = f.querySelectorAll('.op[role=radio]');
      if (!alts.length) return 1;
      alts.forEach(function (o) { var v = +o.dataset.f; if (tope ? v > k : o.getAttribute('aria-checked') === 'true') k = v; });
      f.querySelectorAll('.op.mas').forEach(function (o) { if (tope || o.getAttribute('aria-checked') === 'true') k += +o.dataset.f; });
      return k;
    }
    var MAX = 0; filas.forEach(function (f) { MAX += f.dataset.peso * factor(f, true); });
    function tipo() { return tb.querySelector('.tipos [aria-pressed=true]').dataset.tipo; }
    function subt(i) { filas.forEach(function (f) { var sm = f.querySelector('small'); sm.textContent = sm.dataset.d.split('|')[i]; }); }
    function pon_fila(f, on, txt) {
      f.dataset.on = on ? 1 : 0;
      var e = f.querySelector('.est'); f.querySelector('.abre').setAttribute('aria-pressed', on); e.textContent = on ? 'incluida' : (txt || 'fuera');
    }
    var elige = tb.querySelector('.elige'), ms = tb.querySelectorAll('.m');
    function pinta_m(msg) {
      var n = 0; ms.forEach(function (b) { if (b.getAttribute('aria-pressed') === 'true') n++; });
      barra.style.width = (n / ms.length * 100) + '%';
      cuenta.textContent = n + ' de ' + ms.length + ' los elegimos juntos';
      dice.textContent = msg || '';
    }
    ms.forEach(function (b) {
      b.addEventListener('click', function () {
        var on = b.getAttribute('aria-pressed') !== 'true', nm = b.querySelector('.nom').firstChild.textContent;
        b.setAttribute('aria-pressed', on);
        b.querySelector('.est').textContent = on ? 'juntos' : 'ya lo tengo';
        pinta_m(on ? '«' + nm + '»: te enseñamos opciones y calidades que encajan en tu presupuesto.' : '«' + nm + '»: perfecto, lo traes tú elegido y nosotros lo colocamos.');
      });
    });
    function pinta(msg) {
      if (tb.classList.contains('ayuda')) return pinta_m(msg);
      var suma = 0, n = 0;
      filas.forEach(function (f) { if (f.dataset.on === '1') { suma += f.dataset.peso * factor(f); n++; } });
      barra.style.width = (suma / MAX * 100 * (mat.checked ? 0.62 : 1)) + '%';
      tb.classList.toggle('mio', mat.checked);
      cuenta.textContent = n + ' de ' + filas.length + ' partidas' + (mat.checked ? ' · material tuyo' : '');
      dice.textContent = msg || (n === filas.length ? TODO : '');
    }
    filas.forEach(function (f) {
      var nom = f.querySelector('.nom').firstChild.textContent, abre = f.querySelector('.abre'), ops = f.querySelector('.ops');
      abre.addEventListener('click', function () {
        var on = f.dataset.on !== '1';
        pon_fila(f, on);
        pinta(on ? '«' + nom + '» vuelve a entrar. El total sube, y lo ves.' : 'Has quitado «' + nom + '». Sin problema: el total baja y nos adaptamos a ti.');
      });
      f.querySelectorAll('.op').forEach(function (o) {
        o.addEventListener('click', function () {
          var antes = factor(f), nm = o.querySelector('span').textContent;
          if (o.getAttribute('role') === 'radio') f.querySelectorAll('.op[role=radio]').forEach(function (x) { x.setAttribute('aria-checked', x === o); });
          else o.setAttribute('aria-checked', o.getAttribute('aria-checked') !== 'true');
          if (f.dataset.on !== '1') pon_fila(f, true);
          var dif = factor(f) - antes;
          pinta('«' + nm + '»: ' + (dif > 0 ? 'el total sube un poco.' : dif < 0 ? 'el total baja.' : 'elegido.') + ' Tú decides qué entra.');
        });
      });
    });
    var tipos = tb.querySelectorAll('.tipos button');
    var TXT = {
      llave: 'Llave en mano: nos ocupamos de todo, del diseño a la última llave. Un solo equipo y un solo presupuesto.',
      mano: 'Solo mano de obra: tú compras los materiales y nosotros los colocamos. Va todo separado.',
      ayuda: 'Te acompañamos a elegirlos, con calidades que encajan en tu presupuesto. Los compras tú o nosotros, como prefieras.',
      fases: 'Por fases: empezamos por lo que más urge y el resto, cuando tú quieras. Las partidas apagadas quedan para después.'
    };
    tipos.forEach(function (b) {
      b.addEventListener('click', function () {
        tipos.forEach(function (o) { o.setAttribute('aria-pressed', o === b); });
        var t = b.dataset.tipo, despues = t === 'fases' ? [4, 6, 7] : [];
        filas.forEach(function (f, n) { pon_fila(f, despues.indexOf(n) < 0, 'más adelante'); });
        subt(['llave', 'mano', 'ayuda', 'fases'].indexOf(t));
        mat.checked = t === 'mano';
        tb.classList.toggle('ayuda', t === 'ayuda'); elige.hidden = t !== 'ayuda';
        tb.querySelector('.t span').textContent = t === 'ayuda' ? 'MATERIALES' : 'TOTAL';
        pinta(TXT[t]);
      });
    });
    mat.addEventListener('change', function () {
      if (tipo() !== 'ayuda' && tipo() !== 'fases') subt(mat.checked ? 1 : 0);
      pinta(mat.checked ? 'Tú compras el material y nosotros ponemos la mano de obra. Va todo separado.' : 'El material lo ponemos nosotros, cada cosa con su precio.');
    });
    pinta();
  });

  // ---------- «tengo ya el diseño»: se salta ese paso
  var tengo = d.querySelector('[data-tengo]'), saltas = d.querySelectorAll('.paso .salta');
  function diseno(si) {
    try { sessionStorage.setItem('neo-diseno', si ? '1' : ''); } catch (x) {}
    if (tengo) {
      tengo.checked = si;
      var l = tengo.parentNode.lastElementChild;
      l.innerHTML = si ? 'Tengo ya el diseño <span class="nota">· perfecto: lo presupuestamos y lo construimos</span>' : 'Tengo ya el diseño';
    }
    saltas.forEach(function (b) {
      b.setAttribute('aria-pressed', si);
      b.closest('.paso').classList.toggle('fuera', si);
      b.textContent = si ? 'Paso saltado · volver a incluir' : 'Ya tengo el diseño: saltar';
    });
  }
  if (tengo) tengo.addEventListener('change', function () { diseno(tengo.checked); });
  saltas.forEach(function (b) { b.addEventListener('click', function () { diseno(b.getAttribute('aria-pressed') !== 'true'); }); });
  try { if (sessionStorage.getItem('neo-diseno') === '1') diseno(true); } catch (x) {}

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
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (EN_PRUEBAS) { avisa('Versión de pruebas: el formulario todavía no envía nada.'); return; }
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
})();
