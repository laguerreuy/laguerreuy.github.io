/* Savia Router — mock data shared by every mockup screen.
   Deterministic (seeded) so the same routes/stops appear on every page. */
(function () {
  function rng(seed) {
    let s = seed >>> 0;
    return function () {
      s = (s + 0x6D2B79F5) >>> 0;
      let t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Shared map geometry (viewBox 1000 x 700)
  function coastY(x) {
    return 612 - 0.085 * x + 16 * Math.sin(x / 70) + 8 * Math.sin(x / 23);
  }
  const bay = { cx: 120, cy: 540, rx: 110, ry: 85 };
  function onLand(x, y, margin) {
    margin = margin || 0;
    if (x < 20 || x > 985 || y < 20) return false;
    if (y > coastY(x) - margin) return false;
    const dx = (x - bay.cx) / (bay.rx + margin), dy = (y - bay.cy) / (bay.ry + margin);
    return dx * dx + dy * dy > 1;
  }

  const depot = { x: 452, y: 352, name: 'Depósito Central', addr: '8 de Octubre 3150 · La Blanqueada' };

  const streets = ['Av. Brasil', 'Benito Blanco', '21 de Setiembre', 'Ellauri', 'Bv. España', 'Av. Rivera', 'L. A. de Herrera',
    'Av. Italia', 'Comercio', 'Propios', 'Av. Arocena', 'Rbla. Rep. de México', 'Av. Agraciada', 'Millán', 'Cno. Maldonado',
    '8 de Octubre', 'Garibaldi', 'Colonia', 'Mercedes', 'Canelones', 'Soriano', 'Gonzalo Ramírez', 'Defensa',
    'Santiago de Chile', 'Paysandú', 'Cebollatí', 'Lorenzo Pérez', 'Pedro Bustamante', 'Av. Gral. Flores', 'Larrañaga',
    'Bv. Artigas', 'Av. Saldún de Rodríguez', 'Rbla. Gandhi', 'Av. Bolivia', 'Av. Lezica', 'Joaquín Suárez'];
  const clients = ['Café Ombú', 'Librería Tinta', 'Ferretería El Tornillo', 'Vivero Los Ceibos', 'Estudio Pampa',
    'Panadería La Espiga', 'Óptica Visión Sur', 'Tienda Mburu', 'Bazar La Aguja', 'Farmacia Rocío', 'Moda Garúa',
    'Mascotas Coco', 'Deco Junco', 'Bicis Rambla', 'Cerámica Arazá', 'Yerba Pura', 'Cuero Charrúa', 'Lana & Telar',
    'Imprenta Faro', 'Tecno Sur', 'Quesos del Este', 'Juguetería Trompo', 'Sastrería Nuñez', 'Velas Candil'];
  const people = ['Ana Suárez', 'Pablo Méndez', 'Sofía Castro', 'Joaquín Ríos', 'Camila Acosta', 'Federico Díaz',
    'Lucía Olivera', 'Matías Núñez', 'Florencia Vidal', 'Nicolás Sosa', 'Agustina Pintos', 'Rodrigo Cabrera',
    'Micaela Ferreira', 'Bruno Lima', 'Carolina Techera', 'Gonzalo Viera'];

  const routeDefs = [
    { id: 'R-01', hex: '#596AFE', text: '#FFFFFF', driver: 'Martín Pereira', ini: 'MP', plate: 'SBT 4021', vehicle: 'Fiat Fiorino', cap: 650, n: 18, done: 11, zone: 'Pocitos · Buceo', center: [585, 470], spread: [120, 55], start: 8 * 60, status: 'ontime', seed: 11 },
    { id: 'R-02', hex: '#000000', text: '#DAFE02', driver: 'Lucía Fernández', ini: 'LF', plate: 'SAA 7733', vehicle: 'Peugeot Partner', cap: 700, n: 22, done: 15, zone: 'Centro · Cordón', center: [300, 450], spread: [95, 55], start: 8 * 60, status: 'ontime', seed: 22 },
    { id: 'R-03', hex: '#C6E600', text: '#000000', driver: 'Diego Rodríguez', ini: 'DR', plate: 'STR 1020', vehicle: 'Mercedes Sprinter', cap: 1400, n: 15, done: 6, zone: 'Malvín · Carrasco', center: [845, 420], spread: [110, 55], start: 8 * 60 + 30, status: 'late', delay: 14, seed: 33 },
    { id: 'R-04', hex: '#F57C00', text: '#FFFFFF', driver: 'Valentina Silva', ini: 'VS', plate: 'SCD 3390', vehicle: 'Renault Kangoo', cap: 650, n: 20, done: 13, zone: 'Prado · Aguada', center: [270, 230], spread: [110, 75], start: 8 * 60, status: 'ontime', seed: 44 },
    { id: 'R-05', hex: '#2E7D32', text: '#FFFFFF', driver: 'Andrés Gómez', ini: 'AG', plate: 'SBM 5512', vehicle: 'Fiat Fiorino', cap: 650, n: 12, done: 7, zone: 'Unión · Maroñas', center: [670, 230], spread: [110, 70], start: 9 * 60, status: 'ontime', seed: 55 },
  ];

  function hhmm(min) {
    min = Math.round(min);
    const h = Math.floor(min / 60), m = min % 60;
    return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  }

  let idCounter = 204880;
  const routes = routeDefs.map(function (d) {
    const r = rng(d.seed);
    // Scatter stops on land around the route's center
    const pts = [];
    let guard = 0;
    while (pts.length < d.n && guard++ < 4000) {
      const a = r() * Math.PI * 2, k = Math.sqrt(r());
      const x = d.center[0] + Math.cos(a) * d.spread[0] * k;
      const y = d.center[1] + Math.sin(a) * d.spread[1] * k;
      if (!onLand(x, y, 22)) continue;
      if (pts.some(function (p) { return Math.hypot(p.x - x, p.y - y) < 22; })) continue;
      pts.push({ x: Math.round(x), y: Math.round(y) });
    }
    // Nearest-neighbour ordering starting at the depot
    const ordered = [];
    let cur = depot;
    const left = pts.slice();
    while (left.length) {
      let bi = 0, bd = Infinity;
      left.forEach(function (p, i) { const dd = Math.hypot(p.x - cur.x, p.y - cur.y); if (dd < bd) { bd = dd; bi = i; } });
      cur = left.splice(bi, 1)[0];
      ordered.push(cur);
    }
    // Distance (map units → km) and ETAs
    let t = d.start, km = 0, prev = depot, load = 0;
    const stops = ordered.map(function (p, i) {
      const segKm = (Math.abs(p.x - prev.x) + Math.abs(p.y - prev.y)) / 34;
      km += segKm;
      t += segKm * 3.2 + 6 + Math.round(r() * 6);
      prev = p;
      const pickup = r() < 0.28;
      const wStart = 8 + Math.floor(r() * 6);
      const weight = Math.round((0.4 + r() * (r() < 0.15 ? 38 : 9)) * 10) / 10;
      load += weight;
      let status = i < d.done ? 'done' : (i === d.done ? 'route' : 'programmed');
      if (i < d.done && r() < 0.07) status = 'failed';
      return {
        seq: i + 1, x: p.x, y: p.y,
        id: 'NF-' + (idCounter += 1 + Math.floor(r() * 9)),
        type: pickup ? 'pickup' : 'delivery',
        client: clients[Math.floor(r() * clients.length)],
        contact: people[Math.floor(r() * people.length)],
        addr: streets[Math.floor(r() * streets.length)] + ' ' + (100 + Math.floor(r() * 3800)),
        window: hhmm(wStart * 60) + '–' + hhmm((wStart + 3 + Math.floor(r() * 3)) * 60),
        eta: hhmm(t), etaMin: t,
        weight: weight,
        pieces: 1 + (r() < 0.25 ? Math.floor(r() * 4) : 0),
        status: status,
      };
    });
    km += (Math.abs(prev.x - depot.x) + Math.abs(prev.y - depot.y)) / 34;
    t += (Math.abs(prev.x - depot.x) + Math.abs(prev.y - depot.y)) / 34 * 3.2;
    const durMin = Math.round(t - d.start);
    return Object.assign({}, d, {
      stops: stops,
      km: Math.round(km * 10) / 10,
      end: hhmm(t),
      startH: hhmm(d.start),
      dur: Math.floor(durMin / 60) + 'h ' + String(durMin % 60).padStart(2, '0') + 'm',
      load: Math.round(load),
      failed: stops.filter(function (s) { return s.status === 'failed'; }).length,
    });
  });

  // Unassigned visits for the planner (spread across the city)
  const ur = rng(99);
  const unassigned = [];
  while (unassigned.length < 64) {
    const x = 40 + ur() * 930, y = 60 + ur() * 520;
    if (!onLand(x, y, 22)) continue;
    if (Math.hypot(x - depot.x, y - depot.y) < 40) continue;
    unassigned.push({
      x: Math.round(x), y: Math.round(y),
      id: 'NF-' + (205200 + unassigned.length * 7),
      type: ur() < 0.3 ? 'pickup' : 'delivery',
      client: clients[Math.floor(ur() * clients.length)],
      contact: people[Math.floor(ur() * people.length)],
      addr: streets[Math.floor(ur() * streets.length)] + ' ' + (100 + Math.floor(ur() * 3800)),
      window: ur() < 0.35 ? '' : (function () { const s = 8 + Math.floor(ur() * 7); return hhmm(s * 60) + '–' + hhmm((s + 3) * 60); })(),
      weight: Math.round((0.4 + ur() * 12) * 10) / 10,
      priority: ur() < 0.12,
    });
  }

  function inPoly(x, y, poly) {
    let c = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i][0], yi = poly[i][1], xj = poly[j][0], yj = poly[j][1];
      if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) c = !c;
    }
    return c;
  }

  // Ventanas horarias: a zone (set of zip codes) served in a fixed time slot.
  // Mirrors ScheduleWindowModel (label + zipcodes + slotsByWeekday).
  const windows = [
    { id: 'VH-1', label: 'Centro · Cordón', zips: '11000 · 11100 · 11200', slot: '08:00–11:00', from: 8 * 60, to: 11 * 60,
      hex: '#596AFE', ink: '#4453D9', labelAt: [255, 392],
      poly: [[150, 440], [175, 372], [330, 386], [440, 396], [545, 405], [585, 470], [560, 620], [150, 620]] },
    { id: 'VH-2', label: 'Costa Este', zips: '11300 · 11400 · 11500', slot: '11:00–14:00', from: 11 * 60, to: 14 * 60,
      hex: '#C6E600', ink: '#6F8200', labelAt: [760, 372],
      poly: [[472, 430], [560, 370], [700, 328], [840, 300], [995, 290], [995, 640], [432, 640]] },
    { id: 'VH-3', label: 'Norte · Prado · Unión', zips: '11600 · 11700 · 11800', slot: '14:00–17:00', from: 14 * 60, to: 17 * 60,
      hex: '#F57C00', ink: '#B25A00', labelAt: [470, 92],
      poly: [[120, 250], [150, 90], [480, 58], [820, 80], [905, 200], [840, 342], [700, 366], [560, 396], [472, 430], [440, 396], [330, 386], [175, 372]] },
  ];
  function windowAt(x, y) {
    for (let i = 0; i < windows.length; i++) if (inPoly(x, y, windows[i].poly)) return windows[i];
    return null;
  }
  // Ventanas horarias can overlap: a point may belong to more than one
  function windowsAt(x, y) {
    return windows.filter(function (w) { return inPoly(x, y, w.poly); }).map(function (w) { return w.id; });
  }

  // Rutas base: fixed visits (fixed place + fixed time), one per ventana horaria.
  // Auto-planning inserts the day's visits into these routes.
  const baseDefs = [
    { win: 'VH-1', name: 'Base Centro AM', route: 1, n: 4, seed: 501,
      fixed: ['Farmacia Rocío', 'Imprenta Faro', 'Librería Tinta', 'Café Ombú'] },
    { win: 'VH-2', name: 'Base Costa mediodía', route: 2, n: 5, seed: 502,
      fixed: ['Quesos del Este', 'Bicis Rambla', 'Óptica Visión Sur', 'Deco Junco', 'Velas Candil'] },
    { win: 'VH-3', name: 'Base Norte tarde', route: 3, n: 4, seed: 503,
      fixed: ['Ferretería El Tornillo', 'Vivero Los Ceibos', 'Yerba Pura', 'Tecno Sur'] },
  ];
  const baseRoutes = baseDefs.map(function (b) {
    const w = windows.find(function (x) { return x.id === b.win; });
    const r = rng(b.seed);
    const pts = [];
    let guard = 0;
    const rd = routeDefs[b.route];
    const taken = routes[b.route].stops;
    while (pts.length < b.n && guard++ < 8000) {
      const x = rd.center[0] + (r() * 2 - 1) * rd.spread[0] * 1.05, y = rd.center[1] + (r() * 2 - 1) * rd.spread[1] * 1.05;
      if (!inPoly(x, y, w.poly) || !onLand(x, y, 26)) continue;
      if (Math.hypot(x - depot.x, y - depot.y) < 50) continue;
      if (pts.some(function (p) { return Math.hypot(p.x - x, p.y - y) < 45; })) continue;
      if (taken.some(function (p) { return Math.hypot(p.x - x, p.y - y) < 20; })) continue;
      pts.push({ x: Math.round(x), y: Math.round(y) });
    }
    const ordered = [];
    let cur = depot;
    const left = pts.slice();
    while (left.length) {
      let bi = 0, bd = Infinity;
      left.forEach(function (p, i) { const dd = Math.hypot(p.x - cur.x, p.y - cur.y); if (dd < bd) { bd = dd; bi = i; } });
      cur = left.splice(bi, 1)[0];
      ordered.push(cur);
    }
    const step = (w.to - w.from) / ordered.length;
    const rt = routeDefs[b.route];
    return {
      id: 'RB-' + b.win.slice(3), name: b.name, window: w, hex: w.hex, ink: w.ink,
      driver: rt.driver, ini: rt.ini, plate: rt.plate, vehicle: rt.vehicle,
      stops: ordered.map(function (p, i) {
        const t = Math.round((w.from + step * (i + .35)) / 15) * 15;
        return { seq: i + 1, x: p.x, y: p.y, client: b.fixed[i], type: 'fixed',
          time: hhmm(t), addr: streets[Math.floor(r() * streets.length)] + ' ' + (100 + Math.floor(r() * 3800)),
          freq: ['Lun a vie', 'Diaria', 'Lun · mié · vie'][Math.floor(r() * 3)] };
      }),
    };
  });
  unassigned.forEach(function (u) { const w = windowAt(u.x, u.y); u.vh = w ? w.id : null; u.vhs = windowsAt(u.x, u.y); });

  // Known locations (saved addresses): show a star on the map and the place name in lists
  const PLACES = ['Galería Las Palmas', 'Mercado Ombú', 'Centro Comercial Arazá', 'Torre Atlántica', 'Parque Industrial Norte',
    'Terminal del Este', 'Plaza Garibaldi', 'Complejo Rambla Sur', 'Edificio Faro', 'Polo Tecnológico Buceo',
    'Galería del Cordón', 'Mercado de la Aguada'];
  const SITE = ['Local', 'Depósito', 'Sucursal', 'Oficina'];
  routes.forEach(function (rt) {
    const pr = rng(rt.seed + 1000);
    rt.stops.forEach(function (st) { if (pr() < 0.27) st.place = PLACES[Math.floor(pr() * PLACES.length)]; });
  });
  // An early stop of R-02 is a known place shared by several visits (shown on Rutas)
  routes[1].stops[2].place = 'Galería del Cordón';

  // Insert each base route's fixed visits into the day's route of the same driver,
  // then re-time the route. Fixed visits keep a fixed time (the vehicle waits if early).
  function legKm(a, b) { return (Math.abs(a.x - b.x) + Math.abs(a.y - b.y)) / 34; }
  let fixedId = 209100;
  baseRoutes.forEach(function (b, bi) {
    const rt = routes[baseDefs[bi].route];
    const fr = rng(900 + bi);
    b.route = rt;
    b.stops.forEach(function (bs) {
      const fs = {
        x: bs.x, y: bs.y, fixed: true, base: b, id: 'NF-' + (fixedId += 7), type: 'fixed', client: bs.client,
        contact: people[Math.floor(fr() * people.length)], addr: bs.addr, freq: bs.freq,
        place: bs.client + ' · ' + SITE[Math.floor(fr() * SITE.length)],
        weight: Math.round((1 + fr() * 7) * 10) / 10, pieces: 1 + Math.floor(fr() * 3),
      };
      bs.place = fs.place;
      bs.stop = fs;
      let best = 0, bd = Infinity;
      for (let j = 0; j <= rt.stops.length; j++) {
        const prev = j === 0 ? depot : rt.stops[j - 1], next = j === rt.stops.length ? depot : rt.stops[j];
        const add = legKm(prev, fs) + legKm(fs, next) - legKm(prev, next);
        if (add < bd) { bd = add; best = j; }
      }
      rt.stops.splice(best, 0, fs);
    });
    // Re-time
    let t = rt.start, km = 0, prev = depot, load = 0;
    rt.stops.forEach(function (st, i) {
      const k = legKm(prev, st);
      km += k; t += k * 3.2 + 8; prev = st;
      if (st.fixed) {
        const fm = Math.ceil(t / 5) * 5;
        t = fm;
        st.window = hhmm(fm - 15) + '–' + hhmm(fm + 15);
        st.time = hhmm(fm);
      }
      st.seq = i + 1; st.eta = hhmm(t); st.etaMin = t;
      load += st.weight;
      if (i < rt.done) st.status = st.status === 'failed' ? 'failed' : 'done';
      else st.status = i === rt.done ? 'route' : 'programmed';
    });
    km += legKm(prev, depot);
    t += legKm(prev, depot) * 3.2;
    const durMin = Math.round(t - rt.start);
    rt.km = Math.round(km * 10) / 10; rt.end = hhmm(t); rt.load = Math.round(load);
    rt.dur = Math.floor(durMin / 60) + 'h ' + String(durMin % 60).padStart(2, '0') + 'm';
    rt.failed = rt.stops.filter(function (x) { return x.status === 'failed'; }).length;
    rt.baseRoute = b;
    // Base route times = the fixed times; the ventana slot spans the route's day
    b.stops.forEach(function (bs) { bs.time = bs.stop.time; bs.seq = bs.stop.seq; });
    b.stops.sort(function (x, y) { return x.stop.etaMin - y.stop.etaMin; });
    const w = b.window;
    w.from = Math.floor(rt.start / 60) * 60; w.to = Math.ceil(t / 30) * 30;
    w.slot = hhmm(w.from) + '–' + hhmm(w.to);
  });

  // Trucks stopped for more than 10 minutes (Inicio alerts)
  routes[2].idle = 14;
  routes[4].idle = 11;
  // Pauses earlier in the day: the truck stopped outside a visit and then resumed
  function pauseAt(rt, k, from, min) {
    const a = rt.stops[k - 1], b = rt.stops[k];
    const p = k % 2 === 0 ? { x: b.x, y: a.y } : { x: a.x, y: b.y };
    return { x: p.x, y: p.y, from: from, to: hhmm(from + min), min: min, after: a.client, fromH: hhmm(from) };
  }
  routes[0].pauses = [pauseAt(routes[0], 4, 9 * 60 + 41, 17)];
  routes[2].pauses = [pauseAt(routes[2], 3, 10 * 60 + 5, 22)];
  routes[3].pauses = [pauseAt(routes[3], 6, 10 * 60 + 48, 12), pauseAt(routes[3], 10, 11 * 60 + 52, 15)];

  // Visits requested today, after the routes left — still unassigned (Monitoreo)
  const nr = rng(321);
  const newToday = [];
  while (newToday.length < 12) {
    const x = 120 + nr() * 860, y = 80 + nr() * 500;
    if (!onLand(x, y, 25)) continue;
    if (Math.hypot(x - depot.x, y - depot.y) < 40) continue;
    const req = 8 * 60 + 10 + newToday.length * 19 + Math.floor(nr() * 12);
    const ws = 13 + Math.floor(nr() * 3);
    newToday.push({
      x: Math.round(x), y: Math.round(y), isNew: true,
      id: 'NF-' + (205700 + newToday.length * 3),
      type: nr() < 0.4 ? 'pickup' : 'delivery',
      client: clients[Math.floor(nr() * clients.length)],
      contact: people[Math.floor(nr() * people.length)],
      addr: streets[Math.floor(nr() * streets.length)] + ' ' + (100 + Math.floor(nr() * 3800)),
      requested: hhmm(req),
      window: hhmm(ws * 60) + '–' + hhmm((ws + 3) * 60),
      weight: Math.round((0.4 + nr() * 8) * 10) / 10,
      priority: newToday.length === 2 || newToday.length === 7,
    });
  }
  newToday.sort(function (a, b) { return a.requested < b.requested ? 1 : -1; });

  // ---- Failed visits --------------------------------------------------------
  const REASONS = [
    { id: 'absent', label: 'Destinatario ausente', icon: 'user' },
    { id: 'closed', label: 'Local cerrado', icon: 'clock' },
    { id: 'address', label: 'Dirección incorrecta', icon: 'pin' },
    { id: 'rejected', label: 'Rechazado por el cliente', icon: 'x' },
    { id: 'access', label: 'Sin acceso / portería', icon: 'lock' },
    { id: 'late', label: 'Fuera de ventana horaria', icon: 'alert' },
  ];
  const fr = rng(4040);
  // Today's failures on the routes
  routes.forEach(function (rt) {
    rt.stops.forEach(function (st) {
      if (st.status === 'failed') {
        st.reason = REASONS[Math.floor(fr() * 4)];
        st.attempt = 1;
      }
    });
  });
  // Some of today's unassigned visits are retries of visits that failed earlier
  const replanIdx = [1, 5, 9, 14, 18, 23, 27];
  replanIdx.forEach(function (i, k) {
    const u = unassigned[i];
    u.replan = { attempt: k % 3 === 0 ? 3 : 2, failedOn: k < 5 ? '25/11' : '24/11', reason: REASONS[(k * 2 + 1) % REASONS.length],
      driver: routeDefs[(k + 1) % 5].driver, route: routeDefs[(k + 1) % 5].id };
  });
  const failed = [];
  routes.forEach(function (rt) {
    rt.stops.forEach(function (st) {
      if (st.status !== 'failed') return;
      failed.push({ id: st.id, type: st.type, client: st.client, contact: st.contact, addr: st.addr, x: st.x, y: st.y,
        date: '26/11', time: st.eta, driver: rt.driver, ini: rt.ini, route: rt.id, hex: rt.hex, reason: st.reason,
        attempt: 1, maxAttempts: 3, state: 'pending', photo: fr() < 0.7, note: '', place: st.place, weight: st.weight });
    });
  });
  const notes = ['Timbre sin respuesta, se dejó aviso.', 'Cliente pide coordinar por WhatsApp.', 'Persiana baja a las 15:40.',
    'El número de puerta no existe, vecino no conoce.', 'Portero no autorizó el ingreso.', 'Llegó 25 min fuera de ventana.'];
  // Earlier days: still pending, already replanned for today, or returned
  const older = [];
  for (let i = 0; i < 6; i++) {
    const x = 80 + fr() * 880, y = 80 + fr() * 480;
    if (!onLand(x, y, 25)) { i--; continue; }
    const rd = routeDefs[Math.floor(fr() * 5)];
    older.push({ id: 'NF-' + (203900 + i * 37), type: fr() < 0.3 ? 'pickup' : 'delivery',
      client: clients[Math.floor(fr() * clients.length)], contact: people[Math.floor(fr() * people.length)],
      addr: streets[Math.floor(fr() * streets.length)] + ' ' + (100 + Math.floor(fr() * 3800)), x: Math.round(x), y: Math.round(y),
      date: i < 3 ? '25/11' : '24/11', time: hhmm(9 * 60 + Math.floor(fr() * 420)), driver: rd.driver, ini: rd.ini, route: rd.id, hex: rd.hex,
      reason: REASONS[Math.floor(fr() * REASONS.length)], attempt: i === 4 ? 2 : 1, maxAttempts: 3,
      state: i === 5 ? 'returned' : 'pending', photo: fr() < 0.6, weight: Math.round((0.5 + fr() * 6) * 10) / 10 });
  }
  older.forEach(function (o) { o.note = notes[Math.floor(fr() * notes.length)]; });
  failed.forEach(function (o, i) { o.note = notes[(i * 2) % notes.length]; });
  replanIdx.forEach(function (i, k) {
    const u = unassigned[i], rp = u.replan;
    const rd = routeDefs.find(function (r) { return r.id === rp.route; });
    failed.push({ id: u.id, type: u.type, client: u.client, contact: u.contact, addr: u.addr, x: u.x, y: u.y,
      date: rp.failedOn, time: hhmm(10 * 60 + k * 37), driver: rd.driver, ini: rd.ini, route: rd.id, hex: rd.hex,
      reason: rp.reason, attempt: rp.attempt - 1, maxAttempts: 3, state: 'replanned', newDate: '26/11', newWindow: u.window || 'Sin ventana',
      photo: k % 2 === 0, note: notes[k % notes.length], weight: u.weight });
  });
  older.forEach(function (o) { failed.push(o); });

  // ---- Known locations ("Direcciones conocidas") ------------------------------
  const places = [];
  const pr2 = rng(7070);
  const KIND = { Local: 'Comercio', 'Depósito': 'Depósito', Sucursal: 'Sucursal', Oficina: 'Oficina' };
  const HOURS = ['Lun a vie 09:00–18:00', 'Lun a sáb 08:30–20:00', 'Lun a vie 08:00–16:00', 'Todos los días 10:00–22:00', 'Lun a vie 10:00–19:00 · sáb 10:00–13:00'];
  const ACCESS = ['Ingresar por la calle lateral, portón gris.', 'Pedir por recepción, dejar en mostrador.', 'Estacionar en la explanada de carga (máx. 15 min).',
    'Timbre 2B. Si no responde, llamar al contacto.', 'Carga y descarga por la puerta trasera hasta las 11:00.', 'Entregar en el local 14, planta baja.'];
  const VERIF = ['verified', 'verified', 'adjusted', 'geocoded'];
  function addPlace(name, x, y, addr, kind, client, fixedFlag, stops) {
    const w = windowAt(x, y);
    const vhs = windowsAt(x, y);
    places.push({ id: 'DC-' + String(101 + places.length), name: name, x: x, y: y, addr: addr, kind: kind, client: client,
      fixed: !!fixedFlag, vh: w ? w.id : null, vhs: vhs, hours: HOURS[Math.floor(pr2() * HOURS.length)], access: ACCESS[Math.floor(pr2() * ACCESS.length)],
      contact: people[Math.floor(pr2() * people.length)], phone: '+598 9' + Math.floor(pr2() * 9) + ' ' + (100 + Math.floor(pr2() * 899)) + ' ' + (100 + Math.floor(pr2() * 899)),
      visits30: fixedFlag ? 18 + Math.floor(pr2() * 6) : 3 + Math.floor(pr2() * 22), ok: Math.round((91 + pr2() * 9) * 10) / 10,
      service: 4 + Math.floor(pr2() * 9), verif: fixedFlag ? 'verified' : VERIF[Math.floor(pr2() * VERIF.length)],
      last: (20 + Math.floor(pr2() * 6)) + '/11', today: stops || [] });
  }
  baseRoutes.forEach(function (b) {
    b.stops.forEach(function (bs) {
      const site = bs.place.split(' · ')[1];
      addPlace(bs.place, bs.x, bs.y, bs.addr, KIND[site] || 'Comercio', bs.client, true, [bs.stop]);
    });
  });
  PLACES.forEach(function (name) {
    const at = [];
    routes.forEach(function (rt) { rt.stops.forEach(function (st) { if (st.place === name) at.push(st); }); });
    let x, y, addr;
    if (at.length) { x = at[0].x; y = at[0].y; addr = at[0].addr; }
    else {
      do { x = Math.round(80 + pr2() * 880); y = Math.round(80 + pr2() * 480); } while (!onLand(x, y, 25));
      addr = streets[Math.floor(pr2() * streets.length)] + ' ' + (100 + Math.floor(pr2() * 3800));
    }
    const kind = /Galería|Centro Comercial|Mercado|Plaza|Complejo/.test(name) ? 'Centro comercial' : /Parque|Polo|Terminal/.test(name) ? 'Parque logístico' : 'Edificio';
    addPlace(name, x, y, addr, kind, (at[0] && at[0].client) || clients[Math.floor(pr2() * clients.length)], false, at);
  });
  places.sort(function (a, b) { return b.visits30 - a.visits30; });
  // Some places are served by more than one ventana horaria (overlapping zones)
  [1, 4, 7].forEach(function (i) {
    const p = places[i];
    const extra = p.vhs.indexOf('VH-1') < 0 ? 'VH-1' : 'VH-3';
    if (p.vhs.indexOf(extra) < 0) p.vhs.push(extra);
  });

  // ---- Lost packages ("Extravíos") -------------------------------------------
  const lr = rng(8080);
  const LOST_STATE = ['search', 'search', 'claim', 'search', 'found', 'compensated', 'claim'];
  const lost = LOST_STATE.map(function (st, i) {
    const rd = routeDefs[(i * 2 + 1) % 5];
    const days = [1, 2, 3, 5, 4, 9, 6][i];
    const lastScan = [
      { where: 'Cargado en ' + rd.id, who: rd.driver, kind: 'truck' },
      { where: 'Depósito Central · estantería C-04', who: 'Operador depósito', kind: 'warehouse' },
      { where: 'Entrega en curso · ' + rd.id, who: rd.driver, kind: 'navigation' },
      { where: 'Recibido en Depósito Central', who: 'Operador depósito', kind: 'warehouse' },
      { where: 'Cargado en ' + rd.id, who: rd.driver, kind: 'truck' },
      { where: 'Retiro en origen', who: rd.driver, kind: 'pickup' },
      { where: 'Depósito Central · zona de despacho', who: 'Operador depósito', kind: 'warehouse' },
    ][i];
    return { id: 'NF-' + (202100 + i * 53), type: i === 5 ? 'pickup' : 'delivery', client: clients[Math.floor(lr() * clients.length)],
      contact: people[Math.floor(lr() * people.length)], addr: streets[Math.floor(lr() * streets.length)] + ' ' + (100 + Math.floor(lr() * 3800)),
      pieces: 1 + Math.floor(lr() * 3), missing: 1, value: Math.round(800 + lr() * 9200), days: days, state: st,
      openedOn: (26 - days) + '/11', lastScan: lastScan, lastScanAt: (26 - days) + '/11 ' + hhmm(8 * 60 + Math.floor(lr() * 540)),
      route: rd.id, hex: rd.hex, driver: rd.driver, owner: ['Leonardo Aguerre', 'Carla Ruiz', 'Leonardo Aguerre', 'Carla Ruiz', 'Carla Ruiz', 'Leonardo Aguerre', 'Carla Ruiz'][i] };
  });

  // ---- Shipments delegated to Savia ("Desborde a Savia") ----------------------
  // State flow mirrors Savia shipment statuses: requested → accepted → picked (en depósito Savia) → route → done / failed
  const or = rng(6060);
  const OV_ORIGIN = { capacity: 'Sin capacidad al planificar', failed: 'Reintento de visita fallida', manual: 'Enviado a mano' };
  const ovDefs = [
    ['26/11', 'requested', 'capacity'], ['26/11', 'accepted', 'capacity'], ['26/11', 'route', 'capacity'], ['26/11', 'route', 'failed'],
    ['26/11', 'picked', 'capacity'], ['26/11', 'done', 'manual'], ['25/11', 'done', 'capacity'], ['25/11', 'done', 'failed'],
    ['25/11', 'failed', 'capacity'], ['25/11', 'done', 'capacity'], ['24/11', 'done', 'manual'], ['24/11', 'done', 'capacity'],
  ];
  const SV_DRIVERS = ['Gastón Píriz', 'Natalia Mora', 'Emiliano Sosa', 'Verónica Laens'];
  const overflow = ovDefs.map(function (d, i) {
    let x, y;
    do { x = Math.round(90 + or() * 870); y = Math.round(80 + or() * 480); } while (!onLand(x, y, 25));
    const reqMin = 7 * 60 + 40 + Math.floor(or() * 200);
    const w = windowAt(x, y);
    return {
      id: 'NF-' + (205300 + i * 17), sv: 'SV-' + (884120 + i * 31), date: d[0], state: d[1], origin: d[2], originLabel: OV_ORIGIN[d[2]],
      x: x, y: y, vh: w ? w.id : null,
      type: or() < 0.25 ? 'pickup' : 'delivery', client: clients[Math.floor(or() * clients.length)], contact: people[Math.floor(or() * people.length)],
      addr: streets[Math.floor(or() * streets.length)] + ' ' + (100 + Math.floor(or() * 3800)),
      weight: Math.round((2 + or() * 38) * 10) / 10, pieces: 1 + Math.floor(or() * 4),
      requested: hhmm(reqMin), eta: hhmm(reqMin + 150 + Math.floor(or() * 180)), doneAt: hhmm(reqMin + 120 + Math.floor(or() * 200)),
      window: (function () { const s = 11 + Math.floor(or() * 4); return hhmm(s * 60) + '–' + hhmm((s + 3) * 60); })(),
      service: d[2] === 'manual' ? 'Día siguiente' : 'Mismo día', cost: 140 + Math.round(or() * 18) * 10,
      svDriver: SV_DRIVERS[Math.floor(or() * SV_DRIVERS.length)],
      failReason: d[1] === 'failed' ? 'Destinatario ausente' : null,
    };
  });

  // Visits that share an address are consolidated into a single stop
  const gr = rng(5151);
  routes.forEach(function (rt, ri) {
    const st = rt.stops.find(function (x) { return x.place && !x.fixed; });
    if (!st) return;
    const n = ri === 1 ? 3 : 2;
    st.group = [{ id: st.id, client: st.client, type: st.type }];
    for (let k = 1; k < n; k++) {
      st.group.push({ id: 'NF-' + (207400 + ri * 40 + k * 3), client: clients[Math.floor(gr() * clients.length)], type: k === 1 ? 'delivery' : 'pickup' });
    }
  });

  const allStops = [];
  routes.forEach(function (rt) { rt.stops.forEach(function (s) { allStops.push(Object.assign({ route: rt }, s)); }); });

  window.SAVIA = {
    depot: depot, routes: routes, unassigned: unassigned, allStops: allStops,
    windows: windows, windowAt: windowAt, windowsAt: windowsAt, baseRoutes: baseRoutes, newToday: newToday, inPoly: inPoly,
    coastY: coastY, bay: bay, onLand: onLand, rng: rng, hhmm: hhmm,
    failed: failed, reasons: REASONS, places: places, lost: lost, overflow: overflow,
    user: { name: 'Leonardo Aguerre', ini: 'LA', org: 'Softlogic' },
    today: 'Jueves 26 nov 2026',
    totals: {
      visits: allStops.length,
      done: allStops.filter(function (s) { return s.status === 'done'; }).length,
      failed: allStops.filter(function (s) { return s.status === 'failed'; }).length,
      km: Math.round(routes.reduce(function (a, r) { return a + r.km; }, 0)),
    },
  };
})();
