// Run after every change to the rules, the data or a menu:  node src/check-rules.js   (from dnd-table)
// 1. Every rule has a route: a place in the program that plays it, or a code in the fix list.
// 2. Everything a text or a feature refers to is in the program.
// 3. Every choice the rules text gives is a choice in the program, not a note to the player.
// What a menu offers, and what it refuses, is checked in the running program (test_routes and test_forms).
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
globalThis.window = globalThis; globalThis.localStorage = {getItem: () => null, setItem() {}, removeItem() {}}; globalThis.document = globalThis.document || {addEventListener() {}};
const names = ['rules.js', 'mechanics.js', 'spells.js', 'items.js', 'equipment.js', 'monsters.js', 'monster-spells.js', 'core-rules.js', 'glossary.js'];
names.forEach(f => (0, eval)(read(f)));
const code = {resolver: read('src/resolver.html'), builder: read('src/builder.html'), mechanics: read('mechanics.js')}, doc = read('src/HOW-IT-WORKS.md'), R = require('./routes.js');
const bad = [], open = [], fail = t => bad.push(t);
const all = HBA_MECHANICS.concat(HBA_ITEM_ABILITIES), where = m => `${m.grantedBy.name || 'every character'}: ${m.name}`;

// 1. routes
const means = new Set(R.means.split(' ')), look = (id, e) => {
  if (!e) return fail(`No route written for the rule: ${id}`);
  if (e[0] === 'missing') { if (!new RegExp(`^\\| ${e[1]} \\|`, 'm').test(doc)) fail(`${id}: ${e[1]} is not in the fix list`); else open.push(`${id} (${e[1]})`); return; }
  if (!new RegExp(e[1]).test(code[e[2] || 'resolver'])) fail(`${id}: its place in the program is gone (${e[1]})`); };
