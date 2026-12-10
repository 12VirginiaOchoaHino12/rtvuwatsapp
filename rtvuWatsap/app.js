(function () {
  'use strict';

  /* ============================================================
     PROGRAMAS BASE
     {FECHA} y {ENLACE} se reemplazan solos al copiar o compartir.
     ============================================================ */
  var PIE_TARDE =
    '📺 Señal abierta, Canal 13.1 HD\n' +
    '📡 Coteor Cable 18\n' +
    '🛰️ TiGO Cable 13\n' +
    '📶 TEVEnet Bolivia 18';

  var PIE_TARDE_NEGRITA =
    '📺 *Señal abierta, Canal 13.1 HD*\n' +
    '📡 *Coteor Cable 18*\n' +
    '🛰️ *TiGO Cable 13*\n' +
    '📶 *TEVEnet Bolivia 18*';

  var PROGRAMAS = [
    /* ---------- TARDE ---------- */
    {
      id: 'noticiero-central', turno: 't', nombre: 'Noticiero Central',
      texto:
        '🔴 *En Vivo | RTvU | Noticiero Central*\n' +
        '📆 {FECHA} 💯\n\n' +
        'Cierra tu jornada con el resumen de los hechos locales, universitarios y de coyuntura que marcaron el día. 📍🏫⚖️\n\n' +
        'Únete aquí:👇🏻\n> {ENLACE}\n\n' +
        'Sigue nuestra emisión aquí:\n' + PIE_TARDE
    },
    {
      id: 'transmision-de-conocimientos', turno: 't', nombre: 'Transmisión de conocimientos',
      texto:
        '🔴 *En Vivo | RTvU | Transmisión de conocimientos*🗞️\n' +
        '📅 {FECHA}\n\n' +
        'Disfruta de nuestra cobertura especial de ferias y expo ferias académicas, donde el talento, la creatividad y el compromiso de estudiantes y docentes se hacen presentes🎥📚\n\n' +
        '*Únete aquí:*👇🏻\n> {ENLACE}\n\n' +
        '*Sigue nuestra emisión aquí:*\n' + PIE_TARDE_NEGRITA
    },
    {
      id: 'con-propia-voz', turno: 't', nombre: 'Con Propia Voz en RTvU',
      texto:
        '🔴 *En Vivo | RTvU | Con Propia Voz en RTvU* 📆 {FECHA}💯\n\n' +
        'Disfruta de arte, música y danza en directo, junto a charlas didácticas que destacan el talento y la identidad de la juventud orureña. 🖤💃🎶\n\n' +
        'Únete aquí:👇🏻\n> {ENLACE}\n\n' +
        'Sigue nuestra emisión aquí:\n' + PIE_TARDE
    },
    {
      id: 'ciencia-a-tu-alcance', turno: 't', nombre: 'Ciencia a tu Alcance',
      texto:
        '🔴 *En Vivo | RTvU | Ciencia a tu Alcance* 🔬\n' +
        '📅 {FECHA}. “Ciencia a tu Alcance” celebra un año acercando la ciencia, el conocimiento y la innovación a la población. 📚✨\n' +
        'Únete aquí:👇🏻\n\n> {ENLACE}\n\n' +
        '*Sigue nuestra emisión:*\n' +
        '*📺 Canal 13.1 HD*\n*📡 Coteor 18*\n*🛰️ TiGO 13*\n*📶 TEVEnet Bolivia 18*'
    },
    {
      id: 'aa', turno: 't', nombre: 'AA',
      texto:
        '🔴 *En Vivo | RTvU | AA*🗞️\n' +
        '📅 {FECHA}\n\n' +
        '💬 Historias reales, testimonios sinceros y experiencias de recuperación que inspiran esperanza. ❤️\n\n' +
        '*Únete aquí:*👇🏻\n> {ENLACE}\n\n' +
        '*Sigue nuestra emisión aquí:*\n' + PIE_TARDE_NEGRITA
    },
    {
      id: 'la-uto-informa', turno: 't', nombre: 'La UTO Informa',
      texto:
        '🔴 *En Vivo | RTvU | La UTO Informa*\n' +
        '📆 {FECHA}💯\n\n' +
        'Infórmate sobre el acontecer académico, institucional y social de la Universidad Técnica de Oruro, con cobertura completa de todas nuestras facultades. ☕\n\n' +
        'Únete aquí:👇🏻\n> {ENLACE}\n\n' +
        'Sigue nuestra emisión aquí:\n' + PIE_TARDE
    },
    {
      id: 'oruro-tradicion-y-cultura', turno: 't', nombre: 'Oruro Tradición y Cultura',
      texto:
        '*🔴 Oruro Tradición y Cultura┃{FECHA}┃ RTvU*\n\n' +
        'Descubre la riqueza de nuestra cultura, la música, costumbres y danzas tradicionales que se unen para ofrecerte un programa lleno de identidad y tradición.\n\n' +
        'Disfruta del programa completo en vivo aquí:\n\n> {ENLACE}\n\n' +
        'Sigue nuestra emisión en:\n' +
        '*📺 _Señal abierta, Canal 13.1 HD_*\n*📡 _Coteor Cable 18_*\n*🛰️ _TiGO Cable 13_*\n*📶 _TEVEnet Bolivia 18_*'
    },

    /* ---------- MAÑANA ---------- */
    {
      id: 'a-primera-hora', turno: 'm', nombre: 'A Primera Hora',
      texto:
        '🔴 *En Vivo | RTvU | A Primera Hora*\n' +
        '📆 {FECHA} 💯\n' +
        '☕Tu mañana comienza con la mejor información.\n\n' +
        '> {ENLACE}\n\n' +
        '👉🏻 *Sigue nuestra emisión.*'
    },
    {
      id: 'expreso-de-las-mananas', turno: 'm', nombre: 'El Expreso de las Mañanas',
      texto:
        '🔴 *En Vivo | RTvU | El Expreso de las Mañanas* ☀️\n' +
        '📅 {FECHA}\n\n' +
        '🌟 Despierta con la mejor energía junto a El Expreso de las Mañanas, la revista televisiva que te acompaña con la mejor combinación de 🎵 música, 📰 noticias, ⚽ fútbol, 👨‍🍳 cocina y entretenimiento en un programa dinámico pensado para toda la familia.\n\n' +
        '*Únete aquí:* 👇🏻\n> {ENLACE}\n\n' +
        '*Sigue nuestra emisión.*'
    },
    {
      id: 'agenda-rtvu', turno: 'm', nombre: 'Agenda RTvU',
      texto:
        '🔴 *En Vivo | RTvU | Agenda RTvU*📋\n' +
        '📅 {FECHA}\n\n' +
        '☀️ 🎓 Conoce toda la agenda universitaria, local y departamental de Oruro.\n\n' +
        '*Únete aquí:* 👇🏻\n> {ENLACE}\n\n' +
        '*Sigue nuestra emisión.*'
    },
    {
      id: 'diario-de-familia', turno: 'm', nombre: 'Diario de Familia',
      texto:
        '🔴 *En Vivo | RTvU | Diario de Familia* 👨‍👩‍👧‍👦\n' +
        '📅 {FECHA}\n\n' +
        '¡Acompáñanos a compartir la alegría de la familia! 🍳\n\n' +
        '*Únete aquí:*👇🏻\n> {ENLACE}\n\n' +
        '*Sigue nuestra emisión.*'
    },
    {
      id: 'noticiero-meridiano', turno: 'm', nombre: 'Noticiero Meridiano',
      texto:
        '🔴 *En Vivo | RTvU | Noticiero Meridiano*🗞️\n' +
        '📅 {FECHA}\n\n' +
        'Información coyuntural al instante. Los hechos más relevantes de la jornada local y universitaria bajo una mirada objetiva. 🏛️📢\n\n' +
        '*Únete aquí:*👇🏻\n> {ENLACE}\n\n' +
        '*Sigue nuestra emisión.*'
    }
  ];

  var TURNOS = {
    m: { titulo: 'Programas de la mañana', icono: '☀️' },
    t: { titulo: 'Programas de la tarde', icono: '🌙' }
  };

  var TEXTO_NUEVO =
    '🔴 *En Vivo | RTvU | NOMBRE DEL PROGRAMA*\n' +
    '📅 {FECHA}\n\n' +
    'Escribe aquí la descripción del programa.\n\n' +
    '*Únete aquí:*👇🏻\n> {ENLACE}\n\n' +
    '*Sigue nuestra emisión.*';

  /* ============================================================
     FECHA
     ============================================================ */
  var DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio',
    'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

  function fechaTexto(d) {
    return DIAS[d.getDay()] + ', ' + d.getDate() + ' de ' + MESES[d.getMonth()] + ' de ' + d.getFullYear();
  }
  function claveDia(d) {
    var m = d.getMonth() + 1, dia = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (dia < 10 ? '0' : '') + dia;
  }

  /* ============================================================
     DATOS GUARDADOS EN EL CELULAR
     ============================================================ */
  var KEY = 'metartvu.v1';
  var estado = { textos: {}, enlaces: {}, propios: [], colores: {}, ajustes: {} };

  function cargar() {
    try {
      var g = JSON.parse(localStorage.getItem(KEY));
      if (g) {
        estado.textos = g.textos || {};
        estado.enlaces = g.enlaces || {};
        estado.propios = g.propios || [];
        estado.colores = g.colores || {};
        estado.ajustes = g.ajustes || {};
      }
    } catch (e) { /* sin datos guardados */ }
  }
  function guardar() {
    try { localStorage.setItem(KEY, JSON.stringify(estado)); } catch (e) { /* ignorar */ }
  }

  function programasDe(turno) {
    return PROGRAMAS.concat(estado.propios).filter(function (p) { return p.turno === turno; });
  }
  function buscar(id) {
    var todos = PROGRAMAS.concat(estado.propios);
    for (var i = 0; i < todos.length; i++) if (todos[i].id === id) return todos[i];
    return null;
  }
  function esPropio(p) { return estado.propios.indexOf(p) !== -1; }
  function textoDe(p) {
    return Object.prototype.hasOwnProperty.call(estado.textos, p.id) ? estado.textos[p.id] : p.texto;
  }
  function enlaceDe(p) { return (estado.enlaces[p.id] || {}).url || ''; }
  function estadoEnlace(p) {
    var e = estado.enlaces[p.id];
    if (!e || !e.url) return 'falta';
    return e.dia === claveDia(new Date()) ? 'hoy' : 'viejo';
  }
  function mensajeDe(p, conMarcador) {
    var url = enlaceDe(p) || (conMarcador ? '[PEGA AQUÍ EL ENLACE]' : '');
    return textoDe(p)
      .split('{FECHA}').join(fechaTexto(new Date()))
      .split('{ENLACE}').join(url);
  }

  /* ============================================================
     AYUDAS
     ============================================================ */
  function h(tag, props) {
    var el = document.createElement(tag);
    props = props || {};
    Object.keys(props).forEach(function (k) {
      var v = props[k];
      if (k === 'class') el.className = v;
      else if (k === 'text') el.textContent = v;
      else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), v);
      else if (v !== null && v !== undefined) el.setAttribute(k, v);
    });
    for (var i = 2; i < arguments.length; i++) {
      var c = arguments[i];
      if (c === null || c === undefined || c === false) continue;
      el.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    }
    return el;
  }

  var toastTimer;
  function aviso(texto) {
    var t = document.getElementById('toast');
    t.textContent = texto;
    t.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('visible'); }, 2200);
  }

  function copiarTexto(texto) {
    function plan_b() {
      var ta = document.createElement('textarea');
      ta.value = texto;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, texto.length);
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      return ok;
    }
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(texto).then(function () { return true; }, function () { return plan_b(); });
    }
    return Promise.resolve(plan_b());
  }

  function extraerEnlace(texto) {
    var m = /https?:\/\/[^\s]+/.exec(texto || '');
    return m ? m[0] : (texto || '').trim();
  }

  function pantalla() {
    var app = document.getElementById('app');
    while (app.firstChild) app.removeChild(app.firstChild);
    window.scrollTo(0, 0);
    return app;
  }
  function ir(hash) { location.hash = hash; }

  function barra(titulo, atras, envivo) {
    return h('div', { class: 'barra' },
      h('button', { class: 'volver', 'aria-label': 'Volver', onclick: function () { ir(atras); }, text: '←' }),
      h('h1', { text: titulo }),
      envivo ? h('span', { class: 'envivo', text: 'EN VIVO' }) : null);
  }
  function pantallaConBarra(titulo, atras, envivo) {
    var raiz = pantalla();
    raiz.appendChild(barra(titulo, atras, envivo));
    var cuerpo = h('div', { class: 'cuerpo' });
    raiz.appendChild(cuerpo);
    return cuerpo;
  }
  function inicialDe(nombre) {
    var m = nombre.match(/[A-Za-zÁÉÍÓÚÑáéíóúñ0-9]/);
    return m ? m[0].toUpperCase() : '•';
  }

  /* ============================================================
     PANTALLAS
     ============================================================ */
  /* ============================================================
     COLORES DE LOS PROGRAMAS (cada persona elige los suyos)
     ============================================================ */
  var COLORES = [
    ['Azul eléctrico', '#1f5bff'], ['Rojo fuego', '#ff2d3d'], ['Naranja', '#ff8a00'],
    ['Amarillo', '#ffc400'], ['Verde neón', '#19d46b'], ['Turquesa', '#00c2c7'],
    ['Celeste', '#12b5ff'], ['Morado', '#8a3ffc'], ['Magenta', '#e91e8c'],
    ['Rosa', '#ff5fa2'], ['Marino', '#0a2a7a'], ['Grafito', '#2a3350']
  ];

  function hexARgb(hex) {
    var n = parseInt(hex.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function rgbAHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    var mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, hh = 0, ss = 0;
    if (mx !== mn) {
      var d = mx - mn;
      ss = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
      if (mx === r) hh = (g - b) / d + (g < b ? 6 : 0);
      else if (mx === g) hh = (b - r) / d + 2;
      else hh = (r - g) / d + 4;
      hh *= 60;
    }
    return [hh, ss * 100, l * 100];
  }
  function hslAHex(hh, ss, ll) {
    ss /= 100; ll /= 100;
    var k = function (n) { return (n + hh / 30) % 12; };
    var a = ss * Math.min(ll, 1 - ll);
    var f = function (n) {
      var v = ll - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
      var x = Math.round(v * 255).toString(16);
      return x.length < 2 ? '0' + x : x;
    };
    return '#' + f(0) + f(8) + f(4);
  }
  // Del color elegido saca: más claro (c1), base oscurecida (c2), borde fuerte (c3) y color del texto (t).
  function estiloColor(hex) {
    var rgb = hexARgb(hex), hsl = rgbAHsl(rgb[0], rgb[1], rgb[2]);
    var c1 = hslAHex(hsl[0], Math.min(100, hsl[1] + 5), Math.min(88, hsl[2] + 12));
    var c2 = hslAHex(hsl[0], hsl[1], Math.max(12, hsl[2] - 14));
    var c3 = hslAHex(hsl[0], Math.min(100, hsl[1] + 10), Math.max(10, hsl[2] - 30));
    var lum = (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255;
    var t = lum > 0.5 ? '#10182b' : '#ffffff';
    return '--c:' + hex + ';--c1:' + c1 + ';--c2:' + c2 + ';--c3:' + c3 + ';--t:' + t +
      ';--g:linear-gradient(135deg,' + c1 + ',' + c2 + ')';
  }
  function colorDe(p) { return estado.colores[p.id] || ''; }

  /* ============================================================
     FONDO ANIMADO (burbujas)
     ============================================================ */
  function animacionActiva() {
    if (typeof estado.ajustes.animar === 'boolean') return estado.ajustes.animar;
    var reducir = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return !reducir;
  }
  function crearBurbujas() {
    var f = document.getElementById('fondo');
    if (!f) {
      f = h('div', { id: 'fondo', 'aria-hidden': 'true' });
      document.body.insertBefore(f, document.getElementById('app'));
    }
    if (f.childNodes.length) return;
    var clases = ['az', 'ro', 'ci', 'az', 'ro', 'ci', 'az'];
    for (var i = 0; i < 16; i++) {
      var b = document.createElement('i');
      var tam = 28 + Math.random() * 110;
      b.className = clases[i % clases.length];
      b.style.cssText = 'width:' + tam.toFixed(0) + 'px;height:' + tam.toFixed(0) + 'px;left:' + (Math.random() * 100).toFixed(1) +
        '%;--d:' + (16 + Math.random() * 18).toFixed(1) + 's;--r:-' + (Math.random() * 30).toFixed(1) +
        's;--x:' + (Math.random() * 80 - 40).toFixed(0) + 'px;--o:' + (0.35 + Math.random() * 0.45).toFixed(2);
      f.appendChild(b);
    }
  }
  function aplicarAnimacion() {
    var on = animacionActiva();
    document.body.classList.toggle('anim', on);
    if (on) crearBurbujas();
  }

  function vistaInicio() {
    var app = pantalla();
    app.appendChild(h('div', { class: 'portada' },
      h('button', { class: 'ajustes-btn', 'aria-label': 'Ajustes', onclick: function () { ir('#/ajustes'); }, text: '⚙️' }),
      h('img', { src: 'icons/logo.png', alt: 'RTvU' }),
      h('h1', { text: 'rtvuWatsap' }),
      h('p', { text: 'Metas de los programas en vivo' })));
    var grupo = h('div', { class: 'turnos' });
    ['m', 't'].forEach(function (k) {
      var n = programasDe(k).length;
      grupo.appendChild(h('button', { class: 'turno ' + k, style: '--i:' + (k === 'm' ? 1 : 2), onclick: function () { ir('#/' + k); } },
        h('span', { class: 'ico', text: TURNOS[k].icono }),
        h('span', { class: 'tx' },
          h('b', { text: TURNOS[k].titulo }),
          h('span', { class: 'sub', text: n + (n === 1 ? ' programa' : ' programas') })),
        h('span', { class: 'flecha', text: '›' })));
    });
    app.appendChild(grupo);
    app.appendChild(h('p', { class: 'pie', text: 'Elige un turno, abre el programa, pega el enlace y comparte.' }));
  }

  function vistaLista(turno) {
    var app = pantallaConBarra(TURNOS[turno].icono + ' ' + TURNOS[turno].titulo, '#/');
    var lista = h('div', { class: 'lista' });
    programasDe(turno).forEach(function (p, idx) {
      var e = estadoEnlace(p);
      var col = colorDe(p);
      var chip = e === 'hoy' ? h('span', { class: 'chip ok', text: 'Enlace de hoy' })
        : e === 'viejo' ? h('span', { class: 'chip viejo', text: 'Enlace viejo' })
          : h('span', { class: 'chip', text: 'Sin enlace' });
      lista.appendChild(h('button', {
        class: 'item' + (col ? ' color' : ''),
        style: (col ? estiloColor(col) + ';' : '') + '--i:' + idx,
        onclick: function () { ir('#/p/' + p.id); }
      },
        h('span', { class: 'inicial', text: inicialDe(p.nombre) }),
        h('span', { class: 'nombre', text: p.nombre }), chip));
    });
    app.appendChild(lista);
    app.appendChild(h('button', { class: 'medio claro', onclick: function () { ir('#/n/' + turno); }, text: '+ Agregar programa' }));
  }

  function vistaPrograma(id) {
    var p = buscar(id);
    if (!p) { ir('#/'); return; }
    var app = pantallaConBarra(p.nombre, '#/' + p.turno, true);

    app.appendChild(h('div', { class: 'fecha' },
      h('span', { class: 'cal', text: '📅' }),
      h('span', {}, 'Fecha de hoy', h('b', { text: fechaTexto(new Date()) }))));

    app.appendChild(h('label', { class: 'etiqueta', for: 'enlace', text: 'Enlace del en vivo de Facebook' }));
    var campo = h('input', {
      id: 'enlace', type: 'url', inputmode: 'url', autocomplete: 'off', autocapitalize: 'off',
      placeholder: 'https://www.facebook.com/share/v/...'
    });
    campo.value = enlaceDe(p);
    var pegar = h('button', { class: 'chico', text: 'Pegar' });
    var borrar = h('button', { class: 'chico', 'aria-label': 'Borrar enlace', text: '✕' });
    app.appendChild(h('div', { class: 'fila' }, campo, pegar, borrar));

    var zonaAviso = h('div');
    app.appendChild(zonaAviso);
    var vista = h('div', { class: 'vista' });
    app.appendChild(vista);

    function refrescar() {
      vista.textContent = mensajeDe(p, true);
      while (zonaAviso.firstChild) zonaAviso.removeChild(zonaAviso.firstChild);
      var e = estadoEnlace(p);
      if (e === 'falta') zonaAviso.appendChild(h('p', { class: 'aviso', text: 'Falta el enlace. Pégalo para poder copiar o compartir.' }));
      if (e === 'viejo') zonaAviso.appendChild(h('p', { class: 'aviso', text: 'Este enlace se guardó otro día. Revisa que sea el de hoy.' }));
    }
    function fijarEnlace(url) {
      url = extraerEnlace(url);
      if (url) estado.enlaces[p.id] = { url: url, dia: claveDia(new Date()) };
      else delete estado.enlaces[p.id];
      guardar();
      campo.value = url;
      refrescar();
    }

    campo.addEventListener('input', function () {
      var url = campo.value.trim();
      if (url) estado.enlaces[p.id] = { url: url, dia: claveDia(new Date()) };
      else delete estado.enlaces[p.id];
      guardar();
      refrescar();
    });
    pegar.addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.readText) {
        navigator.clipboard.readText().then(function (t) {
          if (!t) { aviso('No hay nada para pegar'); return; }
          fijarEnlace(t);
          aviso('Enlace pegado');
        }, function () {
          campo.focus();
          aviso('Mantén presionado el campo y elige Pegar');
        });
      } else {
        campo.focus();
        aviso('Mantén presionado el campo y elige Pegar');
      }
    });
    borrar.addEventListener('click', function () { fijarEnlace(''); });

    function exigirEnlace() {
      if (!enlaceDe(p)) {
        aviso('Primero pega el enlace');
        campo.focus();
        return false;
      }
      return true;
    }

    app.appendChild(h('button', {
      class: 'grande rojo', text: 'Copiar meta',
      onclick: function () {
        if (!exigirEnlace()) return;
        copiarTexto(mensajeDe(p, false)).then(function (ok) {
          aviso(ok ? 'Copiado ✅' : 'No se pudo copiar. Mantén presionado el texto.');
        });
      }
    }));
    app.appendChild(h('button', {
      class: 'grande verde', text: 'Enviar por WhatsApp',
      onclick: function () {
        if (!exigirEnlace()) return;
        window.open('https://wa.me/?text=' + encodeURIComponent(mensajeDe(p, false)), '_blank');
      }
    }));
    app.appendChild(h('button', { class: 'medio claro', onclick: function () { ir('#/e/' + p.id); }, text: 'Editar texto de la meta' }));

    var barraEl = app.previousSibling;
    function pintarBarra() {
      var col = colorDe(p);
      if (col) { barraEl.classList.add('color'); barraEl.setAttribute('style', estiloColor(col)); }
      else { barraEl.classList.remove('color'); barraEl.removeAttribute('style'); }
    }
    var cuadricula = h('div', { class: 'colores' });
    function dibujarColores() {
      while (cuadricula.firstChild) cuadricula.removeChild(cuadricula.firstChild);
      var actual = colorDe(p).toLowerCase();
      var orig = h('button', { class: 'muestra original', 'aria-label': 'Color original', 'aria-pressed': actual ? 'false' : 'true', text: 'Original' });
      orig.addEventListener('click', function () { delete estado.colores[p.id]; guardar(); pintarBarra(); dibujarColores(); });
      cuadricula.appendChild(orig);
      COLORES.forEach(function (c) {
        var b = h('button', {
          class: 'muestra', style: estiloColor(c[1]), 'aria-label': c[0],
          'aria-pressed': actual === c[1] ? 'true' : 'false', title: c[0]
        });
        b.addEventListener('click', function () { estado.colores[p.id] = c[1]; guardar(); pintarBarra(); dibujarColores(); });
        cuadricula.appendChild(b);
      });
      var otro = h('label', { class: 'muestra otro', title: 'Elegir otro color' });
      var sel = h('input', { type: 'color', 'aria-label': 'Elegir otro color' });
      sel.value = actual || '#1f5bff';
      sel.addEventListener('input', function () {
        estado.colores[p.id] = sel.value; guardar(); pintarBarra();
      });
      sel.addEventListener('change', function () { dibujarColores(); });
      otro.appendChild(sel);
      cuadricula.appendChild(otro);
    }
    app.appendChild(h('div', { class: 'panel' },
      h('b', { text: '🎨 Color de este programa' }),
      h('p', { class: 'ayuda', text: 'Cambia el color de su botón. Se guarda solo en este celular.' }),
      cuadricula));
    dibujarColores();
    pintarBarra();

    if (esPropio(p)) {
      var pedido = false;
      var btnEliminar = h('button', { class: 'medio peligro', text: 'Eliminar este programa' });
      btnEliminar.addEventListener('click', function () {
        if (!pedido) {
          pedido = true;
          btnEliminar.textContent = 'Toca otra vez para eliminar';
          setTimeout(function () { pedido = false; btnEliminar.textContent = 'Eliminar este programa'; }, 3000);
          return;
        }
        estado.propios = estado.propios.filter(function (x) { return x.id !== p.id; });
        delete estado.textos[p.id];
        delete estado.enlaces[p.id];
        guardar();
        ir('#/' + p.turno);
      });
      app.appendChild(btnEliminar);
    }
    refrescar();
  }

  function vistaEditor(id) {
    var p = buscar(id);
    if (!p) { ir('#/'); return; }
    var app = pantallaConBarra('Editar: ' + p.nombre, '#/p/' + p.id);
    app.appendChild(h('p', { class: 'ayuda' },
      'Escribe ', h('code', { text: '{FECHA}' }), ' donde va la fecha y ',
      h('code', { text: '{ENLACE}' }), ' donde va el enlace de Facebook. La app los cambia sola.'));
    var area = h('textarea', { class: 'editor', id: 'texto', 'aria-label': 'Texto de la meta' });
    area.value = textoDe(p);
    app.appendChild(area);

    app.appendChild(h('button', {
      class: 'grande rojo', text: 'Guardar',
      onclick: function () {
        var t = area.value;
        if (t.indexOf('{ENLACE}') === -1) { aviso('Falta {ENLACE} en el texto'); return; }
        estado.textos[p.id] = t;
        guardar();
        aviso('Guardado ✅');
        ir('#/p/' + p.id);
      }
    }));
    if (!esPropio(p)) {
      app.appendChild(h('button', {
        class: 'medio claro', text: 'Restaurar texto original',
        onclick: function () { area.value = p.texto; aviso('Texto original. Toca Guardar para confirmar.'); }
      }));
    }
    app.appendChild(h('button', { class: 'medio claro', text: 'Cancelar', onclick: function () { ir('#/p/' + p.id); } }));
  }

  function vistaNuevo(turno) {
    if (!TURNOS[turno]) { ir('#/'); return; }
    var app = pantallaConBarra('Nuevo programa', '#/' + turno);
    app.appendChild(h('p', { class: 'ayuda', text: 'Se agrega a: ' + TURNOS[turno].titulo }));
    app.appendChild(h('label', { class: 'etiqueta', for: 'nombre', text: 'Nombre del programa' }));
    var nombre = h('input', { id: 'nombre', type: 'text', placeholder: 'Ej. Deportes RTvU', autocomplete: 'off' });
    app.appendChild(nombre);
    app.appendChild(h('button', {
      class: 'grande rojo', text: 'Crear programa',
      onclick: function () {
        var n = nombre.value.trim();
        if (!n) { aviso('Escribe el nombre'); nombre.focus(); return; }
        var id = 'propio-' + Date.now();
        estado.propios.push({ id: id, turno: turno, nombre: n, texto: TEXTO_NUEVO.replace('NOMBRE DEL PROGRAMA', n) });
        guardar();
        ir('#/e/' + id);
      }
    }));
  }

  function vistaAjustes() {
    var app = pantallaConBarra('⚙️ Ajustes', '#/');
    var sw = h('button', { class: 'interruptor', role: 'switch', 'aria-label': 'Fondo animado', 'aria-checked': animacionActiva() ? 'true' : 'false' });
    sw.addEventListener('click', function () {
      estado.ajustes.animar = !animacionActiva();
      guardar();
      sw.setAttribute('aria-checked', animacionActiva() ? 'true' : 'false');
      aplicarAnimacion();
    });
    app.appendChild(h('div', { class: 'ajuste' },
      h('div', { class: 'tx' }, h('b', { text: 'Fondo animado' }),
        h('span', { class: 's', text: 'Burbujas y brillos en movimiento. Apágalo si el celular va lento.' })),
      sw));

    var pedido = false;
    var reset = h('button', { class: 'medio claro', text: 'Restaurar colores originales' });
    reset.addEventListener('click', function () {
      if (!pedido) {
        pedido = true;
        reset.textContent = 'Toca otra vez para confirmar';
        setTimeout(function () { pedido = false; reset.textContent = 'Restaurar colores originales'; }, 3000);
        return;
      }
      estado.colores = {};
      guardar();
      pedido = false;
      reset.textContent = 'Restaurar colores originales';
      aviso('Colores originales ✅');
    });
    app.appendChild(reset);
    app.appendChild(h('p', { class: 'ayuda', text: 'Los colores, enlaces y textos se guardan solo en este celular.' }));
  }

  /* ============================================================
     NAVEGACIÓN
     ============================================================ */
  function rutear() {
    var partes = location.hash.replace(/^#\/?/, '').split('/');
    var a = partes[0], b = partes[1];
    if (a === 'm' || a === 't') vistaLista(a);
    else if (a === 'p' && b) vistaPrograma(b);
    else if (a === 'e' && b) vistaEditor(b);
    else if (a === 'n' && b) vistaNuevo(b);
    else if (a === 'ajustes') vistaAjustes();
    else vistaInicio();
  }

  cargar();
  aplicarAnimacion();
  window.addEventListener('hashchange', rutear);
  // Al volver a la app al día siguiente, se actualiza la fecha mostrada.
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) rutear();
  });
  rutear();

  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
    navigator.serviceWorker.register('sw.js').catch(function () { /* sin modo sin internet */ });
  }
})();
