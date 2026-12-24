/* LANDA · Escenario 24-28 dic 2026. Autor: Diego Jurado - LANDA */
(function () {
'use strict';
const $ = s => document.querySelector(s), V = '?v=8';
const n = (x, d = 0) => { x = +x || 0; const s = Math.abs(x).toFixed(d).split('.'); s[0] = s[0].replace(/\B(?=(\d{3})+$)/g, '.'); return (x < 0 && +x.toFixed(d) !== 0 ? '−' : '') + s.join(','); };
const n1 = x => n(x, 1).replace(',0', '');
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const y = L => L.length < 2 ? L.join('') : L.slice(0, -1).join(', ') + (/^[ií]/i.test(L[L.length - 1]) ? ' e ' : ' y ') + L[L.length - 1];
const pl = (x, s, p) => Math.round(x) === 1 ? s : p;
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const AZ = '#1F62A8', CA = '#9A4A1A', VO = '#1E5531', HO = '#88B058', MO = '#6B3FA0', OC = '#C98A1B', RO = '#C43D2F', AS = '#0F6E6B', AM = '#E0A93B', FU = '#D4215E';
const PAL = ['#F4F7FA', '#D2E4F3', '#A2C8E5', '#6CA5D6', '#3A7BBF', '#254899', '#6A3D9A', '#A62691', '#D4215E', '#7A0A2D'], PL = ['Menos de 1', '1 a 5', '5 a 10', '10 a 20', '20 a 35', '35 a 50', '50 a 75', '75 a 100', '100 a 150', 'Más de 150'];
const SP = [null, '#FFF6C2', '#FEB24C', '#F03B20', '#800026'], SL = [null, 'Baja', 'Media', 'Alta', 'Muy alta'];
const DP = [null, '#D9E9B8', '#9CC765', '#3F8F4F', '#123D24'];
const DIAS = [['24', 'Jueves 24'], ['25', 'Viernes 25'], ['26', 'Sábado 26'], ['27', 'Domingo 27'], ['28', 'Lunes 28']];
const MAREA = { Guayas: ['Guayaquil', 4.57, 4.64, 4.68, 4.72, 4.74], 'Manabí': ['Manta', 2.78, 2.88, 2.92, 2.91, 2.85], Esmeraldas: ['Esmeraldas', 3.27, 3.37, 3.42, 3.41, 3.35], 'El Oro': ['Puerto Bolívar', 3.02, 3.12, 3.17, 3.16, 3.09], 'Santa Elena': ['La Libertad', 2.43, 2.5, 2.53, 2.52, 2.45] };
const REAL = { Guayas: ['24 de diciembre, 07:01', 4.38, 4.61, 'Subió unos 0,2 m más que la tabla, en promedio del 23 y 24. El escenario ya suma ese exceso.'], 'Manabí': ['24 de diciembre, 16:00', 2.78, 2.73, 'La marea siguió la tabla.'], Esmeraldas: ['24 de diciembre, 15:54', 3.24, 3.16, 'La marea quedó unos 0,1 m por debajo de la tabla.'], 'El Oro': ['24 de diciembre, 04:22', 2.87, 2.85, 'La marea siguió la tabla.'], 'Santa Elena': ['24 de diciembre, 16:08', 2.43, 2.39, 'La marea siguió la tabla.'] };
const TS = [['Hospital', 'Hospitales', '#C2185B', 6.5, 'hosp'], ['Centro o puesto de salud', 'Centros y puestos de salud', '#E2574C', 4.6, 'salud'], ['Unidad educativa', 'Unidades educativas', OC, 3.4, 'educ'], ['Puente de la red vial estatal', 'Puentes de la red vial estatal', '#1E2A22', 4.6, 'puentes'], ['Subestación eléctrica', 'Subestaciones eléctricas', MO, 4.2, 'subest'], ['Agua y saneamiento', 'Sitios de agua y saneamiento', AZ, 4.6, 'agua']];
const PB = [[0, '#F3F1EA', 'Sin personas expuestas'], [1000, '#E3EDCB', 'Hasta 1.000'], [5000, '#BDD58F', '1.001 a 5.000'], [15000, '#88B058', '5.001 a 15.000'], [50000, '#3F7F4A', '15.001 a 50.000'], [1e9, '#123D24', 'Más de 50.000']];
const NB = [[0, '#F3F1EA', 'Sin necesidad estimada'], [250, '#D7EBE8', 'Hasta 250'], [1000, '#A3D0CB', '251 a 1.000'], [5000, '#5DA8A2', '1.001 a 5.000'], [15000, '#0F6E6B', '5.001 a 15.000'], [1e9, '#07403F', 'Más de 15.000']], ncol = x => NB.find(b => x <= b[0])[1];
const pcol = x => PB.find(b => x <= b[0])[1];
function dentro(p, g) { const P = g.type === 'Polygon' ? [g.coordinates] : g.coordinates; return P.some(R => { let d = false; R.forEach(a => { for (let i = 0, j = a.length - 1; i < a.length; j = i++) if ((a[i][1] > p.lat) !== (a[j][1] > p.lat) && p.lng < (a[j][0] - a[i][0]) * (p.lat - a[i][1]) / (a[j][1] - a[i][1]) + a[i][0]) d = !d; }); return d; }); }
const cual = p => CAN.features.find(q => q.bb.contains(p) && dentro(p, q.geometry));
let CAN, PRO, ASI, S = { t: 'lluvia', p: '', c: '', dia: 'dias', off: {}, st: TS.map(() => true) };

/* ---------- mapa ---------- */
const map = L.map('mapa', { preferCanvas: true, minZoom: 5, maxZoom: 15, zoomSnap: .25, maxBounds: [[-9, -88], [5, -70]], maxBoundsViscosity: .8 });
map.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener">Leaflet</a>');
L.control.scale({ imperial: false, position: 'bottomright' }).addTo(map);
[['fondo', 200], ['zona', 330], ['pol', 320], ['mar', 340], ['lim', 350], ['lin', 420], ['pt', 440], ['sel', 460]].forEach(([k, z]) => { map.createPane(k).style.zIndex = z; });
['sel', 'lim', 'mar', 'pol', 'lin', 'zona'].forEach(k => map.getPane(k).style.pointerEvents = 'none');
L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', { attribution: 'Mapa base &copy; Esri, HERE, Garmin, &copy; colaboradores de OpenStreetMap', maxNativeZoom: 16, maxZoom: 15, pane: 'fondo' }).addTo(map);
const EXT = L.latLngBounds([[-5.25, -81.2], [1.85, -75.1]]);
map.fitBounds(EXT);
const canv = { pt: L.canvas({ pane: 'pt', padding: .3 }), lin: L.canvas({ pane: 'lin', padding: .3 }) };
const cache = {}, json = f => cache[f] || (cache[f] = fetch('data/' + f + V).then(r => { if (!r.ok) throw Error(f); return r.json(); }));
const poly = (f, col, op) => () => json(f).then(g => L.geoJSON(g, { pane: 'pol', interactive: false, style: x => ({ stroke: false, fillColor: col[x.properties.v], fillOpacity: op }) }));
const pop = (lay, h) => lay.bindPopup(h, { maxWidth: 260 });
const CAPAS = {
  suelo: poly('suelo.json', SP, .78),
  dias: poly('dias.json', DP, .82), inund: poly('inund.json', [0, '#BCD6EE', '#6FA5D6', AZ], .8), mm: poly('mm.json', [0, '#F1DBBB', '#DDA063', CA], .8), mareal: poly('mareal.json', [0, '#19A7A0'], .85),
  zona: () => Promise.resolve(L.tileLayer('t/{z}/{x}/{y}.png' + V, { pane: 'zona', minZoom: 6, maxNativeZoom: 12, maxZoom: 15, errorTileUrl: 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', opacity: .85, attribution: '' })),
  rios: () => json('rios.json').then(d => L.layerGroup(d.slice().sort((a, b) => b[2] - a[2]).map(r => pop(L.circleMarker([r[1], r[0]], { renderer: canv.pt, radius: r[2] ? 5.5 : 7, color: '#fff', weight: 1.5, fillColor: r[2] ? '#F2A33A' : FU, fillOpacity: 1 }), `<b>${esc(r[3] || 'Río o estero sin nombre en el reporte')}</b><br>${r[2] ? 'Con tendencia a subir' : 'Desbordado'}<br>${esc(r[5])}, ${esc(r[4])}<br>SitRep 163. Punto aproximado, en la parroquia.`)))),
  serv: () => json('servicios.json').then(j => { const G = TS.map(() => L.layerGroup()); j.d.forEach(r => { const t = TS[r[2]]; pop(L.circleMarker([r[1], r[0]], { renderer: canv.pt, radius: t[3], color: '#fff', weight: 1, fillColor: t[2], fillOpacity: r[3] === 3 ? .62 : 1 }), `<b>${esc(r[4] || t[0])}</b><br>${t[0]}<br>${r[3] === 3 ? 'Junto a una quebrada' : 'En zona de ' + ['inundación', 'deslizamiento', 'inundación y deslizamiento'][r[3]]}`).addTo(G[r[2]]); }); const g = L.layerGroup(); g.partes = G; [2, 4, 5, 3, 1, 0].forEach(i => S.st[i] && g.addLayer(G[i])); return g; }),
  estatal: () => json('via_estatal.json').then(g => L.geoJSON(g, { interactive: false, pane: 'lin', renderer: canv.lin, style: f => ({ color: f.properties.v === 1 ? RO : '#E79A8E', weight: 3 }) })),
  vias: () => json('vias_riesgo.json').then(g => { g.features.sort((a, b) => b.properties.v - a.properties.v); return L.geoJSON(g, { interactive: false, pane: 'lin', renderer: canv.lin, style: f => ({ color: f.properties.v === 1 ? RO : '#EBA57F', weight: f.properties.v === 1 ? 1.8 : 1.1 }) }); }),
  com: () => json('comunidades.json').then(d => L.layerGroup(d.slice().sort((a, b) => b[3] - a[3]).map(r => pop(L.circleMarker([r[1], r[0]], { renderer: canv.pt, radius: 3 + Math.min(9, Math.sqrt(r[3]) / 4), color: '#fff', weight: 1, fillColor: r[2] ? AM : MO, fillOpacity: .9 }), `<b>${esc(r[4])}</b><br>${esc(r[5])}<br>Unas ${n(r[3])} personas<br>${r[2] ? 'Ruta mucho más larga' : 'Podría quedar sin paso'}${r[2] && r[6] != null && r[7] != null ? `: de ${n(r[6])} a ${n(r[7])} minutos` : ''}`)))),
  nec: () => Promise.resolve(L.geoJSON(CAN, { pane: 'pol', interactive: false, style: f => ({ color: '#fff', weight: .5, fillColor: ncol(f.properties.dm), fillOpacity: .82 }) })),
  sitios: () => json('asistencia.json').then(d => L.layerGroup(d.sitios.map(r => pop(L.circleMarker([r[1], r[0]], { renderer: canv.pt, radius: 3, color: '#fff', weight: .7, fillColor: '#1E2A22', fillOpacity: .85 }), `<b>${esc(r[2])}</b><br>${r[3] ? 'Campamento' : 'Alojamiento'} calificado por la SNGR<br>Fuera de la zona expuesta. Confirme su estado con el GAD.`)))),
  abiertos: () => json('asistencia.json').then(d => L.layerGroup(d.abiertos.map(r => { const c = CAN.features.find(q => q.properties.cc === r[2]).properties.c; return pop(L.circleMarker([r[1], r[0]], { renderer: canv.pt, radius: 5 + Math.min(9, Math.sqrt(r[4]) / 2), color: '#fff', weight: 1.5, fillColor: FU, fillOpacity: .95 }), `<b>${esc(c)}</b><br>${r[3]} ${pl(r[3], 'alojamiento temporal abierto', 'alojamientos temporales abiertos')}<br>${n(r[4])} personas están ahí hoy${r[5] ? `<br>${r[5]} en unidad educativa` : ''}<br>SitRep 163. Punto aproximado, en el cantón.`); }))),
  pob: () => Promise.resolve(L.geoJSON(CAN, { pane: 'pol', interactive: false, style: f => ({ color: '#fff', weight: .5, fillColor: pcol(f.properties.expuestas), fillOpacity: .82 }) }))
};
CAPAS.llobs = poly('lluvia_obs.json', PAL, .82);
DIAS.forEach(([d]) => { CAPAS['ll' + d] = poly('lluvia_' + d + '.json', PAL, .82); });
const LV = {}, get = k => LV[k] || (LV[k] = CAPAS[k]());
let act = [], turno = 0, sel = L.layerGroup().addTo(map);
async function pinta() {
  const id = ++turno, T = TEMAS[S.t], ks = (S.t === 'lluvia' ? [S.dia === 'dias' ? 'dias' : 'll' + S.dia] : T.capas).filter(k => !S.off[k]); const tm = setTimeout(() => { $('#carga').hidden = false; }, 250);
  try { const Ls = await Promise.all(ks.map(get)); if (id !== turno) return; act.forEach(l => Ls.includes(l) || map.removeLayer(l)); Ls.forEach(l => map.hasLayer(l) || l.addTo(map)); act = Ls; $('#carga').textContent = 'Cargando mapa…'; clearTimeout(tm); $('#carga').hidden = true; }
  catch (e) { console.error(e); clearTimeout(tm); if (id === turno) { ks.forEach(k => delete LV[k]); Object.keys(cache).forEach(k => delete cache[k]); $('#carga').hidden = false; $('#carga').textContent = 'No se pudo cargar esta capa. Revise su conexión y toque otra vez el tema.'; } }
}

/* ---------- datos del ámbito ---------- */
const filas = () => CAN.features.map(f => f.properties).filter(r => S.c ? r.cc === S.c : (!S.p || r.p === S.p));
const vecinos = () => CAN.features.map(f => f.properties).filter(r => !S.p || r.p === S.p);
function suma(R) { const o = {}; Object.keys(R[0] || {}).forEach(k => { if (typeof R[0][k] === 'number') o[k] = R.reduce((a, r) => a + r[k], 0); }); const A = o.a || 1; ['dias_lluvia', 'lluvia_5d_mm', 'api'].forEach(k => { o[k] = R.reduce((a, r) => a + r[k] * r.a, 0) / A; }); o.ll = [0, 1, 2, 3, 4].map(i => R.reduce((a, r) => a + r.ll[i] * r.a, 0) / A); return o; }
const top = (R, k, m = 0, q = 3) => R.filter(r => r[k] > m).sort((a, b) => b[k] - a[k]).slice(0, q).map(r => r.c);
const lugar = () => S.c ? CAN.features.find(f => f.properties.cc === S.c).properties.c : (S.p || 'Ecuador continental');
const kp = L => '<div class="kp">' + L.map(([v, t]) => `<div><b${String(v).length > 7 ? ' class="lg"' : ''}>${v}</b><span>${t}</span></div>`).join('') + '</div>';
function barras(ks, cs, min = 0, f = n) {
  const R = vecinos().map(r => ({ r, s: ks.reduce((a, k) => a + r[k], 0) })).filter(x => x.s > min).sort((a, b) => b.s - a.s); if (!R.length) return '';
  let q = R.slice(0, 8); const e = R.find(x => x.r.cc === S.c); if (e && !q.includes(e)) q = q.slice(0, 7).concat(e); const m = q[0].s;
  return q.map(({ r, s }) => `<button type="button" class="br${r.cc === S.c ? ' on' : ''}" data-cc="${r.cc}"><span>${esc(r.c)}</span><i>${ks.map((k, i) => `<u style="width:${r[k] / m * 100}%;background:${cs[i]}"></u>`).join('')}</i><em>${f(s)}</em></button>`).join('');
}
const clave = L => '<p class="cl">' + L.map(([c, t]) => `<span><u style="background:${c}"></u>${t}</span>`).join('') + '</p>';
const don = () => S.c ? 'en el cantón' : S.p ? 'en la provincia' : 'en el país';

/* ---------- temas ---------- */
const TEMAS = {
  lluvia: { n: 'Lluvia', q: '¿Dónde insiste la lluvia?', col: '#3A7BBF', capas: [], nota: 'Sirve para ver zonas, no un barrio. Los modelos coinciden en la zona, pero difieren en el punto exacto. Fuentes: ocho modelos globales (corrida del 24 de diciembre, 07:00), Ambiand, INOCAR y mareógrafos de la red IOC.',
    panel(R, s) {
      const mx = Math.max(...s.ll, 1), im = s.ll.indexOf(Math.max(...s.ll)), M = MAREA[S.p || (S.c ? '' : 'Guayas')] || null, ola = ['1,4', '1,3', '1,6', '1,6', '1,4'], Z = REAL[S.p || (S.c ? '' : 'Guayas')];
      return (S.p || S.c ? '' : '<div class="di"><p><b>El 24 y el 25 se juntan lluvia fuerte y marea alta</b> en la cuenca baja del Guayas. La lluvia afloja el 26 y el 27, y vuelve el 28.</p></div>') +
        kp([[n(s.lluvia_5d_mm), 'mm en cinco días, en promedio'], S.c ? [n1(s.dias_lluvia), 'días con lluvia fuerte'] : [n(R.filter(r => r.dias_lluvia >= 1.5).length), 'cantones con cerca de 2 días o más de lluvia fuerte'], [DIAS[im][1].split(' ')[1] + ' dic', 'día con más lluvia prevista']]) +
        '<h3>Lluvia de cada día (mm en 24 horas)</h3><div class="barras">' + s.ll.map((v, i) => `<div><b>${n(v)}</b><u style="height:${v / mx * 78}px"></u>${DIAS[i][1].replace('Miércoles', 'Miér.').replace('Martes', 'Mar.').replace('Jueves', 'Jue.').replace('Viernes', 'Vie.').replace('Sábado', 'Sáb.').replace('Domingo', 'Dom.').replace('Lunes', 'Lun.')}</div>`).join('') + '</div>' +
        (S.dia === 'obs' ? '<h3>Cantones con más lluvia observada el 23 (mm)</h3>' + barras(['mmobs'], ['#3A7BBF'], .5) + '<p class="cl">Mapa interpolado de la lluvia de 24 horas. Es el promedio de todo el cantón.</p>' : (S.dia === 'dias' ? '<h3>Cantones con más lluvia en los cinco días (mm)</h3>' + barras(['lluvia_5d_mm'], ['#3A7BBF'], .5) : `<h3>Cantones con más lluvia el ${DIAS.find(d => d[0] === S.dia)[1].toLowerCase()} (mm)</h3>` + (barras(['mm' + S.dia], ['#3A7BBF'], .5) || '<p>No se espera lluvia apreciable ese día.</p>')) + '<p class="cl">Promedio de los modelos en todo el cantón. En un sitio puntual puede llover más.</p>') +
        (M ? `<h3>Marea y oleaje</h3><table><thead><tr><th>Día</th><th>Pleamar más alta en ${M[0]}</th><th>Ola máxima en costa abierta*</th></tr></thead><tbody>${DIAS.map((d, i) => `<tr${i < 2 ? ' class="on"' : ''}><td>${d[1]}${i < 3 ? ' · aguaje' : ''}</td><td>${n(M[i + 1], 2)} m</td><td>${ola[i]} m</td></tr>`).join('')}</tbody></table><p class="cl">*Oleaje de referencia frente a Manta.</p>` : '') +
        (Z && M ? `<h3>¿La marea real va como la tabla?</h3><table><thead><tr><th>${M[0]}, ${Z[0]}</th><th>Tabla INOCAR</th><th>Medida</th></tr></thead><tbody><tr><td>Pleamar</td><td>${n(Z[1], 2)} m</td><td><b>${n(Z[2], 2)} m</b></td></tr></tbody></table><p>${Z[3]}</p>` : '');
    } },
  suelo: { n: 'Suelo', q: '¿Dónde puede estar saturado el suelo?', col: '#F03B20', capas: ['suelo'], nota: 'Es el índice de precipitación antecedente (API) del 23 de diciembre, de 1 a 4. Se calcula con la lluvia de los días anteriores. Muestra dónde es más probable que el suelo esté saturado; no es una medición en el terreno ni un porcentaje. El escenario usa el valor más alto entre el 21 y el 23.',
    panel(R, s) {
      const m = s.sa + s.sx, J = R.filter(r => r.api >= 2 && r.dias_lluvia >= 1).sort((a, b) => b.dias_lluvia - a.dias_lluvia || b.api - a.api).slice(0, 5).map(r => r.c);
      let h = kp([[n(m), 'km² con posible saturación alta o muy alta'], [n(s.sm), 'km² con posible saturación media'], S.c ? [n(s.api, 1), 'valor medio del índice, de 1 a 4'] : [n(R.filter(r => r.sa + r.sx >= 10).length), 'cantones con zonas en alta o muy alta']]);
      const b = barras(['sx', 'sa'], ['#800026', '#F03B20'], .99); if (b) h += '<h3>Más área con el suelo muy húmedo (km²)</h3>' + clave([['#800026', 'Muy alta'], ['#F03B20', 'Alta']]) + b;
      h += '<h3>Qué dice el mapa</h3><p>Un suelo saturado casi no absorbe más agua. Ahí, una lluvia menor puede causar inundación o deslizamiento.</p>';
      if (S.c) h += `<p>Posible saturación en ${esc(R[0].c)}, en promedio: <b>${SL[Math.max(1, Math.min(4, Math.round(s.api)))].toLowerCase()}</b>.</p>`;
      else h += m >= 1 ? `<p>Las zonas más húmedas están en <b>${esc(y(R.filter(r => r.sa + r.sx > 0).sort((a, b) => b.sa + b.sx - a.sa - a.sx).slice(0, 3).map(r => r.c)))}</b>.</p>` : `<p>No hay zonas en alta o muy alta ${don()}.</p>`;
      if (J.length) h += S.c ? '<p>Además, aquí se espera lluvia fuerte del 24 al 28.</p>' : `<p><b>Suelo húmedo y lluvia fuerte coinciden</b> en ${esc(y(J))}.</p>`;
      return h;
    } },
  inund: { n: 'Inundaciones', q: '¿Dónde puede inundarse?', col: AZ, capas: ['inund', 'mareal', 'rios'], nota: 'La prioridad ordena el seguimiento; no confirma que un sitio se vaya a inundar. Fuentes: modelos de lluvia, SitRep 163 y base de eventos SNGR, INOCAR, NOAA y susceptibilidad a inundaciones.',
    panel(R, s) {
      let h = kp([[n(s.km2_inund_alta), 'km² en prioridad alta'], [n(s.exp_inund), 'personas en zona de inundación'], [n(s.rd), pl(s.rd, 'río o estero desbordado', 'ríos o esteros desbordados') + `; ${s.rt} con tendencia a subir`]]);
      const b = barras(['km2_inund_alta'], [AZ], .99); if (b) h += '<h3>Más área en prioridad alta (km²)</h3>' + b;
      h += '<h3>Qué dice el mapa</h3>';
      if (s.km2_inund_alta >= 1) { h += S.c ? `<p>Hay <b>${n(s.km2_inund_alta)} km²</b> en prioridad alta. Los modelos dan unos ${n(s.lluvia_5d_mm)} mm en cinco días.</p>` : `<p>El agua puede cubrir más terreno en <b>${esc(y(top(R, 'km2_inund_alta', .99)))}</b>.</p>`; }
      else h += `<p>No hay zonas de inundación en prioridad alta ${don()}.</p>`;
      if (s.exp_queb >= 50) h += `<p>Además, unas <b>${n(s.exp_queb)}</b> personas viven junto a quebradas al pie de ladera, que crecen en minutos.</p>`;
      const M = MAREA[S.p || (S.c ? '' : 'Guayas')]; if (M && !S.c) h += `<p><b>Aguaje, 23 al 26 de diciembre.</b> En ${M[0]} la pleamar llega a ${n(M[1], 2)} m el 24 y ${n(M[2], 2)} m el 25, según la tabla. El 27 y el 28 sigue alta.</p>`;
      return h;
    } },
  mm: { n: 'Deslizamientos', q: '¿Qué laderas pueden moverse?', col: CA, capas: ['mm'], nota: 'La prioridad ordena el seguimiento; no confirma que una ladera se vaya a mover. Fuentes: modelos de lluvia, lluvia acumulada, humedad del suelo, eventos SNGR y susceptibilidad a movimientos en masa.',
    panel(R, s) {
      const c = R.filter(r => r.km2_mm_alta >= 1).length; let h = kp([[n(s.km2_mm_alta), 'km² en prioridad alta'], [n(s.exp_mm), 'personas en zona de deslizamiento'], S.c ? [n(s.km2_mm_media), 'km² en prioridad media'] : [n(c), pl(c, 'cantón con prioridad alta', 'cantones con prioridad alta')]]);
      const b = barras(['km2_mm_alta'], [CA], .99); if (b) h += '<h3>Más área en prioridad alta (km²)</h3>' + b;
      h += '<h3>Qué dice el mapa</h3>' + (s.km2_mm_alta >= 1 ? (S.c ? `<p>Hay <b>${n(s.km2_mm_alta)} km²</b> de laderas en prioridad alta.</p>` : `<p>Las laderas con más señales de peligro están en <b>${esc(y(top(R, 'km2_mm_alta', .99)))}</b>.</p>` + (s.exp_mm >= 50 ? `<p>Hay más gente expuesta en ${esc(y(top(R, 'exp_mm')))}.</p>` : '')) : `<p>No hay laderas en prioridad alta ${don()} para estos días.</p>`);
      return h + '<p><b>Señales de alerta:</b> grietas nuevas, árboles o postes inclinados, agua turbia que brota de la ladera. Si las ve, aléjese y llame al ECU 911.</p>';
    } },
  pob: { n: 'Población', q: '¿Cuánta gente vive en la zona expuesta?', col: VO, capas: ['pob', 'zona'], nota: 'Son personas estimadas que viven en la zona; no son personas afectadas. Las quebradas se trazaron en la Costa y el flanco occidental de la Sierra. Fuentes: INEC, Censo 2022, y escenario LANDA.',
    panel(R, s) {
      const d = s.exp_mapa - s.exp_antes; let h = kp([[n(s.expuestas), 'personas expuestas en total'], [n(s.exp_mapa), 'en zona de inundación o deslizamiento'], [n(s.exp_queb), 'más, junto a quebradas al pie de ladera']]);
      const b = barras(['exp_mapa', 'exp_queb'], [VO, HO]); if (b) h += '<h3>Personas expuestas por cantón</h3>' + clave([[VO, 'Inundación o deslizamiento'], [HO, 'Junto a quebradas']]) + b;
      if (s.expuestas > 0) h += `<h3>Quiénes son</h3><div class="q4">${[['ninos_0_14', 'menores de 15 años'], ['mayores_65', 'de 65 años o más'], ['discapacidad', 'con discapacidad'], ['hogares_rep_mujer', 'hogares con representante mujer']].map(([k, t]) => `<div><b>${n(s[k])}</b><span>${t}</span></div>`).join('')}</div>`;
      return h + '<h3>Cambio frente al escenario del 22 al 26</h3>' + (Math.abs(d) >= 1 ? `<p>En zona de inundación o deslizamiento hay <b>${n(Math.abs(d))}</b> personas ${d < 0 ? 'menos' : 'más'}. Antes eran ${n(s.exp_antes)}.</p>` : `<p>La zona de inundación o deslizamiento no cambia ${don()}.</p>`);
    } },
  serv: { n: 'Servicios', q: '¿Qué servicios están en la zona?', col: OC, capas: ['serv', 'estatal', 'zona'], nota: 'Expuesto quiere decir que está dentro de la zona, no que esté dañado. Fuentes: MSP, MINEDEC, MIT, ARCONEL y OpenStreetMap (agua).',
    panel(R, s) {
      let h = kp([[n(s.hosp_z + s.salud_z), pl(s.hosp_z + s.salud_z, 'servicio de salud', 'servicios de salud') + ' en zona expuesta'], [n(s.educ_z), pl(s.educ_z, 'unidad educativa', 'unidades educativas') + ' en zona expuesta'], [n(s.via_km_z), 'km de vía estatal en zona expuesta']]);
      h += `<table><thead><tr><th>Servicio</th><th>En zona expuesta</th><th>Junto a quebrada</th></tr></thead><tbody>${TS.map(t => `<tr><td>${t[1]}</td><td><b>${n(s[t[4] + '_z'])}</b></td><td>${n(s[t[4] + '_q'])}</td></tr>`).join('')}<tr><td>Kilómetros de vía estatal</td><td><b>${n(s.via_km_z)}</b></td><td>${n(s.via_km_q)}</td></tr></tbody></table>`;
      const b = barras(['sz', 'sq'], [OC, '#E9CB8D']); if (b) h += '<h3>Cantones con más servicios expuestos</h3>' + clave([[OC, 'En zona expuesta'], ['#E9CB8D', 'Junto a quebrada']]) + b; return h;
    } },
  acc: { n: 'Acceso', q: '¿Quién podría quedar sin paso?', col: MO, capas: ['com', 'vias'], nota: 'Es un modelo, no un reporte de vías cerradas. Confirme el estado de la vía antes de salir. Fuentes: red vial MIT, provincial y OpenStreetMap; estado vial MIT/ECU 911 del 13 de diciembre; Censo 2022.',
    panel(R, s) {
      let h = kp([[n(s.com_ais), pl(s.com_ais, 'comunidad podría', 'comunidades podrían') + ' quedar sin paso'], [n(s.pob_ais), 'personas viven ahí'], [n(s.pob_larga), 'personas más tendrían una ruta mucho más larga']]);
      const b = barras(['pob_ais', 'pob_larga'], [MO, AM]); if (b) h += '<h3>Personas con el acceso en riesgo</h3>' + clave([[MO, 'Podrían quedar aisladas'], [AM, 'Ruta mucho más larga']]) + b;
      h += '<h3>Qué dice el mapa</h3>' + (s.com_ais > 0 ? (S.c ? '' : `<p>El mayor riesgo de aislamiento está en <b>${esc(y(top(R, 'pob_ais')))}</b>.</p>`) + '<p>Conviene acercar agua, alimentos y medicinas cuanto antes: la lluvia fuerte sigue el 25 y vuelve el 28.</p>' : s.pob_larga > 0 ? '<p>Ninguna comunidad quedaría sin paso, pero algunas tendrían que dar una vuelta larga.</p>' : '<p>El modelo no deja comunidades sin paso ni con rutas mucho más largas.</p>');
      return h + '<p>El modelo supone que se inundan las vías bajas y que se corta el paso en laderas muy inestables.</p>';
    } },
  asis: { n: 'Asistencia', q: '¿Qué ayuda haría falta?', col: AS, capas: ['nec', 'sitios', 'abiertos'], nota: 'Son cantidades para planificar; no reemplazan la evaluación inicial de necesidades (EVIN). Usa el método de los Informes 7 y 8: escenario medio de desplazamiento, 9,7 % en alojamiento temporal y kits para familias de 4 personas. Fuentes: SNGR (SitRep 163, Plan de Acción Nacional y sitios calificados), Manual Esfera, INEC y NOAA.',
    panel(R, s) {
      const D = ASI, prov = S.c ? R[0].p : S.p, E = prov ? (D.prov[prov] || {}) : Object.values(D.prov).reduce((a, v) => { Object.keys(v).forEach(k => { a[k] = (a[k] || 0) + v[k]; }); return a; }, {}), cc = new Set(R.map(r => r.cc)), Q = D.abiertos.filter(a => cc.has(a[2])), t = (i) => Q.reduce((a, r) => a + r[i], 0), falta = R.filter(r => r.fa > 0).sort((a, b) => b.fa - a.fa);
      let h = '<h3>Lo que ya pasó (reporte de la SNGR)</h3>' + kp([[n(t(4)), 'personas están en alojamientos temporales'], [n(t(3)), pl(t(3), 'alojamiento temporal abierto', 'alojamientos temporales abiertos')], [n(E.dam), 'personas damnificadas' + (S.c ? ' en toda la provincia' : '') + ' desde el 29 de agosto']]) +
        '<p class="cl">SitRep 163, al 23 de diciembre. Son personas que ya salieron de su casa.</p>' + (t(5) ? `<p>${n(t(5))} ${pl(t(5), 'alojamiento funciona en una unidad educativa', 'alojamientos funcionan en unidades educativas')}. La norma no permite ese uso y conviene buscar otro sitio.</p>` : '') +
        '<h3>Podría sumarse del 24 al 28 (cálculo)</h3>' + kp([[n(s.dm), 'personas más podrían tener que salir de su casa por un tiempo'], [n(s.fk), 'familias que necesitarían kits'], [n(s.af), 'de esas personas irían a alojamiento temporal']]) +
        '<p class="cl">Es una estimación, no un conteo. De cada 100 personas que salen, unas 10 van a alojamiento temporal (9,7 %, Plan de Acción Nacional). El resto va donde familiares o vecinos.</p>' +
        (s.exp_queb >= 50 ? `<div class="di"><p><b>Ojo con las quebradas.</b> Otras ${n(s.exp_queb)} personas viven junto a quebradas al pie de ladera. No están en este cálculo. Si una crece, la necesidad puede ser mucho mayor.</p></div>` : '');
      const b = barras(['dm'], [AS], .5); if (b) h += '<h3>Personas que podrían salir de su casa, por cantón</h3>' + b;
      if (s.dm >= 1 || s.ab > 0) {
        h += '<h3>Qué haría falta para 15 días</h3>' + (s.dm < 1 ? '' : `<table><thead><tr><th>Para las familias que podrían salir</th><th>Cantidad</th></tr></thead><tbody>${[['Kits de alimentos para 3 días', s.fk], ['Kits de alimentos para 15 días', s.fk], ['Kits de higiene personal', s.fk], ['Kits de limpieza familiar', s.fk], ['Recipientes de agua (2 por familia)', s.fk * 2], ['Kits de cloración, viviendas sin agua segura', s.cl]].map(([a, v]) => `<tr><td>${a}</td><td><b>${n(v)}</b></td></tr>`).join('')}</tbody></table>`) + `<table><thead><tr><th>En alojamientos temporales: hoy más lo que podría sumarse</th><th>Cantidad</th></tr></thead><tbody>${[[`Personas (${n(s.ab)} de hoy + ${n(s.af)})`, s.at], ['Agua (litros por día)', s.at * 15], ['Colchonetas y mantas', s.at], ['Letrinas', Math.ceil(s.at / 20)]].map(([a, v]) => `<tr><td>${a}</td><td><b>${n(v)}</b></td></tr>`).join('')}</tbody></table>`;
        h += '<h3>¿Alcanza el alojamiento temporal?</h3>' + (S.c ? `<p>Hay ${n(s.ut)} ${pl(s.ut, 'sitio utilizable', 'sitios utilizables')}, con unas ${n(s.pz)} plazas. ${s.fa > 0 ? `<b>Faltarían ${n(s.fa)} plazas.</b>` : `Alcanzaría para las ${n(s.at)} personas.`}</p>` : falta.length ? `<p><b>Faltarían ${n(s.fa)} plazas</b> en ${falta.length} ${pl(falta.length, 'cantón', 'cantones')}. Los más ajustados: ${esc(y(falta.slice(0, 4).map(r => `${r.c} (${n(r.fa)})`)))}.</p>` : `<p>Alcanzaría para las ${n(s.at)} personas, con ${n(s.ut)} sitios utilizables.</p>`) + '<p class="cl">Compara las plazas con las personas de hoy más las que podrían sumarse. No cuenta unidades educativas ni sitios a 150 m o menos de la zona expuesta. Las plazas son un promedio por provincia.</p>';
        if (!prov) h += `<h3>¿Alcanzan los kits del país?</h3><table><thead><tr><th>Kit</th><th>Existencias del plan</th><th>Cubre, como máximo</th></tr></thead><tbody>${[['Alimentos, 3 días', 25447], ['Alimentos, 15 días', 7333], ['Higiene personal', 7344], ['Limpieza familiar', 9992]].map(([a, v]) => `<tr><td>${a}</td><td>${n(v)}</td><td><b>${n(Math.min(100, v / s.fk * 100))} %</b></td></tr>`).join('')}</tbody></table><p class="cl">Es el mejor caso: supone que todo sigue en bodega. Una parte ya se entregó.</p>`;
      } else h += `<p>El modelo no estima desplazamiento ${don()} para estos días.</p>`;
      h += `<h3>Qué se ha hecho ya${prov ? ' en ' + esc(prov) : ''}</h3><p class="cl">Desde el 29 de agosto, al 23 de diciembre. ${S.c ? 'El reporte da estos datos por provincia.' : ''}</p><table><tbody><tr><td>Bienes entregados por la SNGR</td><td><b>${n(E.b1)}</b></td></tr><tr><td>Bienes entregados por otras instituciones</td><td><b>${n(E.b2)}</b></td></tr><tr><td>Bonos habilitados por el MTDH</td><td><b>${n(E.bonos)}</b></td></tr></tbody></table>`;
      return h;
    } }
};

/* ---------- interfaz ---------- */
const f = (c, t, k = '') => `<div class="f"><u class="${k}" style="${k === 'r' ? 'border-color' : 'background'}:${c}"></u>${t}</div>`;
const g = (k, t, b) => `<div class="g"><label><input type="checkbox" data-k="${k}"${S.off[k] ? '' : ' checked'}>${t}</label>${S.off[k] ? '' : b}</div>`;
const ZL = f(AZ, 'Zona de inundación') + f(CA, 'Zona de deslizamiento') + f('#50326E', 'Ambas') + f(FU, 'Quebradas al pie de ladera');
const LEY = {
  suelo: () => g('suelo', 'Posible saturación del suelo', [4, 3, 2, 1].map(i => f(SP[i], SL[i])).join('')),
  lluvia: () => S.dia === 'dias' ? '<h4>Días con lluvia fuerte</h4>' + [1, 2, 3, 4].map(i => f(DP[i], i + pl(i, ' día', ' días'))).join('') : `<h4>${S.dia === 'obs' ? 'Lluvia observada el 23 (mm)' : 'Lluvia en 24 horas (mm)'}</h4>` + PL.map((t, i) => f(PAL[i], t)).slice(0, S.dia === 'obs' ? 8 : 7).join(''),
  inund: () => g('inund', 'Prioridad', f(AZ, 'Alta') + f('#6FA5D6', 'Media') + f('#BCD6EE', 'Preventiva')) + g('mareal', 'Zona baja con aguaje', f('#19A7A0', 'Influencia de la marea')) + g('rios', 'Ríos y esteros', f(FU, 'Desbordado', 'p') + f('#F2A33A', 'Tendencia a subir', 'p')),
  mm: () => g('mm', 'Prioridad', f(CA, 'Alta') + f('#DDA063', 'Media') + f('#F1DBBB', 'Preventiva')),
  pob: () => g('pob', 'Personas expuestas', PB.map(b => f(b[1], b[2])).join('')) + g('zona', 'Zona expuesta', ZL),
  serv: () => g('serv', 'Servicios', TS.map((t, i) => `<button type="button" class="f fil" data-s="${i}" aria-pressed="${S.st[i]}"><u class="p" style="background:${t[2]}"></u>${t[0].replace(' de la red vial estatal', '')}</button>`).join('')) + g('estatal', 'Vía estatal expuesta', f(RO, 'En zona expuesta', 'r') + f('#E79A8E', 'Junto a quebrada', 'r')) + g('zona', 'Zona expuesta', ZL),
  acc: () => g('com', 'Comunidades', f(MO, 'Podría quedar sin paso', 'p') + f(AM, 'Ruta mucho más larga', 'p')) + g('vias', 'Vías (modelo)', f(RO, 'Podría cortarse', 'r') + f('#EBA57F', 'Paso restringido', 'r')),
  asis: () => g('nec', 'Podrían salir de su casa (cálculo)', NB.map(b => f(b[1], b[2])).join('')) + g('abiertos', 'Alojamientos abiertos', f(FU, 'Personas alojadas hoy', 'p')) + g('sitios', 'Sitios calificados', f('#1E2A22', 'Utilizables, sin unidades educativas', 'p'))
};
let leyA = !matchMedia('(max-width:860px)').matches;
function leyenda() { $('#ley').innerHTML = `<details${leyA ? ' open' : ''}><summary>Leyenda y capas</summary>${LEY[S.t]()}</details>`; $('#ley details').addEventListener('toggle', e => { leyA = e.target.open; }); }
function panel() {
  const T = TEMAS[S.t], R = filas(), P = $('#panel'); P.style.setProperty('--a', T.col);
  P.innerHTML = `<h2>${T.q}</h2><p class="lugar"><span>${esc(lugar())}${S.c ? ', ' + esc(R[0].p) : ''}</span>${S.c ? `<button type="button" data-v="p">Ver ${esc(R[0].p)}</button>` : ''}${S.p || S.c ? '<button type="button" data-v="e">Ver todo el país</button>' : ''}</p>` + (S.c === '1322' ? '<div class="di"><p><b>Atención especial.</b> San Vicente registra 27 personas fallecidas en diciembre (SNGR). Sus quebradas crecen con menos lluvia que la que aquí se llama fuerte.</p></div>' : '') + T.panel(R, suma(R)) + `<p class="nota">${T.nota}<br>Elaborado por: Diego Jurado - LANDA</p>`; P.scrollTop = 0;
}
function nav() { $('#temas').innerHTML = Object.entries(TEMAS).map(([k, t]) => `<button type="button" role="tab" data-t="${k}" aria-selected="${k === S.t}">${t.n}</button>`).join(''); const b = $('#temas [aria-selected=true]'), c = $('#temas'); if (b && c.scrollWidth > c.clientWidth) c.scrollLeft = b.offsetLeft - 40; }
function dias() { const d = $('#dias'); d.hidden = S.t !== 'lluvia'; d.innerHTML = `<button type="button" data-d="dias" aria-pressed="${S.dia === 'dias'}">Los 5 días</button>` + DIAS.map(([k, t]) => `<button type="button" data-d="${k}" aria-pressed="${S.dia === k}">${t}</button>`).join('') + `<button type="button" data-d="obs" aria-pressed="${S.dia === 'obs'}">Observada el 23</button>`; }
function marca(z) {
  sel.clearLayers(); const F = S.c ? CAN.features.find(q => q.properties.cc === S.c) : S.p ? PRO.features.find(q => q.properties.p === S.p) : null;
  if (F) L.geoJSON(F, { pane: 'sel', interactive: false, style: { color: '#123D24', weight: 3, fill: false } }).addTo(sel);
  if (z) map.fitBounds(F ? L.geoJSON(F).getBounds() : EXT, { padding: [26, 26], maxZoom: 12, animate: false });
}
function url() { history.replaceState(null, '', '#' + [S.t, S.c || encodeURIComponent(S.p)].filter(Boolean).join('/')); }
function todo(z) { map.invalidateSize({ pan: false }); nav(); dias(); leyenda(); panel(); marca(z); pinta(); url(); $('#prov').value = S.p; }
function canton(cc, z) { const r = CAN.features.find(q => q.properties.cc === cc).properties; S.c = cc; S.p = r.p; todo(z); }
const VALOR = { suelo: r => `Posible saturación del suelo: ${SL[Math.max(1, Math.min(4, Math.round(r.api)))].toLowerCase()}`, lluvia: r => S.dia === 'obs' ? `${n(r.mmobs)} mm observados el 23 de diciembre` : S.dia === 'dias' ? `${n(r.lluvia_5d_mm)} mm en cinco días<br>${n1(r.dias_lluvia)} ${pl(r.dias_lluvia, 'día', 'días')} con lluvia fuerte` : `${n(r.ll[+S.dia - 24])} mm el ${S.dia} de diciembre`, inund: r => `${n(r.km2_inund_alta)} km² en prioridad alta`, mm: r => `${n(r.km2_mm_alta)} km² en prioridad alta`, pob: r => `${n(r.expuestas)} personas expuestas`, serv: r => `${n(r.sz + r.sq)} servicios expuestos`, acc: r => `${n(r.pob_ais)} personas podrían quedar aisladas`, asis: r => `${n(r.dm)} personas más podrían salir de su casa (cálculo)${r.ab ? `<br>${n(r.ab)} están hoy en alojamientos temporales` : ''}` };

Promise.all([json('cantones.json'), json('provincias.json'), json('fuera.json'), json('asistencia.json')]).then(([c, p, fu, as]) => {
  CAN = c; PRO = p; ASI = as; CAN.features.forEach(q => { const r = q.properties; r.sz = TS.reduce((a, t) => a + r[t[4] + '_z'], 0); r.sq = TS.reduce((a, t) => a + r[t[4] + '_q'], 0); DIAS.forEach((d, i) => { r['mm' + d[0]] = r.ll[i]; }); });
  L.geoJSON(fu, { pane: 'mar', interactive: false, style: { stroke: false, fillColor: '#DDE8E6', fillOpacity: .78 } }).addTo(map);
  L.geoJSON(CAN, { pane: 'lim', interactive: false, style: { color: '#6E7F73', weight: .5, fill: false } }).addTo(map); L.geoJSON(PRO, { pane: 'lim', interactive: false, style: { color: '#24352A', weight: 1.4, fill: false } }).addTo(map);
  CAN.features.forEach(q => { q.bb = L.geoJSON(q).getBounds(); });
  map.on('click', e => { const q = cual(e.latlng); if (q) canton(q.properties.cc, false); });
  if (matchMedia('(hover:hover)').matches) { const tt = L.tooltip({ offset: [14, 0], direction: 'right' }); let ul = null; map.on('mousemove', e => { const q = cual(e.latlng); if (!q) { ul = null; return map.closeTooltip(tt); } if (q !== ul) { ul = q; tt.setContent(`<b>${esc(q.properties.c)}</b><br>${VALOR[S.t](q.properties)}`); } tt.setLatLng(e.latlng); if (!map.hasLayer(tt)) tt.addTo(map); }); map.on('mouseout', () => map.closeTooltip(tt)); }
  const ps = PRO.features.map(q => q.properties.p).sort((a, b) => a.localeCompare(b, 'es')); $('#prov').insertAdjacentHTML('beforeend', ps.map(q => `<option>${esc(q)}</option>`).join('')); const D = CAN.features.map(q => q.properties).sort((a, b) => a.c.localeCompare(b.c, 'es')); $('#lista').innerHTML = D.map(r => `<option value="${esc(r.c)}, ${esc(r.p)}">`).join('');
  const h = decodeURIComponent(location.hash.slice(1)).split('/'); if (TEMAS[h[0]]) S.t = h[0]; if (h[1]) { const r = D.find(q => q.cc === h[1]); if (r) { S.c = r.cc; S.p = r.p; } else if (ps.includes(h[1])) S.p = h[1]; }
  todo(true);
}).catch(() => { $('#carga').hidden = false; $('#carga').textContent = 'No se pudieron cargar los datos. Recargue la página.'; });

$('#temas').addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (b && CAN) { S.t = b.dataset.t; map.closePopup(); todo(false); } });
$('#temas').addEventListener('keydown', e => { if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return; const k = Object.keys(TEMAS); S.t = k[(k.indexOf(S.t) + (e.key === 'ArrowRight' ? 1 : -1) + k.length) % k.length]; todo(false); $('#temas [aria-selected=true]').focus(); });
$('#dias').addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (b) { S.dia = b.dataset.d; dias(); leyenda(); const y0 = $('#panel').scrollTop; panel(); $('#panel').scrollTop = y0; pinta(); } });
$('#prov').addEventListener('change', e => { S.p = e.target.value; S.c = ''; $('#busca').value = ''; todo(true); });
function buscar(fin) { const q = norm($('#busca').value); if (!q) return; const D = CAN.features.map(k => k.properties), ex = D.find(r => norm(r.c + ', ' + r.p) === q), v = ex ? [ex] : D.filter(r => norm(r.c) === q), i = v.length ? v : D.filter(r => norm(r.c).startsWith(q)); if (ex || (fin && i.length)) { if ((ex || i[0]).cc === S.c) return; canton((ex || i[0]).cc, true); if (matchMedia('(max-width:860px)').matches) $('#busca').blur(); } }
$('#busca').addEventListener('input', () => CAN && buscar(false)); $('#busca').addEventListener('change', () => CAN && buscar(true)); $('#busca').addEventListener('keydown', e => { if (e.key === 'Enter' && CAN) buscar(true); });
$('#panel').addEventListener('click', e => { const b = e.target.closest('[data-cc]'), v = e.target.closest('[data-v]'); if (b) canton(b.dataset.cc, true); else if (v) { S.c = ''; if (v.dataset.v === 'e') S.p = ''; $('#busca').value = ''; todo(true); } });
$('#ley').addEventListener('change', e => { const k = e.target.dataset.k; if (k) { S.off[k] = !e.target.checked; leyenda(); pinta(); } });
$('#ley').addEventListener('click', async e => { const b = e.target.closest('[data-s]'); if (!b) return; const i = +b.dataset.s; S.st[i] = !S.st[i]; leyenda(); const l = await get('serv'); S.st[i] ? l.addLayer(l.partes[i]) : l.removeLayer(l.partes[i]); });
$('#cafe-b').addEventListener('click', () => $('#cafe').showModal()); $('#cafe').addEventListener('click', e => { if (e.target === e.currentTarget) e.currentTarget.close(); });
$('#acerca-b').addEventListener('click', () => $('#acerca').showModal()); $('#acerca').addEventListener('click', e => { if (e.target === e.currentTarget) e.currentTarget.close(); });
$('#csv').addEventListener('click', () => {
  const H = [['p', 'Provincia'], ['c', 'Cantón'], ['cc', 'Código'], ['dias_lluvia', 'Días con lluvia fuerte'], ['lluvia_5d_mm', 'Lluvia 5 días (mm)'], ['api', 'Índice de humedad del suelo, API 23 dic (1 a 4)'], ['sa', 'Posible saturación alta (km2)'], ['sx', 'Posible saturación muy alta (km2)'], ['km2_inund_alta', 'Inundación, prioridad alta (km2)'], ['km2_mm_alta', 'Movimientos en masa, prioridad alta (km2)'], ['expuestas', 'Personas expuestas'], ['exp_inund', 'En zona de inundación'], ['exp_mm', 'En zona de deslizamiento'], ['exp_queb', 'Junto a quebradas'], ['ninos_0_14', 'Menores de 15'], ['mayores_65', '65 o más'], ['discapacidad', 'Con discapacidad'], ['hogares_rep_mujer', 'Hogares con representante mujer'], ['hosp_z', 'Hospitales en zona'], ['salud_z', 'Centros de salud en zona'], ['educ_z', 'Unidades educativas en zona'], ['puentes_z', 'Puentes en zona'], ['subest_z', 'Subestaciones en zona'], ['agua_z', 'Agua y saneamiento en zona'], ['via_km_z', 'Vía estatal en zona (km)'], ['com_ais', 'Comunidades que podrían quedar aisladas'], ['pob_ais', 'Personas en esas comunidades'], ['pob_larga', 'Personas con ruta mucho más larga'], ['dm', 'Personas que podrían desplazarse, escenario medio'], ['fk', 'Familias que necesitarían kits'], ['af', 'De ellas, a alojamiento temporal'], ['ab', 'Personas alojadas hoy (SitRep 163)'], ['pz', 'Plazas estimadas'], ['fa', 'Plazas que faltarían'], ['cl', 'Viviendas expuestas sin agua segura'], ['mmobs', 'Lluvia observada el 23 dic (mm)']];
  const t = '\ufeff' + H.map(h => h[1]).join(';') + '\n' + CAN.features.map(q => q.properties).sort((a, b) => a.p.localeCompare(b.p, 'es') || a.c.localeCompare(b.c, 'es')).map(r => H.map(h => typeof r[h[0]] === 'number' ? String(r[h[0]]).replace('.', ',') : h[0] === 'cc' && /^X/.test(r.cc) ? '' : r[h[0]]).join(';')).join('\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([t], { type: 'text/csv;charset=utf-8' })); a.download = 'LANDA_datos_por_canton_24_28dic2026.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
});
addEventListener('resize', () => map.invalidateSize());
})();
