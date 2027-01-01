// Copyright (c) 2025-2026 The Homebrew Academy. All rights reserved. See COPYRIGHT.md. SRD 5.2.1 content is CC BY 4.0.
// Bags on a sheet: what each one holds, and what happens when it is too full, torn, or put inside another (HOW-IT-WORKS.md, section 6).
// What is in a bag travels with it: the bag's own record has inv: [{n: name, f: its details}], so handing the bag over hands over everything in it.
// How much a bag holds is read from its own text, the way the 2024 books write it ("holds up to 30 pounds within 1 cubic foot"), so a homebrew bag works the
// same. A Content Pack can also say it outright: holds: {lb, cu, far: 1, weighs, act, parts: [{lb, cu}], only: [[words, how many]]}.
(function (root) {
  'use strict';
  const num = t => t == null ? 0 : parseFloat(String(t).replace(/,/g, '')) || 0, lbOf = w => num(String(w || '').replace(/[^\d.,]/g, '')), base = n => String(n || '').replace(/ \(.*$/, '').trim();
  const WORDS = {'one-fifth of a': .2, 'half a': .5, 'a': 1, 'one': 1}, CU = /(\d+(?:\.\d+)?|one-fifth of a|half a|\ba|one) cubic f(?:oo|ee)t/i;
  const SELF = {'Handy Haversack': {parts: [{lb: 500, cu: 64}, {lb: 200, cu: 25}, {lb: 200, cu: 25}], far: 1, weighs: 5, act: 'either', long: 4}, 'Portable Hole': {cu: 282, far: 1, weighs: 0, act: 'magic', long: 10}, 'Bag of Devouring': {cu: 1, far: 1, eats: 1, long: 4, lie: 1},
    'Efficient Quiver': {far: 1, weighs: 2, long: 6, only: [['arrow|bolt', 60], ['javelin', 18], ['bow|pole|spear|staff|quarterstaff', 6]]}, Quiver: {only: [['arrow', 20]], long: 3}, 'Case, Crossbow Bolt': {only: [['bolt', 20]], long: 2}, 'Case, Map or Scroll': {only: [['paper|map|scroll', 10], ['parchment', 5]], long: 2}};
  const memo = new Map();
  function bookText(n) { const e = ((root.HBA_EQUIPMENT || {}).items || []).find(q => q.n === n), m = e ? null : (Array.isArray(root.HBA_ITEMS) ? root.HBA_ITEMS : []).find(q => q.name === n); return e ? {d: e.d || '', w: e.w} : m ? {d: m.description || '', w: ''} : null; }
  // What this thing holds, or null when it isn't a bag: {lb, cu, parts, far: an extradimensional space, weighs: always this much, act: what taking something out costs, only, long: the longest thing that fits}
  function of(f) {
    const n = base(f && f.name); if (!n) return null; if (f.holds && typeof f.holds === 'object') return tidy(f.holds); if (SELF[n]) return tidy(SELF[n]);
    const own = String((f && f.d) || ''), key = n + '|' + own.length; if (memo.has(key)) return memo.get(key);
    const b = bookText(n), d = own || (b && b.d) || ''; let out = null; const m = /(?:holds?|hold) up to ([\d,]+) (?:pounds|lb)/i.exec(d), c = CU.exec(d), pack = /contains the following items/i.test(d);
    if (!pack && /\bholds?\b/i.test(d) && (m || c) && (c || /\b(bag|sack|pouch|pack|satchel|purse|case|chest|box)\b/i.test(n))) { const far = /extradimensional|considerably larger than its outside/i.test(d), w = /weighs (\d+) pounds?, regardless|always weighs (\d+) pounds?|never weighing more than (\d+) pounds?/i.exec(d);
      const magicAct = /retrieving an item[^.]*requires a Utilize action or a Bonus Action/i.test(d) ? 'either' : /retrieving an item[^.]*requires a Utilize action/i.test(d) ? 'utilize' : ''; out = tidy({...(m ? {lb: num(m[1])} : {}), ...(c ? {cu: WORDS[c[1].toLowerCase()] || num(c[1])} : {}), ...(far ? {far: 1, long: 4} : {}), ...(w ? {weighs: num(w[1] || w[2] || w[3])} : {}), ...(magicAct ? {act: magicAct} : {})}); }
    memo.set(key, out); return out; }
  function tidy(h) { const o = {}, n = (v, hi) => { const x = num(v); return x > 0 ? Math.min(hi, x) : 0; }; if (n(h.lb, 1e6)) o.lb = n(h.lb, 1e6); if (n(h.cu, 1e5)) o.cu = n(h.cu, 1e5); if (Array.isArray(h.parts)) { o.parts = h.parts.slice(0, 8).map(p => ({lb: n(p.lb, 1e6) || Infinity, cu: n(p.cu, 1e5) || Infinity})); o.lb = o.parts.reduce((t, p) => t + p.lb, 0); o.cu = o.parts.reduce((t, p) => t + p.cu, 0); }
    if (h.far) o.far = 1; if (h.weighs != null) o.weighs = num(h.weighs); if (['utilize', 'either', 'magic'].includes(h.act)) o.act = h.act; if (h.eats) o.eats = 1; if (h.lie) o.lie = 1; if (Array.isArray(h.only)) o.only = h.only.slice(0, 8).map(q => [String(q[0]).slice(0, 80), Math.max(1, num(q[1]))]); o.long = num(h.long) || (o.cu >= 4 ? 4 : 3); return o.lb || o.cu || o.only ? o : null; }
  // What a thing weighs and how much room it takes: a bag weighs what is in it too, unless it always weighs the same. Gear takes 1 cubic foot for every 30 pounds, as a Backpack, a Sack and a Pouch all do
  const own = x => { const f = (x && x.f) || {}; if (f.weight) return lbOf(f.weight); const b = bookText(base((x && x.n) || f.name)); return b ? lbOf(b.w) : 0; };
  const inside = f => { const h = of(f); return !f || !Array.isArray(f.inv) || (h && h.weighs != null) ? 0 : f.inv.reduce((t, x) => t + weigh(x), 0); };
  const weigh = x => own(x) + inside((x && x.f) || null);
  const count = n => { const m = /\((\d+)\)/.exec(n); return m ? +m[1] : 1; }, lengthOf = n => { const m = /(\d+)[- ]?(?:foot|feet|ft)/i.exec(n); return /^(ladder|pole)\b/i.test(n) ? (m ? +m[1] : 10) : 0; };
  const room = x => { const f = (x && x.f) || {}, h = of({name: x.n, ...f}); return Math.max(.01, weigh(x) / 30, h && !h.far && (f.inv || []).length && h.cu ? h.cu : 0); };
  // Why it doesn't go in, or '': {why, tear: 1 when it would tear an extradimensional space, gate: 1 when it is another one}
  function wontFit(f, x) { const h = of(f); if (!h) return {why: 'It holds nothing'}; const inv = f.inv || [], X = of({name: x.n, ...(x.f || {})}); if (X && X.far && h.far) return {why: 'Both would be destroyed', gate: 1};
    if (x.f && Array.isArray(x.f.inv) && x.f.inv.some(y => { const q = of({name: y.n, ...(y.f || {})}); return q && q.far; }) && h.far) return {why: 'There is another such space inside it: both would be destroyed', gate: 1};
    if (lengthOf(x.n) > h.long) return {why: 'It is too long'};
    if (h.only) { const k = h.only.find(q => new RegExp(q[0], 'i').test(x.n)); if (!k) return {why: 'It only holds ' + h.only.map(q => q[0].split('|')[0] + 's').join(', ')}; const had = inv.filter(y => new RegExp(k[0], 'i').test(y.n)).reduce((t, y) => t + count(y.n), 0); return had + count(x.n) > k[1] ? {why: `It holds up to ${k[1]} of those`} : null; }
    const all = [...inv, x], P = h.parts ? h.parts.map(p => ({...p})) : [{lb: h.lb || Infinity, cu: h.cu || Infinity}]; const ok = all.map(y => [weigh(y), room(y)]).sort((a, b) => b[0] - a[0]).every(([l, c]) => { const p = P.find(q => q.lb >= l - 1e-6 && q.cu >= c - 1e-6); if (!p) return false; p.lb -= l; p.cu -= c; return true; });
    return ok ? null : {why: h.far ? 'Too much: it would tear' : 'There is no room', ...(h.far ? {tear: 1} : {})}; }
  const used = f => { const inv = (f && f.inv) || []; return {lb: Math.round(inv.reduce((t, x) => t + weigh(x), 0) * 10) / 10, cu: Math.round(inv.reduce((t, x) => t + room(x), 0) * 10) / 10, n: inv.length}; };
  const say = f => { const h = of(f), u = used(f); if (!h) return ''; if (h.only) return h.only.map(q => { const k = ((f && f.inv) || []).filter(y => new RegExp(q[0], 'i').test(y.n)).reduce((t, y) => t + count(y.n), 0); return `${k} of ${q[1]} ${q[0].split('|')[0]}s`; }).join(', '); return [h.lb && `${u.lb} of ${h.lb} lb.`, h.cu && `${u.cu} of ${h.cu} cubic f${h.cu === 1 ? 'oo' : 'ee'}t`].filter(Boolean).join(', '); };
  root.HBA_BAGS = {of, weigh, inside, room, used, wontFit, say};
})(typeof window !== 'undefined' ? window : globalThis);
