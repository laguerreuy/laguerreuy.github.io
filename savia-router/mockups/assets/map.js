/* Savia Router — stylised, fictional Montevideo-like map rendered as SVG.
   SaviaMap.render(el, opts)
     opts.routes      array of route objects (from SAVIA.routes)
     opts.progress    true → completed legs solid, remaining dashed, vehicles drawn
     opts.highlight   route id to emphasise (others dimmed)
     opts.unassigned  array of unassigned visit points (planner)
     opts.stops       false → hide stop numbers
     opts.view        [x, y, w, h] viewBox (zoom)
     opts.controls    false → hide zoom/layers buttons
     opts.labels      false → hide neighbourhood labels
     opts.focusStop   {x,y} highlights one stop (detail screen)
     opts.pauses      true → mark the pauses of the day (stopped and resumed) */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const C = {
    land: '#F1F1F1', block: '#E9E9E9', road: '#FFFFFF', major: '#FFFFFF', majorEdge: '#DEDEDE',
    water: '#D9DEFB', waterEdge: '#C9D0F7', park: '#E4F2C2', label: '#9A9A9A',
  };

  function el(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  function coastPath(S) {
    let d = 'M-600,' + S.coastY(-600).toFixed(1);
    for (let x = -590; x <= 1600; x += 10) d += ' L' + x + ',' + S.coastY(x).toFixed(1);
    return d + ' L1600,1400 L-600,1400 Z';
  }

  function legPath(a, b, i) {
    // Manhattan-ish leg: alternate which axis goes first so routes read as streets
    if (i % 2 === 0) return ' L' + b.x + ',' + a.y + ' L' + b.x + ',' + b.y;
    return ' L' + a.x + ',' + b.y + ' L' + b.x + ',' + b.y;
  }

  function routePath(pts, offset) {
    offset = offset || 0;
    let d = 'M' + pts[0].x + ',' + pts[0].y;
    for (let i = 1; i < pts.length; i++) d += legPath(pts[i - 1], pts[i], i + offset);
    return d;
  }

  function base(svg, S, opts) {
    const defs = el('defs', {}, svg);
    const clip = el('clipPath', { id: 'land-' + opts.uid }, defs);
    // land = everything minus water; approximate with coast polygon inverse + bay
    el('path', { d: 'M0,0 H1000 V720 H0 Z' }, clip);
    const shadow = el('filter', { id: 'sh-' + opts.uid, x: '-50%', y: '-50%', width: '200%', height: '200%' }, defs);
    el('feDropShadow', { dx: 0, dy: 3, stdDeviation: 3, 'flood-color': '#000', 'flood-opacity': .22 }, shadow);

    el('rect', { x: -600, y: -600, width: 2200, height: 2000, fill: C.land }, svg);

    // City blocks + streets (grid with gentle jitter)
    const r = S.rng(7);
    const g = el('g', {}, svg);
    for (let x = -600; x < 1600; x += 34 + Math.floor(r() * 10)) {
      el('line', { x1: x, y1: -600, x2: x + 12, y2: 1000, stroke: C.road, 'stroke-width': 3 }, g);
    }
    for (let y = -600; y < 1000; y += 30 + Math.floor(r() * 10)) {
      el('line', { x1: -600, y1: y + 6, x2: 1600, y2: y - 16, stroke: C.road, 'stroke-width': 3 }, g);
    }

    // Parks
    [[470, 395, 62, 34, 8], [215, 175, 70, 48, -6], [770, 395, 48, 30, 0], [905, 330, 40, 55, 12], [120, 340, 36, 26, 0]]
      .forEach(function (p) { el('ellipse', { cx: p[0], cy: p[1], rx: p[2], ry: p[3], fill: C.park, transform: 'rotate(' + p[4] + ' ' + p[0] + ' ' + p[1] + ')' }, svg); });

    // Major avenues
    const majors = [
      'M180,452 C260,440 340,432 430,420 S520,400 560,392',           // 18 de Julio-ish
      'M445,360 C560,348 700,340 820,330 S940,318 1000,312',          // Av. Italia-ish
      'M330,392 C400,330 520,260 620,210 S760,140 850,110',           // 8 de Octubre-ish
      'M250,40 C270,160 300,300 330,392 S350,500 340,560',            // Bv. Artigas-ish
      'M60,120 C160,170 240,230 300,300',                             // Agraciada-ish
      'M560,392 C600,420 650,450 700,470',
    ];
    majors.forEach(function (d) {
      el('path', { d: d, fill: 'none', stroke: C.majorEdge, 'stroke-width': 11, 'stroke-linecap': 'round' }, svg);
      el('path', { d: d, fill: 'none', stroke: C.major, 'stroke-width': 8, 'stroke-linecap': 'round' }, svg);
    });

    // Water: river + bay
    el('path', { d: coastPath(S), fill: C.water, stroke: C.waterEdge, 'stroke-width': 2 }, svg);
    el('ellipse', { cx: S.bay.cx, cy: S.bay.cy, rx: S.bay.rx, ry: S.bay.ry, fill: C.water, stroke: C.waterEdge, 'stroke-width': 2 }, svg);
    // Rambla along the coast
    let ram = 'M200,' + (S.coastY(200) - 10).toFixed(1);
    for (let x = 210; x <= 1600; x += 10) ram += ' L' + x + ',' + (S.coastY(x) - 10).toFixed(1);
    el('path', { d: ram, fill: 'none', stroke: C.majorEdge, 'stroke-width': 9, 'stroke-linejoin': 'round' }, svg);
    el('path', { d: ram, fill: 'none', stroke: C.major, 'stroke-width': 6, 'stroke-linejoin': 'round' }, svg);

    if (opts.labels !== false) {
      const labels = [[230, 500, 'CENTRO'], [150, 470, 'CIUDAD VIEJA'], [540, 505, 'POCITOS'], [660, 480, 'BUCEO'], [780, 455, 'MALVÍN'],
        [920, 400, 'CARRASCO'], [255, 210, 'PRADO'], [60, 600, 'CERRO'], [400, 300, 'LA BLANQUEADA'], [620, 300, 'UNIÓN'],
        [740, 200, 'MAROÑAS'], [330, 420, 'CORDÓN'], [560, 650, 'RÍO DE LA PLATA']];
      labels.forEach(function (l) {
        const t = el('text', { x: l[0], y: l[1], fill: l[2] === 'RÍO DE LA PLATA' ? '#A3ACE8' : C.label, 'font-size': l[2] === 'RÍO DE LA PLATA' ? 13 : 10,
          'font-family': 'Roboto, sans-serif', 'font-weight': 700, 'letter-spacing': 2, 'text-anchor': 'middle' }, svg);
        t.textContent = l[2];
      });
    }
  }

  // Pickup = arrow up out of the tray (sale del remitente); delivery = arrow down into it.
  const GLYPH = {
    pickup: '<path d="M12 14V3.5M7 8.5l5-5 5 5M4 13.5V20h16v-6.5"/>',
    delivery: '<path d="M12 3.5V14M7 9l5 5 5-5M4 13.5V20h16v-6.5"/>',
    lock: '<rect x="4.5" y="10.5" width="15" height="11" rx="2.5" fill="currentColor"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/>',
    refresh: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5"/>',
  };
  GLYPH.fixed = GLYPH.lock;
  // Pickup = solid violeta; delivery = outlined violeta (white fill)
  const TYPE_STYLE = {
    pickup: { fill: '#596AFE', ink: '#FFFFFF', ring: '#FFFFFF' },
    delivery: { fill: '#FFFFFF', ink: '#596AFE', ring: '#596AFE' },
    fixed: { fill: '#000000', ink: '#FFFFFF', ring: '#FFFFFF' },
  };
  // Replanned visits (retry of a failed visit): same fill logic, fucsia instead of violeta
  const REPLAN_STYLE = {
    pickup: { fill: '#C2187A', ink: '#FFFFFF', ring: '#FFFFFF' },
    delivery: { fill: '#FFFFFF', ink: '#C2187A', ring: '#C2187A' },
  };
  function glyph(parent, type, size, color, cx, cy) {
    const g = el('g', { transform: 'translate(' + ((cx || 0) - size / 2) + ',' + ((cy || 0) - size / 2) + ') scale(' + (size / 24) + ')',
      fill: 'none', stroke: color, color: color, 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, parent);
    g.innerHTML = GLYPH[type] || GLYPH.delivery;
    return g;
  }
  function typeBadge(parent, type, x, y, r, opts) {
    const st = TYPE_STYLE[type] || TYPE_STYLE.delivery;
    el('circle', { cx: x, cy: y, r: r, fill: st.fill, stroke: st.ring, 'stroke-width': 1.6, filter: 'url(#sh-' + opts.uid + ')' }, parent);
    glyph(parent, type, r * 1.25, st.ink, x, y);
  }
  function lockBadge(parent, x, y, r, opts) {
    el('circle', { cx: x, cy: y, r: r, fill: '#000', stroke: '#fff', 'stroke-width': 1.6, filter: 'url(#sh-' + opts.uid + ')' }, parent);
    glyph(parent, 'lock', r * 1.2, '#fff', x, y);
  }
  function starPath(cx, cy, R, r) {
    let d = '';
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r : R;
      d += (i ? 'L' : 'M') + (cx + Math.cos(a) * rr).toFixed(2) + ',' + (cy + Math.sin(a) * rr).toFixed(2);
    }
    return d + 'Z';
  }
  // Known location (saved address) stamp
  function starBadge(parent, x, y, r, opts) {
    el('circle', { cx: x, cy: y, r: r, fill: '#fff', filter: 'url(#sh-' + opts.uid + ')' }, parent);
    el('path', { d: starPath(x, y, r * .78, r * .34), fill: '#F2A900' }, parent);
  }

  function depotMarker(svg, d, uid) {
    const g = el('g', { transform: 'translate(' + d.x + ',' + d.y + ')', filter: 'url(#sh-' + uid + ')' }, svg);
    el('rect', { x: -17, y: -17, width: 34, height: 34, rx: 10, fill: '#000' }, g);
    const ic = el('g', { transform: 'translate(-10,-10) scale(.84)', fill: 'none', stroke: '#DAFE02', 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
    ic.innerHTML = '<path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/>';
  }

  function stopMarker(svg, s, rt, opts, state) {
    const g = el('g', { transform: 'translate(' + s.x + ',' + s.y + ')' }, svg);
    const fixed = s.fixed && opts.typeIcons;
    // Fixed visits (from a base route) are rounded squares; regular stops are circles
    function shape(r, attrs) {
      return fixed ? el('rect', Object.assign({ x: -r, y: -r, width: 2 * r, height: 2 * r, rx: r * .5 }, attrs), g)
        : el('circle', Object.assign({ r: r }, attrs), g);
    }
    if (opts.typeIcons && (state === 'done' || state === 'failed')) {
      // Completed / failed: the visit type replaces the check / cross
      const fail = state === 'failed';
      shape(9, { fill: fail ? '#AE2F34' : rt.hex, stroke: '#fff', 'stroke-width': 2, opacity: fail ? 1 : .5 });
      glyph(g, s.type, 11, fail ? '#fff' : (rt.text === '#000000' ? '#000' : '#fff'), 0, 0);
      if (s.place) starBadge(g, -9, -8, 5, opts);
      return;
    }
    if (state === 'done') {
      el('circle', { r: 8, fill: rt.hex, stroke: '#fff', 'stroke-width': 2, opacity: .55 }, g);
      el('path', { d: 'M-3.5,0 L-1,2.5 L3.5,-2.5', fill: 'none', stroke: rt.text === '#000000' ? '#000' : '#fff', 'stroke-width': 1.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
      return;
    }
    if (state === 'failed') {
      el('circle', { r: 9, fill: '#AE2F34', stroke: '#fff', 'stroke-width': 2 }, g);
      el('path', { d: 'M-3,-3 L3,3 M3,-3 L-3,3', stroke: '#fff', 'stroke-width': 1.8, 'stroke-linecap': 'round' }, g);
      return;
    }
    shape(11, { fill: rt.hex, stroke: '#fff', 'stroke-width': 2.5, filter: 'url(#sh-' + opts.uid + ')' });
    const t = el('text', { y: 3.5, 'text-anchor': 'middle', fill: rt.text, 'font-size': 10, 'font-weight': 700, 'font-family': 'Roboto Mono, monospace' }, g);
    t.textContent = s.seq;
    if (opts.typeIcons) {
      // Fixed visits are neither pickups nor deliveries: only the lock
      if (s.fixed) lockBadge(g, 13, -8, 7, opts);
      else typeBadge(g, s.type, 13, -8, 7, opts);
      if (s.place) starBadge(g, -12, -9, 6.5, opts);
    }
  }

  function vehicleMarker(svg, p, rt, opts) {
    const g = el('g', { transform: 'translate(' + p.x + ',' + p.y + ')' }, svg);
    el('circle', { r: 14, fill: rt.hex, opacity: .5, class: 'veh-ring' }, g);
    el('circle', { r: 16, fill: '#000', stroke: rt.hex === '#000000' ? '#DAFE02' : rt.hex, 'stroke-width': 3.5, filter: 'url(#sh-' + opts.uid + ')' }, g);
    const ic = el('g', { transform: 'translate(-8.5,-8.5) scale(.7)', fill: 'none', stroke: '#fff', 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
    ic.innerHTML = '<path d="M1 5h13v11H1zM14 9h4l4 4v3h-8z"/><circle cx="5.5" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/>';
    if (opts.idleAlerts && rt.idle) {
      el('circle', { r: 16, fill: '#F57C00', opacity: .55, class: 'veh-ring' }, g);
      const ag = el('g', { transform: 'translate(20,-11)', filter: 'url(#sh-' + opts.uid + ')' }, g);
      el('rect', { width: 70, height: 22, rx: 11, fill: '#F57C00', stroke: '#fff', 'stroke-width': 1.5 }, ag);
      const tri = el('g', { transform: 'translate(6,4) scale(.58)' }, ag);
      tri.innerHTML = '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" fill="#fff"/>' +
        '<path d="M12 9v4M12 17h.01" stroke="#F57C00" stroke-width="2.6" stroke-linecap="round"/>';
      const at = el('text', { x: 24, y: 15, 'font-size': 11, 'font-weight': 700, 'font-family': 'Roboto Mono, monospace', fill: '#fff' }, ag);
      at.textContent = rt.idle + ' min';
    }
    // label pill
    const name = rt.driver.split(' ')[0];
    const w = name.length * 6.6 + 22;
    const lg = el('g', { transform: 'translate(' + (-w / 2) + ',-44)' }, g);
    el('rect', { width: w, height: 20, rx: 10, fill: '#fff', filter: 'url(#sh-' + opts.uid + ')' }, lg);
    el('circle', { cx: 10, cy: 10, r: 4, fill: rt.hex === '#C6E600' ? '#9DB800' : rt.hex }, lg);
    const t = el('text', { x: 18, y: 14, 'font-size': 11, 'font-weight': 700, 'font-family': 'Roboto, sans-serif', fill: '#000' }, lg);
    t.textContent = name;
  }

  // Pause earlier in the day (the truck stopped outside a visit and resumed)
  function pauseMarker(svg, p, rt, opts) {
    const g = el('g', { transform: 'translate(' + p.x + ',' + p.y + ')', filter: 'url(#sh-' + opts.uid + ')' }, svg);
    el('rect', { x: -9, y: -9, width: 18, height: 18, rx: 5, fill: '#fff', stroke: '#F57C00', 'stroke-width': 2 }, g);
    el('path', { d: 'M-2.6,-4 V4 M2.6,-4 V4', stroke: '#F57C00', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, g);
    if (opts.pauseLabels !== false) {
      const lg = el('g', { transform: 'translate(12,-9)' }, g);
      el('rect', { width: 44, height: 18, rx: 9, fill: '#fff', stroke: '#F57C00', 'stroke-width': 1.2 }, lg);
      const t = el('text', { x: 22, y: 12.5, 'text-anchor': 'middle', 'font-size': 10, 'font-weight': 700, 'font-family': 'Roboto Mono, monospace', fill: '#B25A00' }, lg);
      t.textContent = p.min + ' min';
    }
  }

  function unassignedMarker(svg, u, opts) {
    const g = el('g', { transform: 'translate(' + u.x + ',' + u.y + ')' }, svg);
    const st = (u.replan ? REPLAN_STYLE[u.type] : TYPE_STYLE[u.type]) || TYPE_STYLE.delivery;
    if (u.isNew) {
      el('circle', { cx: 0, cy: -19, r: 12, fill: '#AE2F34', opacity: .45, class: 'veh-ring' }, g);
    }
    el('path', { d: 'M0,0 C-6,-8 -11,-13 -11,-20 A11,11 0 1 1 11,-20 C11,-13 6,-8 0,0Z', fill: st.fill, stroke: u.isNew ? '#AE2F34' : st.ring,
      'stroke-width': u.isNew ? 2.2 : 1.8, filter: 'url(#sh-' + opts.uid + ')' }, g);
    glyph(g, u.type, 12, st.ink, 0, -20);
    if (u.replan) {
      el('circle', { cx: -10, cy: -30, r: 6, fill: '#C2187A', stroke: '#fff', 'stroke-width': 1.5 }, g);
      glyph(g, 'refresh', 7.5, '#fff', -10, -30);
    }
    if (u.priority) {
      el('circle', { cx: 9, cy: -29, r: 5, fill: '#AE2F34', stroke: '#fff', 'stroke-width': 1.5 }, g);
      const t = el('text', { x: 9, y: -26.6, 'text-anchor': 'middle', fill: '#fff', 'font-size': 7.5, 'font-weight': 900, 'font-family': 'Roboto, sans-serif' }, g);
      t.textContent = '!';
    }
  }

  function landMask(svg, S, opts) {
    const defs = svg.querySelector('defs');
    const m = el('mask', { id: 'landmask-' + opts.uid, maskUnits: 'userSpaceOnUse', x: -600, y: -600, width: 2200, height: 2000 }, defs);
    el('rect', { x: -600, y: -600, width: 2200, height: 2000, fill: '#fff' }, m);
    el('path', { d: coastPath(S), fill: '#000' }, m);
    el('ellipse', { cx: S.bay.cx, cy: S.bay.cy, rx: S.bay.rx, ry: S.bay.ry, fill: '#000' }, m);
    return 'url(#landmask-' + opts.uid + ')';
  }

  function windowZones(svg, S, opts) {
    const mask = landMask(svg, S, opts);
    const g = el('g', { mask: mask }, svg);
    function wPath(w) { return 'M' + w.poly.map(function (p) { return p.join(','); }).join(' L') + ' Z'; }
    const defs = svg.querySelector('defs');
    // Ventanas can overlap: the shared part is hatched with both colours
    const ws = opts.windows;
    for (let i = 0; i < ws.length; i++) for (let j = i + 1; j < ws.length; j++) {
      const a = ws[i], b = ws[j];
      const hid = 'hatch-' + opts.uid + '-' + i + j, cid = 'clip-' + opts.uid + '-' + i + j;
      const pat = el('pattern', { id: hid, width: 10, height: 10, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, defs);
      el('rect', { width: 5, height: 10, fill: a.hex, 'fill-opacity': .32 }, pat);
      el('rect', { x: 5, width: 5, height: 10, fill: b.hex, 'fill-opacity': .38 }, pat);
      const cp = el('clipPath', { id: cid }, defs);
      el('path', { d: wPath(a) }, cp);
      const dimPair = opts.highlightWindow && opts.highlightWindow !== a.id && opts.highlightWindow !== b.id;
      el('path', { d: wPath(b), fill: 'url(#' + hid + ')', 'clip-path': 'url(#' + cid + ')', opacity: dimPair ? .3 : 1, class: 'vh-overlap' }, g);
    }
    ws.forEach(function (w) {
      const dim = opts.highlightWindow && opts.highlightWindow !== w.id;
      el('path', { d: wPath(w), fill: w.hex, 'fill-opacity': dim ? .04 : .14, stroke: w.ink, 'stroke-width': 2, 'stroke-dasharray': '7 5',
        'stroke-opacity': dim ? .45 : .8, 'stroke-linejoin': 'round' }, g);
    });
  }

  function windowLabels(svg, opts) {
    opts.windows.forEach(function (w) {
      const dim = opts.highlightWindow && opts.highlightWindow !== w.id;
      const g = el('g', { transform: 'translate(' + w.labelAt[0] + ',' + w.labelAt[1] + ')', opacity: dim ? .35 : 1 }, svg);
      const wd = 140;
      el('rect', { x: -wd / 2, y: -13, width: wd, height: 26, rx: 13, fill: '#fff', stroke: w.ink, 'stroke-width': 1.5, filter: 'url(#sh-' + opts.uid + ')' }, g);
      el('circle', { cx: -wd / 2 + 13, cy: 0, r: 5, fill: w.hex }, g);
      const t = el('text', { x: -wd / 2 + 24, y: 4, 'font-size': 11, 'font-weight': 700, 'font-family': 'Roboto Mono, monospace', fill: '#000' }, g);
      t.textContent = w.id + ' ' + w.slot;
    });
  }

  function baseRouteLayer(svg, S, opts) {
    const lines = opts._baseLines || el('g', {}, svg);
    const marks = el('g', {}, svg);
    opts.baseRoutes.forEach(function (b) {
      const dim = opts.highlightWindow && opts.highlightWindow !== b.window.id;
      const pts = [S.depot].concat(b.stops).concat([S.depot]);
      const d = routePath(pts);
      const lg = el('g', { opacity: dim ? .2 : 1 }, lines);
      el('path', { d: d, fill: 'none', stroke: '#fff', 'stroke-width': 7, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, lg);
      el('path', { d: d, fill: 'none', stroke: b.ink, 'stroke-width': 3.5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, lg);
      const mg = el('g', { opacity: dim ? .25 : 1 }, marks);
      b.stops.forEach(function (s) {
        const g = el('g', { transform: 'translate(' + s.x + ',' + s.y + ')' }, mg);
        // Fixed visit: rounded square (circles = planned stops, pins = unassigned)
        el('rect', { x: -12, y: -12, width: 24, height: 24, rx: 7, fill: b.ink, stroke: '#fff', 'stroke-width': 2.5, filter: 'url(#sh-' + opts.uid + ')' }, g);
        glyph(g, 'lock', 13, '#fff', 0, 0);
        const tg = el('g', { transform: 'translate(15,-9)' }, g);
        el('rect', { width: 44, height: 18, rx: 9, fill: '#000' }, tg);
        const t = el('text', { x: 22, y: 12.5, 'text-anchor': 'middle', 'font-size': 10.5, 'font-weight': 700, 'font-family': 'Roboto Mono, monospace', fill: '#DAFE02' }, tg);
        t.textContent = s.time;
      });
    });
    return marks;
  }

  function placesLayer(svg, opts) {
    opts.places.forEach(function (p) {
      const sel = opts.selectedPlace === p.id;
      const dim = opts.selectedPlace && !sel;
      const g = el('g', { transform: 'translate(' + p.x + ',' + p.y + ')', opacity: dim ? .55 : 1 }, svg);
      if (sel) el('circle', { cx: 0, cy: 0, r: 30, fill: '#F2A900', opacity: .18 }, g);
      const r = sel ? 14 : 11;
      el('path', { d: 'M0,0 C' + (-r * .55) + ',' + (-r * .75) + ' ' + (-r) + ',' + (-r * 1.15) + ' ' + (-r) + ',' + (-r * 1.8) + ' A' + r + ',' + r + ' 0 1 1 ' + r + ',' + (-r * 1.8) +
        ' C' + r + ',' + (-r * 1.15) + ' ' + (r * .55) + ',' + (-r * .75) + ' 0,0Z', fill: sel ? '#000' : '#fff', stroke: sel ? '#fff' : (p.fixed ? '#000' : '#F2A900'),
        'stroke-width': sel ? 2.5 : 2, filter: 'url(#sh-' + opts.uid + ')' }, g);
      el('path', { d: starPath(0, -r * 1.8, r * .62, r * .27), fill: sel ? '#DAFE02' : '#F2A900' }, g);
      if (p.fixed) lockBadge(g, r * .85, -r * 2.55, 5.5, opts);
      if (sel) {
        const w = p.name.length * 6.4 + 20;
        const lg = el('g', { transform: 'translate(' + (-w / 2) + ',' + (-r * 3.6 - 6) + ')' }, g);
        el('rect', { width: w, height: 22, rx: 11, fill: '#000', filter: 'url(#sh-' + opts.uid + ')' }, lg);
        const t = el('text', { x: w / 2, y: 15, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 700, 'font-family': 'Roboto, sans-serif', fill: '#fff' }, lg);
        t.textContent = p.name;
      }
    });
  }

  let counter = 0;
  function render(container, opts) {
    opts = opts || {};
    opts.uid = ++counter;
    const S = window.SAVIA;
    container.classList.add('map');
    const v = opts.view || [0, 0, 1000, 700];
    const svg = el('svg', { class: 'map-svg', viewBox: v.join(' '), preserveAspectRatio: opts.fit === 'slice' ? 'xMidYMid slice' : 'xMidYMid meet' });
    container.prepend(svg);
    base(svg, S, opts);
    if (opts.windows) windowZones(svg, S, opts);
    if (opts.baseRoutes) opts._baseLines = el('g', {}, svg);

    const routes = opts.routes || [];
    const hl = opts.highlight;
    // route lines
    routes.forEach(function (rt) {
      const dim = hl && hl !== rt.id;
      const pts = [S.depot].concat(rt.stops).concat(opts.progress ? [] : [S.depot]);
      const g = el('g', { opacity: dim ? .22 : 1 }, svg);
      if (opts.progress) {
        const donePts = [S.depot].concat(rt.stops.slice(0, rt.done));
        const vehAt = vehiclePos(rt);
        const restPts = [vehAt].concat(rt.stops.slice(rt.done));
        const doneD = routePath(donePts) + legPath(donePts[donePts.length - 1], vehAt, donePts.length);
        el('path', { d: doneD, fill: 'none', stroke: '#fff', 'stroke-width': 8, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, g);
        el('path', { d: doneD, fill: 'none', stroke: rt.hex, 'stroke-width': 4.5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, g);
        const restD = routePath(restPts, rt.done);
        el('path', { d: restD, fill: 'none', stroke: rt.hex, 'stroke-width': 3, 'stroke-dasharray': '2 7', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: .9 }, g);
      } else {
        const d = routePath(pts);
        el('path', { d: d, fill: 'none', stroke: '#fff', 'stroke-width': 8, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, g);
        el('path', { d: d, fill: 'none', stroke: rt.hex, 'stroke-width': 4.5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, g);
      }
    });
    if (opts.stops !== false) {
      routes.forEach(function (rt) {
        const dim = hl && hl !== rt.id;
        const g = el('g', { opacity: dim ? .22 : 1 }, svg);
        rt.stops.forEach(function (s, i) {
          let state = 'todo';
          if (opts.progress) state = s.status === 'failed' ? 'failed' : (i < rt.done ? 'done' : 'todo');
          stopMarker(g, s, rt, opts, state);
        });
      });
    }
    (opts.unassigned || []).forEach(function (u) {
      const dim = opts.highlightWindow && u.vh !== opts.highlightWindow;
      unassignedMarker(dim ? el('g', { opacity: .3 }, svg) : svg, u, opts);
    });
    if (opts.baseRoutes) baseRouteLayer(svg, S, opts);
    depotMarker(svg, S.depot, opts.uid);
    if (opts.places) placesLayer(svg, opts);
    if (opts.windows) windowLabels(svg, opts);
    if (opts.focusStop) {
      const f = opts.focusStop;
      el('circle', { cx: f.x, cy: f.y, r: 26, fill: '#596AFE', opacity: .18 }, svg);
      const g = el('g', { transform: 'translate(' + f.x + ',' + f.y + ')' }, svg);
      el('path', { d: 'M0,0 C-7,-10 -13,-15 -13,-24 A13,13 0 1 1 13,-24 C13,-15 7,-10 0,0Z', fill: '#596AFE', stroke: '#fff', 'stroke-width': 2.5, filter: 'url(#sh-' + opts.uid + ')' }, g);
      el('circle', { cx: 0, cy: -24, r: 5, fill: '#fff' }, g);
    }
    if (opts.pauses) {
      routes.forEach(function (rt) {
        (rt.pauses || []).forEach(function (p) { pauseMarker(el('g', { opacity: hl && hl !== rt.id ? .3 : 1 }, svg), p, rt, opts); });
      });
    }
    if (opts.progress) {
      routes.forEach(function (rt) {
        const vg = el('g', { opacity: hl && hl !== rt.id ? .45 : 1 }, svg);
        vehicleMarker(vg, vehiclePos(rt), rt, opts);
      });
    }

    if (opts.controls !== false) {
      const ctrl = document.createElement('div');
      ctrl.className = 'map-ctrl';
      ctrl.innerHTML = '<div class="grp"><button title="Acercar">' + UI.icon('plus') + '</button><button title="Alejar">' + UI.icon('minus') + '</button></div>' +
        '<div class="grp"><button title="Centrar">' + UI.icon('target') + '</button></div>' +
        '<div class="grp"><button title="Capas">' + UI.icon('layers') + '</button></div>';
      container.appendChild(ctrl);
      const sc = document.createElement('div');
      sc.className = 'map-overlay map-scale';
      sc.innerHTML = '<span>1 km</span><i></i>';
      container.appendChild(sc);
    }
    return svg;
  }

  function vehiclePos(rt) {
    const S = window.SAVIA;
    const a = rt.done > 0 ? rt.stops[rt.done - 1] : S.depot;
    const b = rt.stops[rt.done] || S.depot;
    // 60% along the leg's first axis
    return (rt.done + 1) % 2 === 0 ? { x: Math.round(a.x + (b.x - a.x) * .6), y: a.y } : { x: a.x, y: Math.round(a.y + (b.y - a.y) * .6) };
  }

  window.SaviaMap = { render: render, vehiclePos: vehiclePos, GLYPH: GLYPH };
})();
