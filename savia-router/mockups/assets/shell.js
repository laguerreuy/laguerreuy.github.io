/* Savia Router — shared shell: icons, sidebar, helpers. */
(function () {
  const ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z"/>',
    route: '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
    map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
    radar: '<circle cx="12" cy="12" r="2"/><path d="M16.2 7.8a6 6 0 0 1 0 8.4M7.8 16.2a6 6 0 0 1 0-8.4M19 5a10 10 0 0 1 0 14M5 19A10 10 0 0 1 5 5"/>',
    pin: '<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
    truck: '<path d="M1 5h13v11H1zM14 9h4l4 4v3h-8z"/><circle cx="5.5" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/>',
    users: '<circle cx="9" cy="8" r="4"/><path d="M2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1M16 4a4 4 0 0 1 0 8M22 21v-1a6 6 0 0 0-4-5.6"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a7 7 0 0 1 7-7h2a7 7 0 0 1 7 7v1"/>',
    chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
    bars: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    filter: '<path d="M3 4h18l-7 8.5V19l-4 2v-8.5z"/>',
    zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    box: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
    alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
    chevR: '<path d="m9 18 6-6-6-6"/>',
    chevL: '<path d="m15 18-6-6 6-6"/>',
    chevD: '<path d="m6 9 6 6 6-6"/>',
    chevU: '<path d="m18 15-6-6-6 6"/>',
    more: '<circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/>',
    moreH: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
    camera: '<path d="M3 8a2 2 0 0 1 2-2h2l2-3h6l2 3h2a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="4"/>',
    pen: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    warehouse: '<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>',
    weight: '<path d="M12 3v18M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0zM8 21h8"/>',
    refresh: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4"/>',
    send: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    edit: '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4z"/>',
    grip: '<circle cx="9" cy="6" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="18" r="1"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
    battery: '<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M9.5 10v4M13 10v4"/>',
    signal: '<path d="M2 20h.01M7 20v-4M12 20v-8M17 20V8M22 4v16"/>',
    gauge: '<path d="M12 14 16 9"/><path d="M3.3 19a10 10 0 1 1 17.4 0z"/>',
    star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
    swap: '<path d="M16 3l4 4-4 4M20 7H4M8 21l-4-4 4-4M4 17h16"/>',
    split: '<path d="M16 3h5v5M8 3H3v5M21 3l-7 7M3 3l7 7M12 22v-8"/>',
    sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
    flag: '<path d="M4 22V4s1-1 4-1 5 2 8 2 4-1 4-1v11s-1 1-4 1-5-2-8-2-4 1-4 1"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
    navigation: '<path d="m3 11 19-9-9 19-2-8z"/>',
    wrench: '<path d="M14.7 6.3a4 4 0 0 0 5 5L22 14l-8 8-2.3-2.3a4 4 0 0 0-5-5L2 10l8-8z"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    play: '<path d="m6 3 14 9-14 9z"/>',
    pickup: '<path d="M12 14V3.5M7 8.5l5-5 5 5M4 13.5V20h16v-6.5"/>',
    delivery: '<path d="M12 3.5V14M7 9l5 5 5-5M4 13.5V20h16v-6.5"/>',
    xcircle: '<circle cx="12" cy="12" r="9"/><path d="m15 9-6 6M9 9l6 6"/>',
    lost: '<path d="M20 10V8l-8-4.5L4 8v8l8 4.5 1-.6"/><path d="m4 8 8 4.5L20 8M12 12.5V20"/><circle cx="17.5" cy="16.5" r="3"/><path d="m22 21-2.3-2.3"/>',
    mapstar: '<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><path d="m12 6.3 1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.2-2.4 1.2.5-2.6-1.9-1.8 2.6-.4z"/>',
    key: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="m10.7 12.3 9.8-9.8M17 6l3 3M14.5 8.5l2 2"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>',
    plug: '<path d="M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0zM12 18v4"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>',
    external: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    history: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l4 2"/>',
    dollar: '<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
    fuel: '<path d="M3 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18M2 22h14M15 10h2a2 2 0 0 1 2 2v4a2 2 0 0 0 4 0V8l-3-3M7 6h4v4H7z"/>',
    handoff: '<path d="M1 6h11v10H1zM12 10h4l3 3v3h-7"/><circle cx="5" cy="18" r="2"/><circle cx="15.5" cy="18" r="2"/><path d="M17 2h5v5M22 2l-5.5 5.5"/>',
    lock: '<rect x="4.5" y="10.5" width="15" height="11" rx="2.5" fill="currentColor"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/>',
  };
  const MARK = '<svg viewBox="18.12 0.43 16.35 18.04"><path d="M34.47,9.54v8.93h-4.04c0-2.43.04-6.72,0-9.19,0-5.7-8.85,8.08-9.52,9.19h-2.79v-4.04c1.51-2.65,6.1-5.55,9.63-7.05,4.04-1.76,3.2-2.87-1.32-2.87h-8.3V.43h9.04c6.8,0,7.31,2.46,7.31,9.11Z"/></svg>';

  function icon(name, cls) {
    return '<i class="ic ' + (cls || '') + '"><svg viewBox="0 0 24 24">' + (ICONS[name] || '') + '</svg></i>';
  }

  function hydrateIcons(root) {
    (root || document).querySelectorAll('i[data-icon]').forEach(function (el) {
      const name = el.getAttribute('data-icon');
      el.classList.add('ic');
      el.innerHTML = '<svg viewBox="0 0 24 24">' + (ICONS[name] || '') + '</svg>';
      el.removeAttribute('data-icon');
    });
  }

  const NAV = [
    { group: 'Operación' },
    { id: 'inicio', label: 'Inicio', icon: 'home', href: 'dashboard.html' },
    { id: 'planificar', label: 'Planificar', icon: 'zap', href: 'planificar.html', badge: '64' },
    { id: 'rutas', label: 'Rutas', icon: 'route', href: 'rutas.html', badge: '5' },
    { id: 'monitoreo', label: 'Monitoreo', icon: 'radar', href: 'monitoreo.html' },
    { id: 'visitas', label: 'Visitas', icon: 'pin', href: 'visitas.html' },
    { id: 'direcciones', label: 'Direcciones conocidas', icon: 'mapstar', href: 'direcciones.html' },
    { id: 'fallidas', label: 'Visitas fallidas', icon: 'xcircle', href: 'fallidas.html', badge: '10', alert: true },
    { id: 'extravios', label: 'Extravíos', icon: 'lost', href: 'extravios.html', badge: '5' },
    { id: 'desborde', label: 'Desborde a Savia', icon: 'handoff', href: 'desborde.html', badge: '5' },
    { group: 'Recursos' },
    { id: 'flota', label: 'Flota', icon: 'truck', href: 'flota.html' },
    { id: 'reportes', label: 'Reportes', icon: 'bars', href: 'reportes.html' },
    { id: 'config', label: 'Configuración', icon: 'gear', href: 'configuracion.html' },
  ];

  function renderSidebar() {
    const el = document.querySelector('aside.sidebar');
    if (!el) return;
    const active = el.getAttribute('data-active');
    let html = '<a class="brand" href="index.html"><span class="brand-mark">' + MARK + '</span>' +
      '<span><div class="brand-name">savia</div><div class="brand-sub">Router</div></span></a>';
    NAV.forEach(function (n) {
      if (n.group) { html += '<div class="nav-label">' + n.group + '</div>'; return; }
      html += '<a class="nav-item' + (n.id === active ? ' active' : '') + '" href="' + n.href + '">' + icon(n.icon) +
        '<span>' + n.label + '</span>' + (n.badge ? '<span class="badge' + (n.alert ? ' alert' : '') + '">' + n.badge + '</span>' : '') + '</a>';
    });
    html += '<div class="sidebar-foot"><div class="org-switch"><span class="avatar sm">LA</span>' +
      '<span style="flex:1;min-width:0"><div class="t">Leonardo Aguerre</div><div class="s">Softlogic</div></span>' + icon('chevD', 'sm') + '</div></div>';
    el.innerHTML = html;
  }

  // Standard topbar right side (search, notifications, user)
  function renderTopbarTools() {
    document.querySelectorAll('[data-topbar-tools]').forEach(function (el) {
      el.outerHTML =
        '<label class="searchbox">' + icon('search', 'sm') + '<input placeholder="Buscar visita, tracking, conductor…"><kbd>Ctrl K</kbd></label>' +
        '<button class="icon-btn" title="Ayuda">' + icon('help') + '</button>' +
        '<span class="avatar" title="Leonardo Aguerre · Softlogic">LA</span>';
    });
  }

  const STATUS = {
    pending: ['pending', 'Por coordinar'],
    programmed: ['programmed', 'Programada'],
    route: ['route', 'En camino'],
    deposit: ['deposit', 'En depósito'],
    done: ['done', 'Completada'],
    failed: ['failed', 'Fallida'],
    late: ['late', 'Retrasada'],
  };
  function statusChip(s) {
    const st = STATUS[s] || STATUS.pending;
    return '<span class="chip ' + st[0] + '"><span class="d"></span>' + st[1] + '</span>';
  }
  function typeTag(t) {
    if (t === 'fixed') return '<span class="tag fixed">' + icon('lock', 'xs') + 'Fija</span>';
    return t === 'pickup' ? '<span class="tag pickup">' + icon('pickup', 'xs') + 'Retiro</span>' : '<span class="tag delivery">' + icon('delivery', 'xs') + 'Entrega</span>';
  }

  window.UI = { icon: icon, hydrateIcons: hydrateIcons, statusChip: statusChip, typeTag: typeTag, MARK: MARK };

  document.addEventListener('DOMContentLoaded', function () {
    renderSidebar();
    renderTopbarTools();
    hydrateIcons();
  });
})();
