/* Recorrido guiado · anclas de funciones.
   Marca con data-f los elementos que explica el recorrido, sin tocar los mockups originales.
   Un selector que empieza con "1:" toma solo el primer elemento que coincide. */
(function () {
  var CFG = {
    'dashboard.html': { tall: true, a: {
      menu: '.sidebar .nav-item',
      fecha: '.topbar .select',
      buscar: '.topbar .searchbox, .topbar [title="Ayuda"]',
      kpis: '.kpis',
      detenidos: '.mapcard .side',
      mapa: '#mini-map',
      progreso: '.dash > .card:nth-child(1)',
      horas: '.dash > .card:nth-child(2)',
      sesion: '.sidebar-foot',
    } },
    'planificar.html': {
      setup: function () { document.getElementById('overflow').click(); },
      a: {
      pasos: '.stepper',
      pestanas: '#ptabs',
      ventana: '#vhcards .vhcard.sel .hd',
      fijas: '#vhcards .vhcard.sel .fx',
      resumen: '.panel-foot .highlight',
      savia: '#overflow',
      optimizar: '.panel-foot .btn-primary',
      filtros: '.map-chips',
      zonas: '#map svg path[stroke-dasharray="7 5"]',
      replan: '1:#map svg path[stroke="#C2187A"]',
      leyenda: '.map-legend',
    } },
    'planificar-visitas.html': {
      setup: function () { document.querySelector('#ptabs [data-tab="visits"]').click(); },
      a: {
        buscar: '.tabpane[data-pane="visits"] .pill-tabs, .tabpane[data-pane="visits"] label.input',
        crear: '.tabpane[data-pane="visits"] .icon-btn',
        seleccion: '.tabpane[data-pane="visits"] .check.partial, .tabpane[data-pane="visits"] .btn-text',
        visita: '1:#visits .visit:not(.rp)',
        replan: '1:#visits .visit.rp',
      } },
    'rutas.html': { a: {
      vistas: '.topbar .pill-tabs',
      exportar: '.topbar .btn-ghost',
      enviar: '.topbar .btn-primary',
      resumen: '.summary',
      ruta: '.rcard.sel .rcard-h',
      paradas: '.rcard.sel .stop:not(.fixed):nth-child(-n+5)',
      fija: '1:.rcard.sel .stop.fixed',
      lugar: '1:.rcard.sel .stop:has(.grp)',
      referencias: '.mapkey',
      colores: '#legend',
    } },
    'monitoreo.html': { a: {
      filtro: '.topbar .select',
      vivo: '.livebar',
      referencias: '.topover .map-key',
      nuevas: '1:#map svg path[stroke="#AE2F34"]',
      vehiculo: '#vcard',
      avance: '.panel.side .panel-head',
      pedidas: '.newhead, #newlist',
      rutas: '#mrows',
    } },
    'visitas.html': { a: {
      crear: '.topbar .btn-ghost, .topbar .btn-dark',
      estados: '#tabs',
      filtros: '.filters',
      lista: '.table thead',
      detalle: '1:#rows td.id',
      masivas: '.bulk',
    } },
    'visita-detalle.html': { tall: true, a: {
      acciones: '.topbar .btn-ghost',
      trayecto: '.detail > .grid:nth-child(1) > .card:nth-child(1)',
      eta: '.detail > .grid:nth-child(1) > .eta',
      estado: '#tl',
      paquete: '.detail > .grid:nth-child(1) > .card:last-child',
      conductor: '.detail > .grid:nth-child(2) > .card:nth-child(1)',
      destinatario: '.detail > .grid:nth-child(2) > .card:nth-child(2)',
      prueba: '.detail > .grid:nth-child(2) > .card:nth-child(3)',
      historial: '.detail > .grid:nth-child(2) > .card:nth-child(4)',
    } },
    'direcciones.html': { a: {
      crear: '.topbar .btn-ghost, .topbar .btn-dark',
      buscar: '.panel-head .input, #filters',
      lista: '#list .pl:nth-child(-n+3)',
      ficha: '#detail .hd',
      parada: '#detail .kv:nth-child(2)',
      horario: '#detail .kv:nth-child(3), #detail .kv:nth-child(4)',
      instrucciones: '#detail .kv:nth-child(5)',
      hoy: '#detail .kv:nth-child(6)',
      acciones: '#detail .ft',
      referencias: '.mapkey',
    } },
    'fallidas.html': { tall: true, a: {
      kpis: '.kpis',
      pestanas: '#tabs',
      filtros: '.filters',
      fallo: '1:#rows tr',
      replanificar: '1:[data-rp]',
      motivos: '.wrap > .grid > .card:nth-child(1)',
      reglas: '.wrap > .grid > .card:nth-child(2)',
    } },
    'fallidas-replan.html': {
      css: '.drawer, .drawer-back { transition: none !important; }',
      setup: function () { document.querySelector('[data-rp]').click(); },
      a: {
        fallo: '#drawer .failbox',
        mapa: '#drawer .minimap',
        fecha: '#o-date',
        ventana: '#o-win',
        asignacion: '#drawer .dsec:has(.assign)',
        direccion: '#drawer .dsec:has(input)',
        aviso: '#drawer .dsec:last-child',
        confirmar: '#d-ok',
      } },
    'extravios.html': { tall: true, a: {
      vista: '#ftabs',
      reportar: '.topbar .btn-dark',
      kpis: '.kpis',
      bulto: '1:#rows tr',
      escaneo: '#side .lastscan',
      traza: '#side .tl',
      pasos: '#side .steps',
      acciones: '#side .bd > .grid',
    } },
    'desborde.html': { tall: true, a: {
      periodo: '.topbar .pill-tabs',
      aviso: '.note',
      kpis: '.kpis',
      pestanas: '#tabs',
      envio: '1:#rows tr',
      detalle: '#side .hd',
      estado: '#side .tl',
      enlaces: '#side .bd > .row:last-child',
    } },
    'flota.html': { tall: true, a: {
      pestanas: '#ftabs',
      agregar: '#add',
      kpis: '.kpis',
      vehiculo: '1:#vehicles .vc',
      taller: '#vehicles .vc:nth-child(6)',
      savia: '.savia-card',
    } },
    'reportes.html': { tall: true, a: {
      periodo: '.topbar .pill-tabs, .topbar .select',
      exportar: '.topbar .btn-ghost',
      kpis: '.kpis',
      dias: '.r2 > .card:nth-child(1)',
      puntualidad: '.r2 > .card:nth-child(2)',
      motivos: '.r3 > .card:nth-child(1)',
      ventanas: '.r3 > .card:nth-child(2)',
      savia: '.r3 > .card:nth-child(3)',
      conductores: '.content > .card:last-child',
    } },
    'configuracion.html': { tall: true, a: {
      secciones: '#snav',
      cuenta: '.hero',
    } },
  };

  var page = location.pathname.split('/').pop() || 'index.html';
  var cfg = CFG[page];
  if (!cfg) return;
  var css = cfg.css || '';
  // Páginas largas: el contenido crece en lugar de usar el alto de la ventana
  if (cfg.tall) css += '.app{height:auto!important;min-height:900px}.main{height:auto!important;overflow:visible!important}.content{overflow:visible!important}';
  if (css) { var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st); }

  document.addEventListener('DOMContentLoaded', function () {
    if (cfg.setup) { try { cfg.setup(); } catch (e) { /* sin estado previo */ } }
    Object.keys(cfg.a).forEach(function (k) {
      var sel = cfg.a[k], first = sel.indexOf('1:') === 0;
      if (first) sel = sel.slice(2);
      var els = Array.prototype.slice.call(document.querySelectorAll(sel));
      if (first) els = els.slice(0, 1);
      els.forEach(function (e) { e.setAttribute('data-f', k); });
    });
  });

  // Abierto como archivo local, el recorrido no puede leer esta página:
  // le mandamos la posición de cada función y el alto del contenido.
  function report() {
    var R = {};
    document.querySelectorAll('[data-f]').forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (!r.width && !r.height) return;
      var k = el.getAttribute('data-f'), u = R[k];
      if (!u) R[k] = { l: r.left, t: r.top, r: r.right, b: r.bottom };
      else { u.l = Math.min(u.l, r.left); u.t = Math.min(u.t, r.top); u.r = Math.max(u.r, r.right); u.b = Math.max(u.b, r.bottom); }
    });
    parent.postMessage({ tourRects: R, h: document.documentElement.scrollHeight }, '*');
  }
  if (window.parent !== window) {
    window.addEventListener('load', function () {
      var ready = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
      ready.then(function () { setTimeout(report, 60); });
    });
  }
})();