HBA_CORE_RULES.forEach(r => means.has(r.id) || look(r.id, R.routes[r.id]));
Object.keys(R.routes).forEach(k => { if (!HBA_CORE_RULES.some(r => r.id === k)) fail(`A route for a rule that doesn't exist: ${k}`); });
Object.keys(R.more).forEach(k => look(k, R.more[k]));
(code.resolver.match(/ruleOn\('[a-z0-9-]+'/g) || []).forEach(x => { const id = x.slice(8, -1); if (!HBA_CORE_RULES.some(r => r.id === id) && !code.resolver.includes(`id: '${id}'`)) fail(`The program asks for a rule that doesn't exist: ${id}`); });

// 2. what things refer to
const spells = new Set(HBA_SPELLS.map(s => s.n)), items = new Set(HBA_ITEMS.map(i => i.name)), classes = new Set(Object.keys(HBA_RULES.classes)), species = new Set(Object.keys(HBA_RULES.species));
const conds = new Set(HBA_GLOSSARY.filter(g => /\[Condition\]/.test(g.n)).map(g => g.n.replace(/\s*\[.*/, ''))), pools = new Set(all.filter(m => m.resource).map(m => m.resource.name));
const walk = (o, m) => { if (!o || typeof o !== 'object') return;
  const sp = n => typeof n === 'string' && n !== '$S' && !spells.has(n) && fail(`${where(m)} uses a spell that isn't here: ${n}`);
  if (o.castSpell) sp(o.castSpell.spell); if (typeof o.spell === 'string') sp(o.spell); if (o.spells && !Array.isArray(o.spells) && typeof o.spells === 'object') Object.values(o.spells).flat().forEach(sp);
  if (typeof o.pool === 'string' && !pools.has(o.pool)) fail(`${where(m)} spends a pool nothing gives: ${o.pool}`);
  ['conditions', 'removes', 'conditionImmune', 'conditionAdvantage'].forEach(k => Array.isArray(o[k]) && o[k].forEach(c => { const n = typeof c === 'string' ? c : c && c.name; if (n && !conds.has(n)) fail(`${where(m)} names a condition that isn't here: ${n}`); }));
  Object.values(o).forEach(v => walk(v, m)); };
all.forEach(m => walk(m, m));
all.forEach(m => { const g = m.grantedBy; if (g.type === 'item' && !items.has(g.name) && !(window.HBA_EQUIP_FIND && window.HBA_EQUIP_FIND(g.name))) fail(`${where(m)}: no such item`); if (g.type === 'class' && !classes.has(g.name)) fail(`${where(m)}: no such class`); });
HBA_ITEMS.forEach(i => (i.attuneBy || []).forEach(a => { if (a !== 'Spellcaster' && !classes.has(a) && !species.has(a) && !items.has(a)) fail(`${i.name}: nobody is a ${a}`); }));
HBA_SPELLS.forEach(s => s.c.forEach(c => { if (!classes.has(c)) fail(`${s.n}: no such class ${c}`); }));

// 3. choices
const asks = /\b(of your choice|choose|your choice)\b/i, structural = /Subclass\||Ability Score Improvement|Epic Boon\||\|Spellcasting\||Pact Magic\||Fighting Style\|/;
const gives = m => /"(options|choices|spellPicks|skillPicks|expertise|proficiencies|weaponMasteries|grantsFeat|targets|targetLimit|spellbook|askDM|area|versions|extraSpellLists|nextSpellFree|statBlock|unarmedForce|sculptSpells|recoverSlots)"/.test(JSON.stringify(m)) || m.target === 'creature';
const known = R.choicesOpen || {};
Object.keys(HBA_RULES.text).forEach(k => { if (structural.test(k) || !asks.test(HBA_RULES.text[k])) return; const n = k.split('|')[2]; const got = all.filter(m => m.name === ((R.choicesIn || {})[n] || n) || m.name.startsWith(n + ':') || m.feature === n || n.startsWith(m.name));
  if (!got.some(gives)) known[n] ? open.push(`${n}: its choice (${known[n]})`) : fail(`The rules give a choice and the program doesn't: ${k}`); });
all.forEach(m => { if (/\b(note (it|them) in|write (it|them) (down|in))\b/i.test(JSON.stringify(m))) fail(`${where(m)} tells the player to write a choice down`); });

// the armor and weapon lists agree with each other
{ const E = (global.window || global).HBA_EQUIPMENT, n = x => x.toLowerCase().replace(/[^a-z]/g, '').replace('armor', ''); if (E) (HBA_RULES.armor || []).forEach(a => { const e = E.items.find(i => n(i.n) === n(a.name)); if (e && !e.c.startsWith(a.cat) && a.cat !== 'Shield') fail(`${a.name} is ${a.cat} in one list and ${e.c} in the other`); }); }
// 4. questions: every kind of question the program asks is one that shows on screen
{ const T = code.resolver, at = i => T.slice(i, T.indexOf('\n', i)), shown = ['const openPrompts = prompts.map', 'const flowPrompts = prompts.filter', 'const sidePrompts = prompts.filter', "const mine = prompts.filter(q => ['downtime'"].map(x => { const i = T.indexOf(x); if (i < 0) fail(`The list of questions on screen has moved: ${x}`); return x.startsWith('const openPrompts') ? T.slice(i, T.indexOf('}).filter(Boolean)', i)) : at(i); }).join(' ');
  new Set((T.match(/setPrompts\(prev => \[[^;]*?kind: '[a-z]+'/g) || []).map(x => x.match(/kind: '([a-z]+)'$/)[1])).forEach(k => { if (k !== 'save' && !shown.includes(`'${k}'`)) fail(`A question that never shows on screen: ${k}`); }); }

// 5. a part of the page never asks for its state after it has already returned: that blanks the whole screen
['resolver', 'builder'].forEach(f => { let name = '', out = 0; code[f].split('\n').forEach((l, i) => { const m = /^function ([A-Z]\w*)\(/.exec(l); if (m) { name = m[1]; out = 0; } else if (/^}/.test(l)) name = ''; if (!name) return; if (/^  if \(.*\) return\b/.test(l) || (/^  if \(.*\) return \($/.test(l))) out = out || i + 1; else if (out && /^  (const|let|var)?.*\buse(State|Ref|Effect|Memo|Callback|LayoutEffect)\(/.test(l)) fail(`${f}, line ${i + 1}: ${name} asks for its state after it may have returned at line ${out}`); }); });

// The shared boxes of ui.js: a page that gives something of its own the same name hides them (it happened Jan 1 2027, and no question came up on the map)
Object.keys(code).forEach(f => { const m = /window\.(confirm|prompt)\(/.exec(code[f]); if (m) fail(`${f}: it asks with the browser's own box (window.${m[1]}). Use askBox or typeBox`); });
Object.keys(code).forEach(f => { code[f].split('\n').forEach((l, i) => { const m = /(?:const|let|var|function|,)\s+(tellBox|askBox|typeBox)\s*(?:=|\()/.exec(l); if (m) fail(`${f}, line ${i + 1}: ${m[1]} is the name of a shared box`); }); });

console.log(`${HBA_CORE_RULES.length} rules, ${all.length} features and item abilities, ${HBA_SPELLS.length} spells, ${HBA_ITEMS.length} items checked.`);
if (open.length) console.log(`Known and in the fix list (${open.length}):\n  ` + open.join('\n  '));
console.log(bad.length ? `WRONG (${bad.length}):\n  ` + bad.join('\n  ') : 'Nothing wrong.');
process.exit(bad.length ? 1 : 0);
