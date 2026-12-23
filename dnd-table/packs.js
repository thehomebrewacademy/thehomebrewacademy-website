// Copyright (c) 2025-2026 The Homebrew Academy. All rights reserved. See COPYRIGHT.md. SRD 5.2.1 content is CC BY 4.0.
// Content Packs shared by the Character Builder and the Combat Resolver: which packs are switched on, and patches.
// A pack is kept on this computer exactly as it was uploaded. Its patches are kept with it and applied every time
// the page loads, so a patch can be switched off or removed and the pack goes back to how it was.
// How tall creatures stand, in feet: shared by both pages, because height decides what a creature sees over and how much of it cover hides.
// species: the size each species can be and how tall it is at that size [shortest, tallest] (SRD 5.2.1). A Content Pack species brings its own ("size", "height").
window.HBA_TALL = (function () {
  var species = {Dragonborn: {Medium: [5, 7]}, Dwarf: {Medium: [4, 5]}, Elf: {Medium: [5, 6]}, Gnome: {Small: [3, 4]}, Goliath: {Medium: [7, 8]}, Halfling: {Small: [2, 3]}, Human: {Medium: [4, 7], Small: [2, 4]}, Orc: {Medium: [6, 7]}, Tiefling: {Medium: [4, 7], Small: [3, 4]}};
  // What a player typed as a height, in feet (0: it says none): 5'10", 5 ft 10 in, 5.5, 70 in, 178 cm, 1.78 m. A bare number is feet up to 20, then inches, then centimeters from 100
  function read(t) { var x = String(t == null ? '' : t).toLowerCase().replace(/[\u2018\u2019\u2032`]/g, "'").replace(/[\u201c\u201d\u2033]|''/g, '"').replace(/(\d),(\d)/g, '$1.$2').trim(), m;
    if ((m = /(\d+(?:\.\d+)?)\s*(?:'|ft\b\.?|feet\b|foot\b)\s*(?:(?:and\s*)?(\d+(?:\.\d+)?)(?:\s*("|in\b|inch|$|[^\d\s]))?)?/.exec(x))) return +m[1] + (m[2] ? +m[2] / 12 : 0);
    if ((m = /(\d+(?:\.\d+)?)\s*(?:cm\b|centimet)/.exec(x))) return +m[1] / 30.48;
    if ((m = /(\d+(?:\.\d+)?)\s*(?:m\b|met(?:er|re))/.exec(x))) return +m[1] / 0.3048;
    if ((m = /(\d+(?:\.\d+)?)\s*(?:"|in\b|inch)/.exec(x))) return +m[1] / 12;
    if ((m = /^(\d+(?:\.\d+)?)$/.exec(x))) return +m[1] <= 20 ? +m[1] : +m[1] < 100 ? +m[1] / 12 : +m[1] / 30.48;
    return 0; }
  function range(name, size) { var sp = species[name]; return (sp && sp[size]) || null; }
  var bySize = {Tiny: 1.5, Small: 3, Medium: 6, Large: 10, Huge: 15, Gargantuan: 20}, SPARE = 1; // SPARE: a character can be this many feet shorter or taller than its species' range (a 5'9" dwarf)
  // The height the game uses. Typed: that height, up to 1 foot outside the species' range. Nothing readable typed: the usual height for its size, kept inside the range itself. 0 with no range
  function of(rng, typed, size) { if (!rng) return 0; var h = read(typed), x = h ? SPARE : 0; if (!h) h = bySize[size] || 6; return Math.round(Math.max(rng[0] - x, 0.5, Math.min(rng[1] + x, h)) * 100) / 100; }
  function clean(r) { if (!Array.isArray(r) || r.length !== 2) return null; var a = +r[0], b = +r[1]; return a > 0 && b >= a && b <= 60 ? [a, b] : null; }
  return {bySize: bySize, species: species, read: read, range: range, of: of, clean: clean};
})();
(function () {
  var PACKS_KEY = 'hba-content-packs', BATCHES_KEY = 'hba-content-batches', ITEMS_KEY = 'hba-content-items-off';
  var OBJ_KEYS = ['classes', 'subclasses', 'species', 'backgrounds', 'feats']; // sections keyed by name
  var ARR_KEYS = ['spells', 'items', 'abilities', 'monsters', 'rules', 'slotTypes', 'downtime']; // sections that are lists of entries with a name
  var SECTIONS = OBJ_KEYS.concat(ARR_KEYS);
  function ls(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  function clone(v) { return JSON.parse(JSON.stringify(v)); }
  function low(s) { return String(s == null ? '' : s).trim().toLowerCase(); }
  function entryName(x) { return String((x && (x.name != null ? x.name : x.n)) || '').trim(); }
  var USING_KEY = 'hba-pack-using', TABLE_KEY = 'hba-table-packs';
  // A short fingerprint of an entry's content, so a patch can tell whether what it changes is still what it was made for
  function hash(v) { var t = v === undefined ? '' : JSON.stringify(v), h = 5381; for (var i = 0; i < t.length; i++) h = ((h * 33) ^ t.charCodeAt(i)) >>> 0; return t ? h.toString(36) : '0'; }
  // Versions of one source: "my copy" (no variant) and copies taken from a table ("variant": "Dave's table"). One is used at a time.
  function usingMap() { try { var o = JSON.parse(ls(USING_KEY) || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } }
  function using(group) { return String(usingMap()[low(group)] || ''); }
  function setUsing(group, variant) { var o = usingMap(); if (variant) o[low(group)] = variant; else delete o[low(group)]; try { window.localStorage.setItem(USING_KEY, JSON.stringify(o)); } catch (e) {} }
  function variantsOf(group, list) { var seen = {}, out = []; (list || stored()).forEach(function (p) { if (low(groupOf(p)) !== low(group)) return; var v = String(p.variant || ''); if (!seen[v]) { seen[v] = 1; out.push(v); } }); return out; }
  // The versions of other sources a DM's table uses, as the Combat Resolver last saw them: { table, packs: [...] }
  function tablePacks() { try { var o = JSON.parse(ls(TABLE_KEY) || 'null'); return o && Array.isArray(o.packs) ? o : null; } catch (e) { return null; } }
  // Read one entry's value from the parts of a pack, by key ("spells:Fireball", "subclasses:Ranger/Hunter")
  function valueOf(parts, key) { var i = key.indexOf(':'), sec = key.slice(0, i), nm = key.slice(i + 1);
    for (var j = 0; j < parts.length; j++) { var v = parts[j][sec]; if (!v) continue;
      if (sec === 'subclasses' && !Array.isArray(v)) { var cs = nm.split('/'); if (v[cs[0]] && v[cs[0]][cs[1]] !== undefined) return v[cs[0]][cs[1]]; continue; }
      if (Array.isArray(v)) { for (var a = 0; a < v.length; a++) if (low(entryName(v[a])) === low(nm)) return v[a]; }
      else if (typeof v === 'object') { var ks = Object.keys(v); for (var b = 0; b < ks.length; b++) if (low(ks[b]) === low(nm)) return v[ks[b]]; } }
    return undefined; }
  // The entries one patch touches, as keys
  function patchKeys(patch) { var out = [], rep = (patch && patch.replace) || {}, rem = (patch && patch.remove) || {};
    SECTIONS.forEach(function (k) { var a = rep[k]; if (a) { if (OBJ_KEYS.indexOf(k) >= 0 && !Array.isArray(a)) Object.keys(a).forEach(function (n) { out.push(k + ':' + n); }); else if (Array.isArray(a)) a.forEach(function (x) { var n = entryName(x); if (n) out.push(k + ':' + n); }); }
      (Array.isArray(rem[k]) ? rem[k] : []).forEach(function (n) { if (n) out.push(k + ':' + String(n).trim()); }); });
    return out; }
  // What each entry a patch touches looked like when the patch was added (so a later change underneath is noticed)
  function baseFor(parts, patch) { var o = {}; patchKeys(patch).forEach(function (key) { o[key] = hash(valueOf(parts, key)); }); return o; }
  // The patch without some entries (dormant or in conflict)
  function withoutKeys(patch, keys) { if (!keys.length) return patch; var p = clone(patch), set = {}; keys.forEach(function (k) { set[low(k)] = 1; });
    SECTIONS.forEach(function (k) { var a = p.replace && p.replace[k]; if (a) { if (OBJ_KEYS.indexOf(k) >= 0 && !Array.isArray(a)) Object.keys(a).forEach(function (n) { if (set[low(k + ':' + n)]) delete a[n]; }); else if (Array.isArray(a)) p.replace[k] = a.filter(function (x) { return !set[low(k + ':' + entryName(x))]; }); }
      if (p.remove && Array.isArray(p.remove[k])) p.remove[k] = p.remove[k].filter(function (n) { return !set[low(k + ':' + String(n).trim())]; }); });
    return p; }
  var FLAGS = []; // entries left out because what they change is no longer what they were made for: [{ group, patchId, patch, key, variant }]
  function flags(group) { return FLAGS.filter(function (f) { return !group || low(f.group) === low(group); }); }
  var BUILTIN_OFF_KEY = 'hba-builtin-packs-off';
  function builtinOff() { try { var a = JSON.parse(ls(BUILTIN_OFF_KEY) || '[]'); return Array.isArray(a) ? a.map(low) : []; } catch (e) { return []; } }
  function setBuiltinOff(group, off) { var a = builtinOff().filter(function (x) { return x !== low(group); }); if (off) a.push(low(group)); try { window.localStorage.setItem(BUILTIN_OFF_KEY, JSON.stringify(a)); } catch (e) {} }
  function builtin() { var off = builtinOff(); return (window.HBA_ACADEMY_PACKS || []).map(function (p) { var c = clone(p); if (off.indexOf(low(groupOf(c))) >= 0) c.off = true; return c; }); } // The Homebrew Academy's own content, built in (each can be switched off on this computer)
  function stored() { try { var a = JSON.parse(ls(PACKS_KEY) || '[]'); return Array.isArray(a) ? a.filter(function (p) { return p && typeof p === 'object'; }) : []; } catch (e) { return []; } }
  function switches() { try { var o = JSON.parse(ls(BATCHES_KEY) || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } }
  function batchOf(p) { return String((p && p.batch) || '').trim().slice(0, 40) || 'Homebrew'; }
  function groupOf(p) { return String((p && (p.group || p.name)) || '').trim(); }
  // A pack is used when its batch is on and the pack itself is not switched off
  function isOn(p, sw) { return !!p && !p.off && (sw || switches())[batchOf(p)] !== false; }
  // The patches that belong to a pack (kept on each part of a pack that was split into parts)
  function patchesOf(p) { return Array.isArray(p && p.patches) ? p.patches.filter(function (x) { return x && typeof x === 'object'; }) : []; }
  // Does a patch file name this pack? It names the pack, or the group a split pack belongs to
  function patchFits(patch, p) { var t = low(patch && patch.patches); return !!t && (t === low(p && p.name) || t === low(p && p.group)); }
  // Apply one patch to all the parts of one pack. Returns what changed, and what it could not find.
  function applyPatch(parts, patch) {
    var log = { replaced: [], added: [], removed: [], missing: [] };
    var rep = patch && typeof patch.replace === 'object' && patch.replace ? patch.replace : {};
    var rem = patch && typeof patch.remove === 'object' && patch.remove ? patch.remove : {};
    SECTIONS.forEach(function (k) {
      var isObj = OBJ_KEYS.indexOf(k) >= 0;
      // replace or add
      var add = rep[k];
      if (add) {
        var list = isObj ? Object.keys(add).map(function (n) { return [n, add[n]]; }) : (Array.isArray(add) ? add.map(function (x) { return [entryName(x), x]; }) : []);
        list.forEach(function (pair) {
          var n = pair[0], v = pair[1]; if (!n || v == null) return;
          var hit = false;
          parts.forEach(function (p) {
            if (isObj) { var o = p[k] && typeof p[k] === 'object' ? p[k] : null; if (!o) return; Object.keys(o).forEach(function (key) { if (low(key) === low(n)) { delete o[key]; o[n] = clone(v); hit = true; } }); }
            else if (Array.isArray(p[k])) p[k] = p[k].map(function (x) { if (low(entryName(x)) === low(n)) { hit = true; return clone(v); } return x; });
          });
          if (!hit) { var first = parts[0]; if (isObj) { first[k] = first[k] && typeof first[k] === 'object' ? first[k] : {}; first[k][n] = clone(v); } else { first[k] = Array.isArray(first[k]) ? first[k] : []; first[k].push(clone(v)); } }
          (hit ? log.replaced : log.added).push(k + ': ' + n);
        });
      }
      // remove
      (Array.isArray(rem[k]) ? rem[k] : []).forEach(function (n0) {
        var n = String(n0 || '').trim(); if (!n) return; var hit = false;
        parts.forEach(function (p) {
          if (isObj) { var o = p[k] && typeof p[k] === 'object' ? p[k] : null; if (!o) return; Object.keys(o).forEach(function (key) { if (low(key) === low(n)) { delete o[key]; hit = true; } }); }
          else if (Array.isArray(p[k])) { var before = p[k].length; p[k] = p[k].filter(function (x) { return low(entryName(x)) !== low(n); }); if (p[k].length !== before) hit = true; }
        });
        (hit ? log.removed : log.missing).push(k + ': ' + n);
      });
    });
    return log;
  }
  // Every stored pack with its switched-on patches applied, as the pages should use it. The patches and the
  // on/off switch are left off the result, so two tables with the same patched content compare equal.
  function effective(list) {
    var src = (list || stored().concat(builtin())).map(clone), groups = {}, order = [], use = usingMap();
    src.forEach(function (p) { var g = low(groupOf(p)); if (!groups[g]) { groups[g] = []; order.push(g); } groups[g].push(p); });
    var out = []; if (!list) FLAGS = FLAGS.filter(function () { return false; });
    order.forEach(function (g) {
      var all = groups[g], want = String(use[g] || ''), mine = all.filter(function (p) { return !p.variant; }), pick = all.filter(function (p) { return String(p.variant || '') === want; });
      var parts = pick.length ? pick : (mine.length ? mine : all), variant = pick.length ? want : '';
      // my own patches (kept on my copy) go on top of whichever version is used; a version's own patches first
      var pats = (variant ? patchesOf(parts[0]) : []).concat(patchesOf((mine[0] || parts[0]))), seenP = {}; pats = pats.filter(function (x) { var k = x.id || x.name; if (seenP[k]) return false; seenP[k] = 1; return true; });
      pats.forEach(function (pt) { if (pt.off) return; var data = pt.data || {}, skip = (Array.isArray(pt.dormant) ? pt.dormant : []).slice();
        if (pt.base && typeof pt.base === 'object') patchKeys(data).forEach(function (key) { if (skip.indexOf(key) >= 0) return; if (pt.base[key] !== undefined && pt.base[key] !== hash(valueOf(parts, key))) { skip.push(key); if (!list || list === 'flag') FLAGS.push({ group: groupOf(parts[0]), patchId: pt.id, patch: pt.name, key: key, variant: variant }); } });
        applyPatch(parts, withoutKeys(data, skip)); });
      parts.forEach(function (p) { delete p.patches; out.push(p); });
    });
    return out;
  }
  // Single entries switched off in the uploads review: { pack group (lower case): ['spells:Fireball', 'subclasses:Ranger/Horizon Walker', 'rules:Full Swap', ...] }
  function itemsOff() { try { var o = JSON.parse(ls(ITEMS_KEY) || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } }
  function setItemOff(group, key, off) { var o = itemsOff(), g = low(group), list = Array.isArray(o[g]) ? o[g].filter(function (k) { return k !== key; }) : []; if (off) list.push(key); if (list.length) o[g] = list; else delete o[g]; try { window.localStorage.setItem(ITEMS_KEY, JSON.stringify(o)); } catch (e) {} return o; }
  // Every entry in a pack, as [key, section, name]: a subclass is keyed by its class too
  function entries(p) { var out = []; SECTIONS.forEach(function (k) { var v = p && p[k]; if (!v) return;
      if (k === 'subclasses' && typeof v === 'object' && !Array.isArray(v)) { Object.keys(v).forEach(function (cl) { Object.keys(v[cl] || {}).forEach(function (sc) { out.push([k + ':' + cl + '/' + sc, k, sc + ' (' + cl + ')']); }); }); return; }
      if (OBJ_KEYS.indexOf(k) >= 0 && typeof v === 'object') { Object.keys(v).forEach(function (n) { out.push([k + ':' + n, k, n]); }); return; }
      if (Array.isArray(v)) v.forEach(function (x) { var n = entryName(x); if (n) out.push([k + ':' + n, k, n]); }); });
    return out; }
  // A pack without the entries switched off
  function trimmed(p, off) { var list = (off || itemsOff())[low(groupOf(p))]; if (!Array.isArray(list) || !list.length) return p; var o = clone(p), set = {}; list.forEach(function (k) { set[k] = 1; });
    SECTIONS.forEach(function (k) { var v = o[k]; if (!v) return;
      if (k === 'subclasses' && typeof v === 'object' && !Array.isArray(v)) { Object.keys(v).forEach(function (cl) { Object.keys(v[cl] || {}).forEach(function (sc) { if (set[k + ':' + cl + '/' + sc]) delete v[cl][sc]; }); }); return; }
      if (OBJ_KEYS.indexOf(k) >= 0 && typeof v === 'object') { Object.keys(v).forEach(function (n) { if (set[k + ':' + n]) delete v[n]; }); return; }
      if (Array.isArray(v)) o[k] = v.filter(function (x) { return !set[k + ':' + entryName(x)]; }); });
    return o; }
  // The packs to load: patched, only those switched on, and without the entries switched off
  function active() { var sw = switches(), off = itemsOff(); return effective().filter(function (p) { return isOn(p, sw); }).map(function (p) { return trimmed(p, off); }); }
  // Where this player's packs differ from the table's (the DM's versions): [{group, labels}] — the same test the Character Builder uses
  function tableDiffs() { var tp = tablePacks(); if (!tp) return []; var st = stored(), low = function (x) { return String(x || '').toLowerCase(); }, out = [], seen = {};
    tp.packs.forEach(function (tq) { var g = groupOf(tq); if (seen[low(g)]) return; seen[low(g)] = 1; var tparts = tp.packs.filter(function (x) { return low(groupOf(x)) === low(g); }), mine = st.filter(function (q) { return low(groupOf(q)) === low(g); }); if (!mine.length) return;
      var usedE = effective(mine.map(function (q) { var o = clone(q); o.patches = []; return o; })), strip = function (arr) { return JSON.stringify(arr.map(function (q) { var o = stripLocal(q); delete o.group; delete o.name; return o; })); };
      if (strip(usedE) === strip(tparts)) return; var mapOf = function (arr) { var m = {}; arr.forEach(function (q) { entries(q).forEach(function (e) { m[e[0]] = [e[2], JSON.stringify(valueOf([q], e[0]))]; }); }); return m; }, a = mapOf(usedE), b = mapOf(tparts);
      var labels = Object.keys(Object.assign({}, a, b)).filter(function (k) { return !a[k] || !b[k] || a[k][1] !== b[k][1]; }).map(function (k) { return (a[k] || b[k])[0] + (!a[k] ? " (only the DM's)" : !b[k] ? ' (only yours)' : ''); });
      out.push({group: g, labels: labels, table: tp.table}); });
    return out; }
  function stripLocal(p) { var o = clone(p); delete o.off; delete o.batch; delete o.patches; delete o.tableVersion; delete o.obsolete; delete o.variant; delete o.allowCopy; return o; }
  window.HBA_PACKS = { PACKS_KEY: PACKS_KEY, BATCHES_KEY: BATCHES_KEY, SECTIONS: SECTIONS, OBJ_KEYS: OBJ_KEYS, ARR_KEYS: ARR_KEYS,
    stored: stored, builtin: builtin, setBuiltinOff: setBuiltinOff, switches: switches, batchOf: batchOf, groupOf: groupOf, isOn: isOn, patchesOf: patchesOf, patchFits: patchFits,
    applyPatch: applyPatch, effective: effective, active: active, entryName: entryName, stripLocal: stripLocal,
    ITEMS_KEY: ITEMS_KEY, itemsOff: itemsOff, setItemOff: setItemOff, entries: entries, trimmed: trimmed,
    tableDiffs: tableDiffs, hash: hash, valueOf: valueOf, patchKeys: patchKeys, baseFor: baseFor, withoutKeys: withoutKeys, flags: flags, using: using, setUsing: setUsing, variantsOf: variantsOf, tablePacks: tablePacks, TABLE_KEY: TABLE_KEY, USING_KEY: USING_KEY };
})();
