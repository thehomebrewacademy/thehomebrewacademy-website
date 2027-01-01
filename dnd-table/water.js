// Water that knows what it is: rivers with a current, waterfalls, lakes, and oceans with tides (HOW-IT-WORKS.md, section 3).
// Nothing here draws or touches a creature: it answers questions about a map. G is the map's geometry (mapGeo).
// A body of water is every wet square that touches another. What the DM set for one is kept in map.waters, by one of its own squares:
//   {k: 'river' | 'lake' | 'ocean', no: 1 when the DM said no to the guess, turn: 1 when it flows the other way, spd: feet a round, salt: 1 or 0,
//    tide: 1, hi, lo: feet over and under the middle, ht, lt: the hours of high and low tide, run: feet the edge moves for each foot of tide,
//    at: the tide that is on the map now, dry: {square: depth} left dry by it, wet: {square: 1} covered by it, falls: {square: {spd, from}}}
(function (root) {
  'use strict';
  const key = (x, y) => x + ',' + y, un = k => k.split(',').map(Number), memo = new WeakMap(), FALL = 10, num = (v, lo, hi, d) => Number.isFinite(+v) && v !== '' && v != null ? Math.max(lo, Math.min(hi, +v)) : d;
  const depthAt = (m, k) => +((m.wet || {})[k]) || ({water: 10, frigid: 10, shallow: 2}[(m.env || {})[k]] || 0);
  const topAt = (m, k) => (+((m.gh || {})[k]) || 0) + depthAt(m, k);
  const spread = (G, from, ok) => { const got = [...from], seen = new Set(from); for (let i = 0; i < got.length; i++) G.neighbors(...un(got[i])).forEach(([x, y]) => { const k = key(x, y); if (!seen.has(k) && G.inside(x, y) && ok(k)) { seen.add(k); got.push(k); } }); return got; };
  // How far every square of it is from some of its squares, in squares, by water only
  const steps = (G, set, from) => { const d = new Map(from.map(k => [k, 0])), q = [...from]; for (let i = 0; i < q.length; i++) G.neighbors(...un(q[i])).forEach(([x, y]) => { const k = key(x, y); if (set.has(k) && !d.has(k)) { d.set(k, d.get(q[i]) + 1); q.push(k); } }); return d; };
  const farthest = d => [...d.entries()].reduce((a, b) => b[1] > a[1] ? b : a);

  // The bodies of water on a map, largest first
  function bodies(G, m) {
    if (memo.has(m)) return memo.get(m);
    const all = [...new Set([...Object.keys(m.wet || {}), ...Object.keys(m.env || {})])].filter(k => depthAt(m, k) > 0 && G.inside(...un(k))), seen = new Set(), wet = new Set(all), out = [], area = G.W * G.H, sets = m.waters || {};
    const rim = k => { const [x, y] = un(k); return x === 0 || y === 0 || x === G.W - 1 || y === G.H - 1; };
    // Water that joins is cut in two where a narrow stretch meets a wide one (35 feet or more across), so a river can run into a lake or the sea
    const parts = cells => { const set = new Set(cells), bank = cells.filter(k => G.neighbors(...un(k)).some(([x, y]) => !set.has(key(x, y)))), land = steps(G, set, bank), core = cells.filter(k => !bank.length || land.get(k) >= 3); if (!core.length || core.length === cells.length) return [cells]; const near = steps(G, set, core), wide = new Set(cells.filter(k => near.get(k) <= 3)), rivers = [], got = new Set(); cells.forEach(k => { if (wide.has(k) || got.has(k)) return; const c = spread(G, [k], q => set.has(q) && !wide.has(q)); c.forEach(q => got.add(q)); const cs = new Set(c), long = farthest(steps(G, cs, [farthest(steps(G, cs, [k]))[0]]))[1] + 1; if (c.length >= 8 && long >= 6) rivers.push(c); else c.forEach(q => wide.add(q)); });
      if (!rivers.length) return [cells]; const done = new Set(), out = []; wide.forEach(k => { if (done.has(k)) return; const c = spread(G, [k], q => wide.has(q)); c.forEach(q => done.add(q)); out.push(c); }); return [...out, ...rivers.map(c => Object.assign(c, {river: true}))]; };
    const whole = []; all.forEach(k0 => { if (seen.has(k0)) return; const cells = spread(G, [k0], k => wet.has(k)); cells.forEach(k => seen.add(k)); whole.push(...parts(cells)); });
    whole.forEach(cells => { const set = new Set(cells);
      const edge = new Set(cells.filter(rim)), done = new Set(), ends = []; edge.forEach(k => { if (done.has(k)) return; const g = spread(G, [k], q => edge.has(q)); g.forEach(q => done.add(q)); ends.push(g); });
      const mouths = []; if (cells.river) { const by = new Set(cells.filter(k => !edge.has(k) && G.neighbors(...un(k)).some(([x, y]) => { const q = key(x, y); return wet.has(q) && !set.has(q); }))), d2 = new Set(); by.forEach(k => { if (d2.has(k)) return; const g = spread(G, [k], q => by.has(q)); g.forEach(q => d2.add(q)); mouths.push(g); }); ends.push(...mouths); }
      const ref = Object.keys(sets).find(k => set.has(k)), s = ref ? sets[ref] : null, big = ends.some(g => g.length >= Math.min(G.W, G.H) * .9);
      const guess = cells.river || (ends.length > 1 && cells.length < area * .5) ? 'river' : big || (ends.length && m.setting === 'Coast') ? 'ocean' : 'lake';
      const kind = s && s.k ? s.k : '', shore = steps(G, set, cells.filter(k => G.neighbors(...un(k)).some(([x, y]) => !set.has(key(x, y))) || rim(k))), mid = farthest(shore)[0];
      out.push({cells, set, ends, mouths, guess, kind, s: s || {}, ref: ref || mid, mid, no: !!(s && s.no)}); });
    out.sort((a, b) => b.cells.length - a.cells.length); memo.set(m, out); return out;
  }
  const bodyAt = (G, m, k) => bodies(G, m).find(b => b.set.has(k)) || null;
  const nameOf = (b, k = b.kind || b.guess) => k === 'river' ? 'River' : k === 'ocean' ? 'Ocean' : b.cells.length < 40 ? 'Pond' : 'Lake';
  const asks = b => !b.kind && !b.no && b.cells.length >= 6;                   // the map asks "River?" about it
  const isSalt = b => b.s.salt != null ? !!b.s.salt : b.kind === 'ocean';
  const runs = b => b.kind ? b.kind === 'river' : b.guess === 'river' && !b.no; // running water, as the rules mean it

  // Which way a river goes: from one end to the other, following its bends. It runs downhill; on level ground, from the top or left of the map
  const flowMemo = new WeakMap();
  function flow(G, m, b) {
    if (flowMemo.has(b)) return flowMemo.get(b);
    let A, B; const by = [...b.ends].sort((p, q) => q.length - p.length);
    if (by.length > 1) { const g = by.slice(0, 8); let far = -1; g.forEach((p, i) => { const d = steps(G, b.set, p); g.forEach((q, j) => { if (j <= i) return; const v = Math.min(...q.map(k => d.get(k) || 0)); if (v > far) { far = v; A = p; B = q; } }); }); } // its two ends: the places on the edge of the map that are farthest apart
    else { A = by[0] || [farthest(steps(G, b.set, [b.mid]))[0]]; B = [farthest(steps(G, b.set, A))[0]]; }
    const high = g => g.reduce((t, k) => t + topAt(m, k), 0) / g.length, place = g => g.reduce((t, k) => { const [x, y] = un(k); return t + x + y; }, 0) / g.length;
    if (high(A) - high(B) < -.01 || (Math.abs(high(A) - high(B)) <= .01 && (b.mouths.includes(A) !== b.mouths.includes(B) ? b.mouths.includes(A) : place(A) > place(B)))) [A, B] = [B, A];
    if (b.s.turn) [A, B] = [B, A];
    const d = steps(G, b.set, B), next = new Map(), dir = new Map();
    b.cells.forEach(k => { const [x, y] = un(k), c = G.center(x, y), here = d.get(k); if (here == null) return; const low = G.neighbors(x, y).map(([a, z]) => key(a, z)).filter(q => d.has(q) && d.get(q) < here);
      if (!low.length) return; let vx = 0, vy = 0; low.forEach(q => { const p = G.center(...un(q)), l = Math.hypot(p[0] - c[0], p[1] - c[1]) || 1; vx += (p[0] - c[0]) / l; vy += (p[1] - c[1]) / l; }); const l = Math.hypot(vx, vy) || 1; vx /= l; vy /= l; dir.set(k, [vx, vy]);
      next.set(k, low.map(q => { const p = G.center(...un(q)), n = Math.hypot(p[0] - c[0], p[1] - c[1]) || 1; return [q, ((p[0] - c[0]) * vx + (p[1] - c[1]) * vy) / n]; }).sort((p, q) => q[1] - p[1])[0][0]); });
    const f = {from: A, to: B, d, next, dir, mouth: b.mouths.includes(B)}; flowMemo.set(b, f); return f;
  }
  const SPEED = 25; // 3 miles an hour, the current the 2024 rules give a typical river, is about 25 feet a round
  const speedOf = b => num(b.s.spd, 0, 500, SPEED);

  // Waterfalls: wherever a river's own surface drops 10 feet or more from one square to the next. Squares side by side are one fall
  const fallMemo = new WeakMap();
  function falls(G, m, b, ft = 5) {
    if ((b.kind || b.guess) !== 'river') return []; if (fallMemo.has(b)) return fallMemo.get(b);
    const f = flow(G, m, b), lips = new Map(); f.next.forEach((to, k) => { const [x, y] = un(k), here = f.d.get(k), low = G.neighbors(x, y).map(([a, z]) => key(a, z)).filter(q => f.d.has(q) && f.d.get(q) < here).sort((p, q) => topAt(m, p) - topAt(m, q))[0], drop = topAt(m, k) - topAt(m, topAt(m, k) - topAt(m, to) >= FALL ? to : low); if (drop >= FALL) lips.set(k, {to: topAt(m, k) - topAt(m, to) >= FALL ? to : low, drop}); });
    const seen = new Set(), out = []; lips.forEach((v, k) => { if (seen.has(k)) return; const cells = spread(G, [k], q => lips.has(q)); cells.forEach(q => seen.add(q)); const tall = Math.max(...cells.map(q => lips.get(q).drop)), sets = b.s.falls || {}, ref = Object.keys(sets).find(q => cells.includes(q)), s = ref ? sets[ref] : {}, base = speedOf(b);
      const ds = cells.map(q => f.dir.get(q)).filter(Boolean), a = Math.round(Math.atan2(ds.reduce((t, v) => t + v[1], 0), ds.reduce((t, v) => t + v[0], 0)) / (Math.PI / 4)) * Math.PI / 4;
      out.push({cells, dir: [Math.cos(a), Math.sin(a)], lip: new Map(cells.map(q => [q, lips.get(q)])), tall, ref: ref || cells[0], spd: num(s.spd, 0, 500, Math.max(10, base * 2)), from: num(s.from, 0, 1000, Math.max(10, Math.min(60, Math.round(tall / ft) * ft)))}); });
    fallMemo.set(b, out); return out;
  }
  // How fast the water goes on one square, in feet a round: the river's own speed, picking up toward a waterfall
  function speedAt(G, m, b, k, ft = 5) { const base = speedOf(b); let v = base; const f = flow(G, m, b), here = f.d.get(k); if (here == null) return 0; falls(G, m, b, ft).forEach(w => { const away = Math.min(...w.cells.map(q => { const n = here - f.d.get(q); if (n < 0) return Infinity; const [a, z] = un(k), [p, r] = un(q); return Math.max(n, Math.hypot(a - p, z - r)); })) * ft; if (away <= w.from) v = Math.max(v, w.spd - (w.spd - base) * (w.from ? away / w.from : 0)); }); return v; }
  // Where the current takes something in one round: {k: the square, ft, fall: how far it goes over a waterfall, out: at the edge of the map}
  function drift(G, m, b, k0, ft = 5, blocked = () => false) {
    const f = flow(G, m, b), W = falls(G, m, b, ft); let k = k0, t = 1, went = 0;
    for (let i = 0; i < 200; i++) { const lip = W.map(w => w.lip.get(k)).find(Boolean), v = speedAt(G, m, b, k, ft), to = lip ? lip.to : f.next.get(k); if (!v) break; if (!to) return {k, ft: went, out: !f.mouth && f.to.includes(k)}; const need = ft / v; if (need > t + 1e-6) break; if (blocked(to)) return {k, ft: went, stop: true}; t -= need; went += ft; k = to; if (lip) return {k, ft: went, fall: Math.round(lip.drop), top: true}; }
    return {k, ft: went};
  }

  // Tides. High and low come twice a day. The preset goes by the length of the days: the sun and moon pull hardest near the equinox, when day and night are even
  const TIDE = {reg: {hi: 3, lo: 3, ht: 6, lt: 12}, long: {hi: 2, lo: 2, ht: 6, lt: 12}, short: {hi: 2, lo: 2, ht: 6, lt: 12}}, RUN = 10;
  const tideSet = (s, len = 'reg') => { const p = TIDE[len] || TIDE.reg; return {on: s.tide == null ? s.k === 'ocean' : !!s.tide, hi: num(s.hi, 0, 60, p.hi), lo: num(s.lo, 0, 60, p.lo), ht: num(s.ht, 0, 23.99, p.ht), lt: num(s.lt, 0, 23.99, p.lt), run: num(s.run, 1, 100, RUN)}; };
  function tideAt(s, hr, len) { const T = tideSet(s, len); if (!T.on || hr == null) return 0; const mod = v => ((v % 12) + 12) % 12, p = mod(hr - T.ht), d = mod(T.lt - T.ht) || 6, mix = p < d ? p / d : 1 - (p - d) / (12 - d); /* 0 at high, 1 at low */ const c = (1 + Math.cos(Math.PI * mix)) / 2; return Math.round((c * (T.hi + T.lo) - T.lo) * 2) / 2; }
  // The map with the sea so many feet over (or under) its middle. Ground that rises holds it back; where the shore is level, the beach is taken to rise 1 foot for every `run` feet
  function withTide(G, m, ref, t, ft = 5, len = 'reg') {
    const s = (m.waters || {})[ref]; if (!s || (+s.at || 0) === t) return m; const wet = {...(m.wet || {})}, env = m.env || {}, T = tideSet(s, len), was = +s.at || 0, over = s.wet || {}, bare = s.dry || {}, home = bodyAt(G, m, ref), not = s.at ? s.not || {} : Object.fromEntries(home ? bodies(G, m).filter(b => b !== home).flatMap(b => b.cells.map(k => [k, 1])) : []); // not: water beside it that is a body of its own
    const sea0 = spread(G, [ref], k => !not[k] && (+wet[k] > 0 || bare[k] != null) && G.inside(...un(k)));  // the sea, with what the tide laid bare, at the middle again
    const sea = []; sea0.forEach(k => { if (over[k]) { delete wet[k]; return; } wet[k] = bare[k] != null ? bare[k] : wet[k] - was; sea.push(k); }); Object.keys(over).forEach(k => { delete wet[k]; });
    // it is remembered by its deepest square, which the tide leaves last
    let own = ref; const best = sea.reduce((a, k) => wet[k] > wet[a] ? k : a, sea.includes(ref) ? ref : sea[0]); if (best && wet[best] > (wet[ref] || 0)) own = best;
    const set = new Set(sea), next = {...s, at: t}; delete next.dry; delete next.wet; delete next.not; if (!t) delete next.at; else if (Object.keys(not).length) next.not = not;
    if (t) { const hill = k => +((m.gh || {})[k]) || 0, edge = sea.filter(k => G.neighbors(...un(k)).some(([x, y]) => G.inside(x, y) && !set.has(key(x, y)))), shoreGh = edge.flatMap(k => G.neighbors(...un(k)).map(([x, y]) => key(x, y)).filter(q => G.inside(...un(q)) && !set.has(q)).map(hill)), level = shoreGh.length ? Math.min(...shoreGh) : 0;
      if (t > 0) { sea.forEach(k => { wet[k] = Math.min(200, wet[k] + t); }); const d = new Map(edge.map(k => [k, 0])), q = [...edge], more = {}; for (let i = 0; i < q.length; i++) G.neighbors(...un(q[i])).forEach(([x, y]) => { const k = key(x, y); if (!G.inside(x, y) || set.has(k) || d.has(k) || +wet[k] > 0) return; const away = d.get(q[i]) + 1, deep = Math.round((level + t - hill(k) - away * ft / T.run) * 2) / 2; if (deep < .5) return; d.set(k, away); q.push(k); more[k] = 1; wet[k] = Math.min(200, deep); }); if (Object.keys(more).length) next.wet = more; }
      else { const d = steps(G, set, edge), dry = {}; sea.forEach(k => { const away = d.has(k) ? d.get(k) + 1 : Infinity; if (k !== own && (wet[k] + t < .5 || away * ft / T.run + t < .5)) { dry[k] = wet[k]; delete wet[k]; } else if (wet[k] + t < .5) { dry[k] = wet[k]; wet[k] = .5; } else wet[k] += t; }); if (Object.keys(dry).length) next.dry = dry; } }
    return {...m, wet, waters: Object.fromEntries(Object.entries(m.waters).map(([k, v]) => k === ref ? [own, next] : [k, v]))};
  }

  // ---- What is in the water, and what carries it (Lincoln, Jan 1 2027) ----
  // Each way water goes bad: what it is called, whether anyone can tell, what drinking it does, the one way to clean it by hand, and the DC to notice it
  const FOUL = {mud: {n: 'muddy', see: 1, dc: 10, left: 3600, clean: 'filter'}, foul: {n: 'foul', see: 1, dc: 12, left: 86400, clean: 'boil', spell: 1}, poison: {n: 'poisoned', dc: 15, left: 3600, dmg: '3d6', spell: 1, find: 15}, curse: {n: 'cursed', dc: 15, abil: 'Wisdom', find: 18}, salt: {n: 'salt', see: 1, no: 1, clean: 'steam'}};
  // What gear holds, in pints: what its own text says it holds (Waterskin 4, Flask 1, Vial 4 ounces, Jug 1 gallon), and a Bucket's half cubic foot
  // One kind of bad water with the DM's own numbers for it: {see: anyone can tell, find: the DC to notice, dc: the DC to resist, hrs: how long Poisoned, dmg}
  const bad = (q, o) => { const k = FOUL[q]; if (!k) return null; const v = o || {}; return {...k, see: v.see != null ? v.see : k.see || 0, find: v.find || k.find || 12, dc: v.dc || k.dc, left: v.hrs ? Math.round(v.hrs * 3600) : k.left, dmg: v.dmg != null ? v.dmg : k.dmg || ''}; };
  const cleanBad = o => { if (!o || typeof o !== 'object') return null; const r = {}; if (o.see != null) r.see = o.see ? 1 : 0; ['find', 'dc'].forEach(f => { const n = num(o[f], 1, 40, null); if (n != null) r[f] = Math.round(n); }); const h = num(o.hrs, .1, 720, null); if (h != null) r.hrs = h; if (o.dmg != null && (o.dmg === '' || /^\d{1,2}d(4|6|8|10|12)$/.test(o.dmg))) r.dmg = o.dmg; return Object.keys(r).length ? r : null; };
  const baseOf = n => String(n || '').replace(/ \((?:[^()]*\bof (?:\w+ )?water|empty)\)$/, ''), pintMemo = new Map();
  const pintsIn = n => { const b = baseOf(n); if (pintMemo.has(b)) return pintMemo.get(b); const E = ((root.HBA_EQUIPMENT || {}).items) || [], old = {'Flask or Tankard': 1, 'Jug or Pitcher': 8, Bucket: 30}; if (!E.length && !old[b]) return 0; const e = E.find(q => q.n === b), m = e && !/\bcomes in\b/.test(e.d || '') && /holds up to ([\d/.]+) (pint|gallon|ounce)/i.exec(e.d || ''), num = t => t === '11/2' ? 1.5 : /\//.test(t) ? +t.split('/')[0] / +t.split('/')[1] : +t, v = old[b] || (m ? num(m[1]) * {pint: 1, gallon: 8, ounce: 1 / 16}[m[2].toLowerCase()] : 0); pintMemo.set(b, v); return v; };
  const sayPints = v => v < 1 ? Math.round(v * 16) + ' ounces' : `${Math.round(v * 100) / 100} pint${v === 1 ? '' : 's'}`;
  // A filled container is an item like any other, so it can be handed over, stored and saved: its name says what is in it, and f.water holds {pt, q: what is wrong with it, kn: 1 when they know}
  const filled = (n, f, pt, q, kn, qs) => { const b = baseOf(n), E = ((root.HBA_EQUIPMENT || {}).items) || [], e = E.find(x => x.n === b), lb = e ? parseFloat(e.w) || 0 : 0, k = bad(q, qs), base = {...(f || {}), name: b, type: (f && f.type) || (e && e.c) || 'Adventuring Gear'}; delete base.water; delete base.weight; if (!(pt > 0.01)) return {n: b, f: {...base, weight: (b === 'Waterskin' ? 1 : lb) + ' lb.'}}; const name = `${b} (${sayPints(pt)} of ${k && (k.see || kn) ? k.n + ' ' : ''}water)`; return {n: name, f: {...base, name, weight: Math.round(((b === 'Waterskin' ? 1 : lb) + pt) * 10) / 10 + ' lb.', water: {pt, ...(k ? {q} : {}), ...(k && cleanBad(qs) ? {qs: cleanBad(qs)} : {}), ...(k && kn ? {kn: 1} : {})}}}; };
  // Everything a creature carries that holds liquid: [{n, f, base, max, pt, q, kn}]
  const carried = c => { const sh = (c && c.sheet) || {}, pool = [...(sh.itemsFull || [])]; return (sh.items || []).map(n => { const j = pool.findIndex(f => f && f.name === n), f = j >= 0 ? pool.splice(j, 1)[0] : null, max = pintsIn(n), w = (f && f.water) || {}; return max ? {n, f, base: baseOf(n), max, pt: +w.pt || 0, q: FOUL[w.q] ? w.q : '', qs: w.qs || null, kn: !!w.kn} : null; }).filter(Boolean); };
  const NEED = {Tiny: 2, Small: 8, Medium: 8, Large: 32, Huge: 128, Gargantuan: 512}; // a day's water in pints (Dehydration, 2024 Rules Glossary)
  // The water it would drink from its own containers: the clean first, then what it doesn't know is bad. Never salt or what it can tell is bad
  const fit = w => w.pt > 0 && !(w.q && (bad(w.q, w.qs).see || w.kn)), stock = c => carried(c).filter(fit).sort((a, b) => (a.q ? 1 : 0) - (b.q ? 1 : 0) || a.pt - b.pt);

  // What a saved map may hold
  function clean(w) { const out = {}, sq = /^\d{1,3},\d{1,3}$/; Object.entries(w && typeof w === 'object' ? w : {}).slice(0, 60).forEach(([k, v]) => { if (!sq.test(k) || !v || typeof v !== 'object') return; const o = {}; if (['river', 'lake', 'ocean'].includes(v.k)) o.k = v.k; if (FOUL[v.q] && v.q !== 'salt') { o.q = v.q; const qs = cleanBad(v.qs); if (qs) o.qs = qs; } ['no', 'turn'].forEach(f => { if (v[f]) o[f] = 1; }); ['salt', 'tide'].forEach(f => { if (v[f] != null) o[f] = v[f] ? 1 : 0; });
      [['spd', 0, 500], ['hi', 0, 60], ['lo', 0, 60], ['ht', 0, 23.99], ['lt', 0, 23.99], ['run', 1, 100], ['at', -60, 60]].forEach(([f, a, b]) => { const n = num(v[f], a, b, null); if (n != null) o[f] = Math.round(n * 100) / 100; });
      const cells = (h, f) => { const c = {}; Object.entries(h && typeof h === 'object' ? h : {}).slice(0, 20000).forEach(([q, x]) => { const y = f(x); if (sq.test(q) && y != null) c[q] = y; }); return Object.keys(c).length ? c : null; }, dry = cells(v.dry, x => num(x, .5, 200, null)), wet = cells(v.wet, x => x ? 1 : null), not = cells(v.not, x => x ? 1 : null), fs = cells(v.falls, x => { if (!x || typeof x !== 'object') return null; const a = num(x.spd, 0, 500, null), b = num(x.from, 0, 1000, null); return a == null && b == null ? null : {...(a != null ? {spd: a} : {}), ...(b != null ? {from: b} : {})}; });
      if (dry) o.dry = dry; if (wet) o.wet = wet; if (not) o.not = not; if (fs) o.falls = fs; if (Object.keys(o).length) out[k] = o; }); return Object.keys(out).length ? out : null; }

  root.HBA_WATER = {bodies, bodyAt, nameOf, asks, isSalt, runs, flow, speedOf, speedAt, falls, drift, tideSet, tideAt, withTide, depthAt, clean, SPEED, FALL, FOUL, bad, cleanBad, pintsIn, baseOf, sayPints, filled, carried, stock, NEED, whatIn: b => isSalt(b) ? 'salt' : b.s.q || '', whatSet: b => isSalt(b) ? null : b.s.qs || null};
})(typeof window !== 'undefined' ? window : globalThis);
