/* Atlas Territorial Interactivo – lógica del visor (Leaflet 1.9). Autor: Diego Jurado – Consultor Independiente */
(function () {
  'use strict';
  const C = window.ATLAS;
  const $ = (s, el) => (el || document).querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const NF = new Intl.NumberFormat('es-EC', { maximumFractionDigits: 2 });
  const TAB = {}; C.tabs.forEach(t => { TAB[t.id] = t; });

  // ---------- estado ----------
  const S = {
    tab: null,
    vis: {},          // visibilidad por capa
    op: {},           // multiplicador de opacidad por capa (0–1)
    gj: {},           // L.GeoJSON cargados
    loading: {},      // promesas de carga
    order: {},        // orden de dibujo por pestaña (abajo → arriba)
    idx: {}           // índice de búsqueda por capa
  };
  Object.keys(C.layers).forEach(k => { S.vis[k] = !!C.layers[k].on; S.op[k] = 1; });
  const geomRank = k => ({ polygon: 0, line: 1, point: 2 }[C.layers[k].style.geom] || 0);
  C.tabs.forEach(t => { S.order[t.id] = t.layers.slice().sort((a, b) => geomRank(a) - geomRank(b) || t.layers.indexOf(a) - t.layers.indexOf(b)); });

  // ---------- mapa ----------
  const map = L.map('map', { preferCanvas: true, zoomControl: true, minZoom: 5, maxZoom: 18, worldCopyJump: false })
    .fitBounds([[-5.1, -81.2], [1.6, -75.1]]);
  L.control.scale({ imperial: false, position: 'bottomleft', maxWidth: 160 }).addTo(map);
  const Home = L.Control.extend({
    options: { position: 'topleft' },
    onAdd() {
      const d = L.DomUtil.create('div', 'leaflet-bar leaflet-control leaflet-control-home');
      d.innerHTML = '<a href="#" role="button" title="Volver a la extensión inicial del informe" aria-label="Extensión inicial">&#8962;</a>';
      L.DomEvent.on(d, 'click', e => { L.DomEvent.preventDefault(e); fitTab(); });
      L.DomEvent.disableClickPropagation(d);
      return d;
    }
  });
  map.addControl(new Home());
  map.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener">Leaflet</a>');

  // mapas de fondo libres
  const BM = {};
  C.basemaps.forEach(b => {
    BM[b.id] = L.tileLayer(b.url, { attribution: b.attr, subdomains: b.sub || 'abc', maxNativeZoom: b.max || 19, maxZoom: 19, crossOrigin: true });
  });
  let curBM = C.basemaps[0].id;
  BM[curBM].addTo(map);

  // ---------- simbología ----------
  function classFor(st, p) {
    const cl = st.classes;
    if (st.type === 'single') return cl[0];
    const v = p[st.field];
    if (st.type === 'cat') {
      for (const c of cl) if (c.v !== '*' && String(c.v) === String(v)) return c;
      return cl.find(c => c.v === '*' || c.v === '' || c.v === null) || null;
    }
    if (v === null || v === undefined || v === '') return null;
    const x = +v;
    for (const c of cl) if (x >= c.lo && x <= c.hi) return c;
    return null;
  }
  function pathStyle(key, f) {
    const st = C.layers[key].style, c = classFor(st, f.properties), m = S.op[key];
    if (!c) return { stroke: false, fill: false, radius: 0 };
    if (st.geom === 'line') return { color: c.stroke, weight: c.w || 1.5, opacity: (c.so ?? 1) * m, dashArray: c.dash || null, fill: false };
    if (st.geom === 'point') return { radius: c.r || 4, fillColor: c.fill, fillOpacity: (c.fo ?? 1) * m, color: c.stroke || '#fff', weight: c.w ?? 0.6, opacity: m, fill: true };
    const fo = (c.fo ?? 0.6) * m;
    return { fillColor: c.fill, fillOpacity: fo, fill: fo > 0, color: c.stroke, weight: c.w ?? 0.8, opacity: (c.so ?? 1) * m, dashArray: c.dash || null, stroke: (c.so ?? 1) > 0 };
  }

  // ---------- ventanas emergentes ----------
  function fmt(v, kind) {
    if (v === null || v === undefined || v === '') return null;
    if (typeof v === 'boolean') return v ? 'Sí' : 'No';
    if (typeof v === 'number') return NF.format(v) + (kind === 'pct' ? ' %' : '');
    const s = String(v);
    if (/^(null|none|nan)$/i.test(s.trim()) || s === '—') return null;
    return kind === 'long' ? s : s;
  }
  function popupHTML(key, p) {
    const L_ = C.layers[key];
    const t = (L_.ptitle && fmt(p[L_.ptitle])) || L_.title;
    let rows = '';
    for (const [f, lab, kind] of L_.popup) {
      if (f === L_.ptitle) continue;
      const v = fmt(p[f], kind);
      if (v === null) continue;
      const html = kind === 'long' ? (/<[a-z]/i.test(v) ? v.replace(/<(?!\/?(b|i|ul|li|br)\b)[^>]*>/gi, '') : esc(v)) : esc(v);
      rows += kind === 'long' ? `<tr class="long"><td class="k">${esc(lab)}</td><td class="v">${html}</td></tr>`
                              : `<tr><td class="k">${esc(lab)}</td><td class="v">${html}</td></tr>`;
    }
    return `<div class="pp-h"><div class="l">${esc(L_.title)}</div><div class="t">${esc(t)}</div></div><div class="pp-b"><table>${rows}</table></div>`;
  }

  // ---------- carga bajo demanda ----------
  function load(key) {
    if (S.gj[key]) return Promise.resolve(S.gj[key]);
    if (S.loading[key]) return S.loading[key];
    const L_ = C.layers[key]; setLoading(key, true);
    S.loading[key] = fetch(L_.file).then(r => { if (!r.ok) throw new Error(r.status + ' ' + r.statusText); return r.json(); }).then(data => {
      const g = L.geoJSON(data, {
        style: f => pathStyle(key, f),
        pointToLayer: (f, ll) => L.circleMarker(ll, pathStyle(key, f)),
        interactive: true
      });
      g.on('click', e => {
        L.DomEvent.stopPropagation(e);
        L.popup({ maxWidth: 360, autoPanPadding: [20, 20] }).setLatLng(e.latlng).setContent(popupHTML(key, e.layer.feature.properties)).openOn(map);
      });
      S.gj[key] = g; buildIndex(key, g); setLoading(key, false);
      return g;
    }).catch(err => { setLoading(key, false); delete S.loading[key]; markError(key, err); throw err; });
    return S.loading[key];
  }
  function setLoading(key, on) { const el = document.getElementById('ly-' + key); if (el) el.classList.toggle('loading', on); }
  function markError(key, err) { const el = document.getElementById('ly-' + key); if (el) $('.kb', el).textContent = 'Error al cargar'; console.error(key, err); }

  // ---------- dibujo y orden ----------
  function drawOrder() {
    const list = (S.tab ? S.order[S.tab] : []).concat(C.base);
    list.forEach(k => { const g = S.gj[k]; if (g && map.hasLayer(g)) g.bringToFront(); });
  }
  function show(key) {
    if (!S.vis[key]) return Promise.resolve();
    return load(key).then(g => {
      const inTab = C.base.includes(key) || (S.tab && TAB[S.tab].layers.includes(key));
      if (S.vis[key] && inTab && !map.hasLayer(g)) { g.addTo(map); drawOrder(); }
    }).catch(() => {});
  }
  function hide(key) { const g = S.gj[key]; if (g && map.hasLayer(g)) map.removeLayer(g); }
  function restyle(key) { const g = S.gj[key]; if (!g) return; g.setStyle(f => pathStyle(key, f)); }

  // ---------- panel ----------
  function legendHTML(key) {
    const st = C.layers[key].style;
    return '<ul class="legend">' + st.classes.map(c => {
      let sw;
      if (st.geom === 'line') sw = `<span class="sw line" style="border-top-color:${c.stroke};border-top-width:${Math.max(2, c.w || 2)}px;${c.dash ? 'border-top-style:dashed' : ''}"></span>`;
      else if (st.geom === 'point') sw = `<span class="sw pt" style="background:${c.fill};border:1px solid ${c.stroke || '#fff'}"></span>`;
      else sw = `<span class="sw" style="background:${c.fo > 0 ? hexA(c.fill, Math.max(c.fo, .25)) : 'transparent'};border:${Math.max(1, Math.min(c.w || 1, 3))}px ${c.dash ? 'dashed' : 'solid'} ${c.stroke || c.fill}"></span>`;
      return `<li>${sw}<span>${esc(c.label || C.layers[key].title)}</span></li>`;
    }).join('') + '</ul>';
  }
  function hexA(h, a) { if (!h) return 'transparent'; const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`; }
  function kb(k) { const v = C.layers[k].kb; return v >= 1024 ? NF.format(Math.round(v / 102.4) / 10) + ' MB' : Math.round(v) + ' KB'; }

  function layerRow(key, i, n, isBase) {
    const L_ = C.layers[key], d = document.createElement('div');
    d.className = 'lyr'; d.id = 'ly-' + key;
    d.innerHTML = `<div class="lyr-row">
        <input type="checkbox" id="cb-${key}" ${S.vis[key] ? 'checked' : ''}>
        <label for="cb-${key}">${esc(L_.title)}</label><span class="spin" aria-hidden="true"></span>
        <span class="kb" title="Peso del archivo (${NF.format(L_.n)} elementos)">${kb(key)}</span>
        ${isBase ? '' : `<button class="ibtn up" title="Subir en el orden de dibujo" ${i === n - 1 ? 'disabled' : ''}>▲</button><button class="ibtn dn" title="Bajar en el orden de dibujo" ${i === 0 ? 'disabled' : ''}>▼</button>`}
        <button class="ibtn lg" title="Leyenda y transparencia" aria-expanded="false">≡</button></div>
      <div class="lyr-ext">${legendHTML(key)}
        <div class="opac">Opacidad <input type="range" min="0" max="100" value="${Math.round(S.op[key] * 100)}" aria-label="Opacidad de ${esc(L_.title)}"></div></div>`;
    $('input[type=checkbox]', d).addEventListener('change', e => { S.vis[key] = e.target.checked; e.target.checked ? show(key) : hide(key); });
    $('.lg', d).addEventListener('click', e => { d.classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded', d.classList.contains('open')); });
    $('input[type=range]', d).addEventListener('input', e => { S.op[key] = e.target.value / 100; restyle(key); });
    if (!isBase) {
      $('.up', d).addEventListener('click', () => move(key, +1));
      $('.dn', d).addEventListener('click', () => move(key, -1));
    }
    if (S.loading[key] && !S.gj[key]) d.classList.add('loading');
    return d;
  }
  function move(key, dir) {
    const o = S.order[S.tab], i = o.indexOf(key), j = i + dir;
    if (j < 0 || j >= o.length) return;
    [o[i], o[j]] = [o[j], o[i]];
    renderReportLayers(); drawOrder();
  }
  function renderReportLayers() {
    const box = $('#lyr-report'); box.innerHTML = '';
    const o = S.order[S.tab];
    // la lista se muestra de arriba (dibujado encima) hacia abajo
    o.slice().reverse().forEach((k) => box.appendChild(layerRow(k, o.indexOf(k), o.length, false)));
  }
  function renderBase() {
    const box = $('#lyr-base'); box.innerHTML = '';
    C.base.forEach(k => box.appendChild(layerRow(k, 0, 1, true)));
    const bm = $('#lyr-basemap'); bm.innerHTML = '';
    C.basemaps.forEach(b => {
      const l = document.createElement('label');
      l.innerHTML = `<input type="radio" name="bm" value="${b.id}" ${b.id === curBM ? 'checked' : ''}> ${esc(b.name)}`;
      $('input', l).addEventListener('change', () => { map.removeLayer(BM[curBM]); curBM = b.id; BM[curBM].addTo(map); BM[curBM].bringToBack(); });
      bm.appendChild(l);
    });
  }
  function renderInfo() {
    const t = TAB[S.tab];
    $('#info').innerHTML = `<div class="num">${esc(t.num)} · ${esc(t.fecha)}</div><h2>${esc(t.title)}</h2><p>${esc(t.desc)}</p>
      <div class="meta">${t.layers.length} capas temáticas · haga clic sobre el mapa para consultar atributos</div>`;
  }
  function renderTabs() {
    const nav = $('#tabs'); nav.innerHTML = '';
    C.tabs.forEach(t => {
      const b = document.createElement('button');
      b.className = 'tab'; b.type = 'button'; b.setAttribute('role', 'tab'); b.id = 'tab-' + t.id;
      b.setAttribute('aria-selected', t.id === S.tab); b.title = t.title;
      b.innerHTML = `<span class="n">${esc(t.num)}</span><span class="t">${esc(t.tab)}</span>`;
      b.addEventListener('click', () => setTab(t.id));
      nav.appendChild(b);
    });
    const act = document.getElementById('tab-' + S.tab); if (act) act.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  function fitTab() { const t = TAB[S.tab]; map.fitBounds(t.bbox, { padding: [20, 20] }); }

  function setTab(id, opts) {
    if (!TAB[id]) id = C.tabs[0].id;
    if (S.tab === id) return;
    if (S.tab) TAB[S.tab].layers.forEach(hide);   // apaga las capas del informe anterior
    map.closePopup();
    S.tab = id;
    renderTabs(); renderInfo(); renderReportLayers();
    S.order[id].forEach(show);
    fitTab();
    const h = '#informe-' + id.slice(1);
    if (!opts || !opts.noHash) { try { history.replaceState(null, '', h); } catch (e) { /* vista embebida */ } }
    $('#q').value = ''; closeRes();
  }

  // ---------- búsqueda ----------
  function buildIndex(key, g) {
    const fs = C.layers[key].search; if (!fs || !fs.length) return;
    const arr = [];
    g.eachLayer(l => {
      const p = l.feature.properties;
      const txt = fs.map(f => p[f]).filter(v => v !== null && v !== undefined && v !== '').join(' · ');
      if (txt) arr.push({ t: String(p[fs[0]] ?? txt), s: txt, n: norm(txt), l });
    });
    S.idx[key] = arr;
  }
  const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  let resItems = [], resAct = -1;
  function search(q) {
    const nq = norm(q.trim()); const ul = $('#q-res'); resItems = []; resAct = -1;
    if (nq.length < 3) { closeRes(); return; }
    const keys = TAB[S.tab].layers.concat(C.base);
    for (const k of keys) {
      for (const it of (S.idx[k] || [])) {
        if (it.n.includes(nq)) { resItems.push({ k, it }); if (resItems.length >= 40) break; }
      }
    }
    const pending = keys.filter(k => C.layers[k].search.length && !S.gj[k]).map(k => C.layers[k].title);
    ul.innerHTML = resItems.map((r, i) => `<li role="option" data-i="${i}">${esc(r.it.t)}<small>${esc(C.layers[r.k].title)} · ${esc(r.it.s)}</small></li>`).join('') ||
      `<li>Sin resultados en las capas cargadas.${pending.length ? `<small>Active para buscar también en: ${esc(pending.join('; '))}</small>` : ''}</li>`;
    ul.classList.add('show');
    ul.querySelectorAll('li[data-i]').forEach(li => li.addEventListener('click', () => pick(+li.dataset.i)));
  }
  function closeRes() { const ul = $('#q-res'); ul.classList.remove('show'); ul.innerHTML = ''; }
  function pick(i) {
    const r = resItems[i]; if (!r) return;
    const { k, it } = r;
    if (!S.vis[k]) { S.vis[k] = true; const cb = document.getElementById('cb-' + k); if (cb) cb.checked = true; show(k); }
    const l = it.l;
    let ll;
    map.closePopup();
    if (l.getBounds) { ll = l.getBounds().getCenter(); map.fitBounds(l.getBounds(), { maxZoom: 13, padding: [30, 30], animate: false }); }
    else { ll = l.getLatLng(); map.setView(ll, Math.max(map.getZoom(), 13), { animate: false }); }
    L.popup({ maxWidth: 360, autoPan: false }).setLatLng(ll).setContent(popupHTML(k, l.feature.properties)).openOn(map);
    if (window.innerWidth <= 820) setPanel(false);
    closeRes(); $('#q').value = it.t;
  }
  $('#q').addEventListener('input', e => search(e.target.value));
  $('#q').addEventListener('keydown', e => {
    const lis = [...document.querySelectorAll('#q-res li[data-i]')];
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault(); if (!lis.length) return;
      resAct = (resAct + (e.key === 'ArrowDown' ? 1 : -1) + lis.length) % lis.length;
      lis.forEach((li, i) => li.classList.toggle('act', i === resAct));
    } else if (e.key === 'Enter') { pick(resAct >= 0 ? resAct : 0); }
    else if (e.key === 'Escape') { closeRes(); }
  });
  document.addEventListener('click', e => { if (!$('#search').contains(e.target)) closeRes(); });

  // ---------- coordenadas ----------
  const co = $('#coords');
  const showLL = ll => { co.textContent = `Lat ${ll.lat.toFixed(5)}, Lon ${ll.lng.toFixed(5)}`; };
  map.on('mousemove', e => showLL(e.latlng));
  map.on('click', e => showLL(e.latlng));

  // ---------- panel plegable y acerca de ----------
  const main = $('.main'), tg = $('#panel-toggle');
  function setPanel(open) {
    main.classList.toggle('collapsed', !open); tg.textContent = open ? '‹' : '›'; tg.setAttribute('aria-expanded', open);
    setTimeout(() => map.invalidateSize(), 230);
  }
  tg.addEventListener('click', () => setPanel(main.classList.contains('collapsed')));
  $('#hdr-credit').textContent = C.credit;
  $('#about-credit').innerHTML = '<b>' + esc(C.credit) + '</b>';
  $('#btn-about').addEventListener('click', () => { const d = $('#about'); d.showModal ? d.showModal() : d.setAttribute('open', ''); });
  map.attributionControl.addAttribution(esc(C.credit));

  // ---------- inicio ----------
  renderBase();
  C.base.forEach(show);
  const fromHash = () => { const m = location.hash.match(/informe-(\d)/); return m ? 'I' + m[1] : C.tabs[0].id; };
  setTab(fromHash(), { noHash: !location.hash });
  window.addEventListener('hashchange', () => setTab(fromHash(), { noHash: true }));
  if (window.innerWidth <= 820) setPanel(false);
  window.ATLAS_STATE = S; window.ATLAS_MAP = map;   // para pruebas
})();
