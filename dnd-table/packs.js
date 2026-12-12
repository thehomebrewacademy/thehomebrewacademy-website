// Copyright (c) 2025-2026 The Homebrew Academy. All rights reserved. See COPYRIGHT.md. SRD 5.2.1 content is CC BY 4.0.
// Content Packs shared by the Character Builder and the Combat Resolver: which packs are switched on, and patches.
// A pack is kept on this computer exactly as it was uploaded. Its patches are kept with it and applied every time
// the page loads, so a patch can be switched off or removed and the pack goes back to how it was.
(function () {
  var PACKS_KEY = 'hba-content-packs', BATCHES_KEY = 'hba-content-batches', ITEMS_KEY = 'hba-content-items-off';
  var OBJ_KEYS = ['classes', 'subclasses', 'species', 'backgrounds', 'feats']; // sections keyed by name
  var ARR_KEYS = ['spells', 'items', 'abilities', 'monsters', 'rules', 'slotTypes']; // sections that are lists of entries with a name
  var SECTIONS = OBJ_KEYS.concat(ARR_KEYS);
  function ls(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  function clone(v) { return JSON.parse(JSON.stringify(v)); }
  function low(s) { return String(s == null ? '' : s).trim().toLowerCase(); }
  function entryName(x) { return String((x && (x.name != null ? x.name : x.n)) || '').trim(); }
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
    var src = (list || stored().concat(builtin())).map(clone), groups = {}, order = [];
    src.forEach(function (p) { var g = low(groupOf(p)); if (!groups[g]) { groups[g] = []; order.push(g); } groups[g].push(p); });
    var out = [];
    order.forEach(function (g) {
      var parts = groups[g], pats = patchesOf(parts[0]);
      pats.forEach(function (pt) { if (!pt.off) applyPatch(parts, pt.data || {}); });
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
  function stripLocal(p) { var o = clone(p); delete o.off; delete o.batch; delete o.patches; delete o.tableVersion; delete o.obsolete; return o; }
  window.HBA_PACKS = { PACKS_KEY: PACKS_KEY, BATCHES_KEY: BATCHES_KEY, SECTIONS: SECTIONS, OBJ_KEYS: OBJ_KEYS, ARR_KEYS: ARR_KEYS,
    stored: stored, builtin: builtin, setBuiltinOff: setBuiltinOff, switches: switches, batchOf: batchOf, groupOf: groupOf, isOn: isOn, patchesOf: patchesOf, patchFits: patchFits,
    applyPatch: applyPatch, effective: effective, active: active, entryName: entryName, stripLocal: stripLocal,
    ITEMS_KEY: ITEMS_KEY, itemsOff: itemsOff, setItemOff: setItemOff, entries: entries, trimmed: trimmed };
})();
