// Copyright (c) 2025-2026 The Homebrew Academy. All rights reserved. See COPYRIGHT.md. SRD 5.2.1 content is CC BY 4.0.
// The Proving Grounds tutorial: a short tour of the Character Builder and the Combat Resolver, then tips the first
// time things happen at the table. Once the tour is done and every tip has been shown (or the player says stop),
// it stops for good. It can be started again with Tutorial at the top of the Proving Grounds.
(function () {
  var KEY = 'hba-tutorial';
  var page = /resolver/.test(location.pathname) ? 'resolver' : 'builder';
  if (/[#&]as=/.test(location.hash)) return; // a phone opened from a QR code plays characters; no tutorial there
  if (/[#&]packs-only\b/.test(location.hash)) return; // the Content Packs tab: the tour points at it from the Character Builder
  function load() { try { var s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && typeof s === 'object') return s; } catch (e) {} return { status: 'new', step: { builder: 0, resolver: 0 }, tips: {} }; }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
  var st = load(); st.step = st.step || { builder: 0, resolver: 0 }; st.tips = st.tips || {};

  // ---- what the tour shows, page by page ----
  var packsTab = function () { try { var b = window.parent !== window ? window.parent.document.querySelector('.bar button[data-tab="packs"]') : null; return b || document.querySelector('[data-tut=tab-packs]'); } catch (e) { return document.querySelector('[data-tut=tab-packs]'); } };
  var EMBEDDED = (function () { try { return window.parent !== window && !!window.parent.document.querySelector('.bar button[data-tab="packs"]'); } catch (e) { return false; } })();
  var parentTab = function () { try { return window.parent !== window ? window.parent.document.querySelector('.bar button[data-tab="resolver"]') : null; } catch (e) { return null; } };
  var TOUR = {
    builder: [
      { sel: 'input[placeholder="Character Name"]', title: 'Make a character', text: 'Start by naming your character. Everything you do here saves itself on this computer as you go.' },
      { sel: '[data-testid=player-code]', title: 'Your player code', text: 'This code opens your characters. There is no account and no login: keep the code to open your characters on another device.' },
      { sel: '[data-tut=tab-identity]', wide: true, title: 'Work through the tabs', text: 'Go left to right. Identity is your species, background and class. Then Abilities, Skills & Saves, Combat, Features, Spellcasting, Inventory and Journal. The game rules are built in, so choices only offer what you can actually take.' },
      { sel: '[data-testid=custom-toggle]', wide: true, title: 'Bend the rules', text: 'Your table plays differently? Turn on Further Customization. Anything beyond the rules is marked in red, so your DM can see exactly what changed.' },
      { sel: packsTab, parent: EMBEDDED, title: 'Bring your own content', text: 'Homebrew, or a book you already own: an AI turns it into a Content Pack that you upload in Content Packs. Every pack can be switched on and off, and fixed with a patch if the AI got something wrong.' },
      { sel: '[data-tut=tab-sheet]', title: 'Your character sheet', text: 'See, print or share the finished sheet here.' },
      { sel: parentTab, parent: true, next: 'I opened it', title: 'Now, to the table', text: 'When your character is ready, open the Combat Resolver at the top. Your character comes with you, every feature already worked out.', waitResolver: true }
    ],
    resolver: [
      { sel: ['[data-tut=join]', '[data-testid=session-code]'], title: 'Join a game', text: 'Players: type the session code your DM sent you and press Join, or just open the invite link. DMs: press Create Session as DM, then Copy Invite Link and send it to the players.' },
      { sel: '[data-tut=add-me]', title: 'Bring in your character', text: 'Add My Character Sheet brings in the character you built. At a shared table the DM approves each player before they join.' },
      { sel: '[data-tut=roster]', title: 'Monsters (DM)', text: 'The DM adds creatures from the Monster Roster: every stat block in the SRD, plus any from Content Packs.' },
      { sel: '[data-tut=map]', title: 'The battle map', text: 'Switch between the sheet and the map here. The DM puts up a map and lines up the grid; everyone\u2019s tokens go on it, and in combat moving a token uses that creature\u2019s movement for the turn.' },
      { sel: '[data-tut=start]', optional: true, title: 'Start the fight', text: 'With everyone in, the DM presses Start Combat. Everyone rolls Initiative, and the tracker shows whose turn it is.' },
      { sel: '[data-testid=dice-roll]', title: 'Roll anything', text: 'Type any dice and roll. The buttons under it change your next roll, like rolling twice and keeping the highest.' },
      { sel: '[data-testid=fold-effects]', title: 'Active Effects', text: 'Spells and conditions on your creatures show here with the time they have left, and end on their own.' },
      { sel: '[data-testid=fold-log]', title: 'The Combat Log', text: 'Every roll and everything that uses a resource or affects another creature is written here.' },
      { sel: '[data-testid=explain-toggle]', title: 'Explain', text: 'Not sure where a number comes from? Turn on Explain and click it. Turn it off again to use things.' }
    ]
  };
  // tips the first time something happens
  var TIPS = {
    builder: [
      { id: 'b-custom', sel: '[data-testid=custom-bar]', text: 'Further Customization is on. Anything you add beyond the rules gets a red outline, and anything you remove gets red letters.' },
      { id: 'b-switch', sel: '[data-testid=content-list]', text: 'Switch a whole batch or a single pack on or off. The changes take effect when the list closes.' },
      { id: 'b-pack', sel: '[data-testid=pack-report]', text: 'Pack added. If the AI got an entry wrong, fix it with a patch instead of rebuilding the whole pack.' },
      { id: 'b-patch', sel: '[data-testid=patch-writer]', text: 'A patch replaces the whole entry with what is in the box. Switch the patch off at any time to undo it.' }
    ],
    resolver: [
      { id: 'r-session', sel: '[data-testid=session-code]', text: 'You are in a session. The DM sends players Copy Invite Link. Each character sheet stays on its own player’s computer.' },
      { id: 'r-init', sel: '[data-testid=init-bar]', text: 'Initiative! Roll for each of your creatures at the top of the screen. Combat begins when everyone has rolled.' },
      { id: 'r-target', sel: '[data-testid=target-banner]', text: 'Pick a target in the initiative tracker, or choose something else for a target that is not on it. You confirm before anything is rolled.' },
      { id: 'r-react', sel: '[data-testid=react-btn]', text: 'You can take a Reaction. Use it now or let it pass: it stays usable from your sheet.' },
      { id: 'r-dmroll', sel: '[data-testid=dm-pop]', text: 'The DM is asking for a roll. Click to roll it, and the result goes to the DM.' },
      { id: 'r-rest', sel: '[data-testid=rest-panel]', text: 'Resting gives back what the rest restores on its own. The summary shows what changed and what you can now change.' },
      { id: 'r-end', sel: '[data-testid=end-panel]', text: 'The encounter is over: award Experience Points and clean up. Players keep their characters and their active effects.' },
      { id: 'r-explain', sel: '[data-testid=explain-box]', text: 'This is where that number comes from. Turn Explain off at the top to use things again.' },
      { id: 'r-shared', sel: '[data-testid=shared-panel]', text: 'Your DM shared homebrew. Install it to use it in your Character Builder. A pack marked Table version is used at this table either way.' },
      { id: 'r-map', sel: '[data-testid=map-board]', text: 'The battle map. Left-click does things: drag a token to move it, click a token or a spell area to work with it. Right-click and drag moves the map, and the scroll wheel zooms (on a phone: two fingers move it, pinch to zoom). In combat the feet a move costs come off that creature\u2019s movement, and Difficult Terrain costs double.' },
      { id: 'r-map-build', sel: '[data-testid=map-mode-build].on', text: 'Build: set the map up. Draw walls and doors, mark Difficult Terrain, fog areas and darkness, place lights, and change the map\u2019s settings. Players never see Build; switch to Play to run the game.' },
      { id: 'r-map-play', sel: '[data-testid=map-mode-play].on', text: 'Play: the map as everyone uses it. Measure distances here, and switch back to Build any time to change the map.' },
      { id: 'r-map-hand', sel: '[data-testid=map-brush]', text: 'You have something in hand. While you do, the scroll wheel changes its size instead of zooming. Press Escape to put it down.' },
      { id: 'r-map-light', sel: '[data-testid=map-tool-light].btn-primary', text: 'Click to place a light. While it is in hand, the scroll wheel makes it bigger or smaller. Drag a light onto a token and it carries it. Escape puts the tool down.' },
      { id: 'r-phone', sel: '[data-testid=phone-modal]', text: 'Anyone with this QR code can play your characters, so do not post it anywhere public.' }
    ]
  };
  var ALL_TIPS = TIPS.builder.concat(TIPS.resolver).map(function (t) { return t.id; });
  // the map's own tours: one for Play, one for Build (steps for things that are not on the screen, like the DM's tools for a player, are skipped)
  var MAP_TOURS = {
    play: [
      { sel: '[data-testid=map-board]', title: 'The battle map', text: 'Left-click does things: drag your token to move it, click a token or a spell area to work with it. In combat a move uses your movement, and what you have left shows at the top. Right-drag or Alt-drag moves the map, and the mouse wheel zooms.' },
      { sel: '[data-testid=map-tray]', title: 'Waiting to be placed', text: 'Creatures that are not on the map yet wait in the tray at the bottom. Drag one onto the map to put it down.' },
      { sel: '.hba-dock.dock-left', title: 'Initiative', text: 'Whose turn it is, and who is next. On your turn, End turn passes it on. Outside a fight the DM starts one with Begin combat. Fold it away with the arrow at its top.' },
      { sel: '[data-testid=map-tool-ruler]', title: 'Measure', text: 'Drag from one square to another to see how far it is, by the table\u2019s rule for distance.' },
      { sel: '[data-testid=map-avoid-haz]', title: 'Avoid hazards', text: 'When a move is planned for you, it goes around fire and other harmful areas. Turn it off to take the shortest way.' },
      { sel: '[data-testid=map-panels]', title: 'Windows', text: 'Open your Character window (Hit Points, AC, saves, what is in your hands and the actions you have left), Hotkeys and Summons. Drag a window anywhere, even over the side panels.' },
      { sel: '[data-testid=right-dock]', title: 'Dice, Information and the Log', text: 'Roll any dice, look up a creature you clicked, and read the Combat Log, all without leaving the map.' },
      { sel: '[data-testid=ready-box]', dm: true, title: 'Ready to Play (DM)', text: 'Things set aside for this map: creatures, lights, spell areas, whole rooms. Drag one out onto the map, or drag something from the map onto the box to keep a copy of it.' },
      { sel: '[data-testid=add-spell]', dm: true, title: 'Add a spell or a creature (DM)', text: 'Put down any spell\u2019s effect (with no spell slot and no Concentration when the DM casts it), or any creature from the roster.' },
      { sel: '[data-testid=map-scale]', title: 'How big a square is', text: 'Each square is 5 feet. Distances, areas and movement all count by it.' },
      { sel: '[data-testid=map-mode-build]', dm: true, title: 'Build', text: 'Switch to Build to change the map: walls, doors, terrain, lights, fog and more. Build has its own tour.' }
    ],
    build: [
      { sel: '[data-testid=map-mode-build]', title: 'Build', text: 'Here you change the map itself. The players keep playing on it while you work.' },
      { sel: '[data-testid=map-setup]', title: 'Map settings', text: 'The picture, the grid (square, diamond or hex) and its size, how the map is lit, fog of war, and how distance is counted.' },
      { sel: '[data-testid=map-lib]', title: 'Maps', text: 'Your saved maps, kept on this computer with everything on them. Up to two are up at once, and maps can be exported and imported.' },
      { sel: '[data-testid=map-undo]', title: 'Undo and Redo', text: 'Take back a change to the map (Ctrl+Z) or put it back (Ctrl+Y). A whole drag or brush stroke is one step.' },
      { sel: '[data-testid=bt-tab-edit]', title: 'Edit', text: 'Select things (click, Shift+click, or drag over an area), then drag them to move them, or onto Copy, Delete, Turn, Mirror or Save. Ctrl+drag drops a copy.' },
      { sel: '[data-testid=bt-tab-structures]', title: 'Structures', text: 'Walls, doors and locked doors, drawn along the grid lines, and an eraser. Walls and closed doors block sight, light and movement.' },
      { sel: '[data-testid=bt-tab-terrain]', title: 'Terrain', text: 'Difficult Terrain and cover, painted onto the squares.' },
      { sel: '[data-testid=bt-tab-lights]', title: 'Lights', text: 'Bright light, dim light, darkness and sunlight, light from spells and light objects. Click one to set it up and then click the map, or drag it straight onto the map.' },
      { sel: '[data-testid=bt-tab-weather]', title: 'Weather', text: 'Light and heavy fog, painted or over the whole map, and ways to clear it again.' },
      { sel: '[data-testid=bt-tab-saved]', title: 'Saved', text: 'Your own things, kept on this computer for every map and every session. Drag a selection here to save it, and drag a saved thing out to place a copy.' },
      { sel: '[data-testid=bt-hint]', title: 'What it does', text: 'This side panel tells you what the tool in hand does, with its options, and lists the keyboard keys.' },
      { sel: '[data-testid=bt-keys-btn]', title: 'Keys', text: 'Point at this for every keyboard key: Ctrl+Z, Ctrl+C, Ctrl+V, Delete and the rest.' },
      { sel: '[data-testid=ready-box]', title: 'Ready to Play', text: 'Drag anything from the map onto the box to keep a copy for later, and name a whole room or building as one thing. Drag it out again whenever you want it.' },
      { sel: '[data-testid=map-mode-play]', title: 'Back to Play', text: 'Switch back to Play to run the game. The players have seen every change as you made it.' }
    ]
  };

  // ---- drawing ----
  var css = '.hbat-ring{position:fixed;z-index:2147483000;border:2px solid #4FC3F7;border-radius:8px;box-shadow:0 0 0 9999px rgba(10,16,24,.55),0 0 18px #4FC3F7;pointer-events:none;transition:all .2s}' +
    '.hbat-card{position:fixed;z-index:2147483001;max-width:340px;background:#0B2030;color:#EDE4D3;border:1px solid #2B8FBF;border-radius:10px;padding:14px 16px;box-shadow:0 12px 36px rgba(0,0,0,.6);font:15px/1.45 "Crimson Text",Georgia,serif}' +
    '.hbat-card h4{margin:0 0 6px;font:700 14px "Cinzel",Georgia,serif;letter-spacing:.5px;color:#C9A84C}' +
    '.hbat-card .hbat-row{display:flex;gap:8px;justify-content:flex-end;align-items:center;margin-top:10px;flex-wrap:wrap}' +
    '.hbat-card button{font:600 12px "Cinzel",Georgia,serif;border-radius:6px;padding:6px 12px;cursor:pointer;border:1px solid #2B8FBF;background:transparent;color:#4FC3F7}' +
    '.hbat-card button.hbat-go{background:#2B8FBF;color:#1B2430}.hbat-card .hbat-n{margin-right:auto;font-size:12px;color:#9BAAB8}' +
    '.hbat-tip{position:fixed;right:16px;bottom:16px;z-index:2147483001}';
  function addCss(doc) { if (doc.getElementById('hbat-css')) return; var el = doc.createElement('style'); el.id = 'hbat-css'; el.textContent = css + '.hbat-pulse{outline:3px solid #D4A017 !important;box-shadow:0 0 16px #D4A017 !important}'; (doc.head || doc.documentElement).appendChild(el); }
  addCss(document);
  var ring = null, card = null, tipEl = null;
  function clear() { [ring, card].forEach(function (e) { if (e && e.parentNode) e.parentNode.removeChild(e); }); ring = card = null; try { window.parent.document.querySelectorAll('.hbat-pulse').forEach(function (x) { x.classList.remove('hbat-pulse'); }); } catch (e) {} }
  function btn(label, cls, fn) { var b = document.createElement('button'); b.type = 'button'; b.textContent = label; if (cls) b.className = cls; b.addEventListener('click', fn); return b; }
  function makeCard(title, text, buttons, count) {
    var c = document.createElement('div'); c.className = 'hbat-card'; c.setAttribute('role', 'dialog'); c.setAttribute('data-testid', 'tutorial-card');
    if (title) { var h = document.createElement('h4'); h.textContent = title; c.appendChild(h); }
    var p = document.createElement('div'); p.textContent = text; c.appendChild(p);
    var row = document.createElement('div'); row.className = 'hbat-row';
    if (count) { var n = document.createElement('span'); n.className = 'hbat-n'; n.textContent = count; row.appendChild(n); }
    buttons.forEach(function (b) { row.appendChild(b); }); c.appendChild(row); return c;
  }
  function visible(el) { if (!el || !el.getBoundingClientRect) return false; var r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; }
  function find(sel) { var list = Array.isArray(sel) ? sel : [sel]; for (var i = 0; i < list.length; i++) { var x = typeof list[i] === 'function' ? list[i]() : document.querySelector(list[i]); if (x && (typeof list[i] === 'function' || visible(x))) return x; } return null; }
  function place(el, wide) {
    var r = el.getBoundingClientRect(), pad = 6, top = r.top - pad, left = r.left - pad, w = r.width + pad * 2, h = r.height + pad * 2;
    if (wide && el.parentElement) { var pr = el.parentElement.getBoundingClientRect(); left = pr.left; w = pr.width; top = pr.top - pad; h = pr.height + pad * 2; }
    ring.style.top = top + 'px'; ring.style.left = left + 'px'; ring.style.width = w + 'px'; ring.style.height = h + 'px';
    var cw = card.offsetWidth || 340, ch = card.offsetHeight || 150, vw = window.innerWidth, vh = window.innerHeight;
    var cy = top + h + 10 + ch < vh ? top + h + 10 : Math.max(10, top - ch - 10), cx = Math.min(Math.max(10, left), vw - cw - 10);
    card.style.top = cy + 'px'; card.style.left = cx + 'px';
  }
  function centre() { card.style.top = Math.max(10, (window.innerHeight - card.offsetHeight) / 2) + 'px'; card.style.left = Math.max(10, (window.innerWidth - card.offsetWidth) / 2) + 'px'; }

  // ---- the tour ----
  var steps = TOUR[page];
  function finishTour() {
    st.status = 'tips'; save(st); clear();
    card = makeCard('That’s the tour', 'From here on, a short tip pops up the first time something new happens at the table. Once you have seen them all, the tutorial stops for good. You can take the tour again with Tutorial at the top of the Proving Grounds.', [btn('Got it', 'hbat-go', function () { clear(); checkDone(); })]);
    document.body.appendChild(card); centre();
  }
  function show(i) {
    clear();
    if (st.status !== 'tour') return;
    if (i >= steps.length) { if (page === 'resolver') finishTour(); return; }
    var s = steps[i], el = find(s.sel);
    if (!el && (s.optional || page === 'resolver' || i < steps.length - 1)) { st.step[page] = i + 1; save(st); return show(i + 1); }
    st.step[page] = i; save(st);
    var buttons = [];
    if (i > 0) buttons.push(btn('Back', '', function () { show(i - 1); }));
    buttons.push(btn('End tour', '', function () { st.status = 'tips'; save(st); clear(); }));
    buttons.push(btn(s.next || (i === steps.length - 1 && page === 'resolver' ? 'Finish' : 'Next'), 'hbat-go', function () {
      if (s.waitResolver) { st.step.builder = steps.length; st.step.resolver = st.step.resolver || 0; save(st); clear(); try { var pt = parentTab(); if (pt) pt.click(); } catch (e) {} return; }
      show(i + 1);
    }));
    card = makeCard(s.title, s.text, buttons, (i + 1) + ' of ' + steps.length);
    document.body.appendChild(card);
    if (!el) { centre(); return; } // the builder opened on its own page: there is no tab bar to point at
    if (s.parent) { // the Combat Resolver tab is in the Proving Grounds bar, outside this page
      try { addCss(window.parent.document); el.classList.add('hbat-pulse'); } catch (e) {}
      card.style.top = '12px'; card.style.left = Math.max(10, Math.min(window.innerWidth - card.offsetWidth - 10, 180)) + 'px';
      return;
    }
    ring = document.createElement('div'); ring.className = 'hbat-ring'; document.body.appendChild(ring);
    try { el.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } catch (e) {}
    place(el, s.wide);
    var again = function () { if (ring && el.isConnected) place(el, s.wide); };
    window.addEventListener('resize', again, { once: true }); setTimeout(again, 300);
  }
  function welcome() {
    clear();
    card = makeCard('Welcome to the Proving Grounds', 'Take a two-minute tour: make a character, join a table and run a fight. After that, short tips show up the first time things happen, then stop once you have seen them.', [
      btn('No tutorial', '', function () { st.status = 'off'; save(st); clear(); }),
      btn('Just tips', '', function () { st.status = 'tips'; save(st); clear(); }),
      btn('Take the tour', 'hbat-go', function () { st.status = 'tour'; st.step = { builder: 0, resolver: 0 }; save(st); if (page === 'resolver') st.step.builder = TOUR.builder.length; save(st); show(0); })
    ]);
    card.setAttribute('data-testid', 'tutorial-welcome');
    document.body.appendChild(card); centre();
  }

  // ---- the map tours ----
  var mapRun = null;
  function mapMode() { return document.querySelector('[data-testid=map-mode-build].on') ? 'build' : 'play'; }
  function showMap(kind, i) {
    clear(); var list = MAP_TOURS[kind];
    while (i < list.length && !find(list[i].sel)) i++; // only what is on the screen
    if (i >= list.length) { mapRun = null; st = load(); st.maps = st.maps || {}; st.maps[kind] = 2; save(st); return; }
    mapRun = {kind: kind, i: i}; var s = list[i], el = find(s.sel), buttons = [];
    var prev = i - 1; while (prev >= 0 && !find(list[prev].sel)) prev--;
    if (prev >= 0) buttons.push(btn('Back', '', function () { showMap(kind, prev); }));
    buttons.push(btn('End tour', '', function () { mapRun = null; st = load(); st.maps = st.maps || {}; st.maps[kind] = 2; save(st); clear(); }));
    var last = true; for (var j = i + 1; j < list.length; j++) if (find(list[j].sel)) { last = false; break; }
    buttons.push(btn(last ? 'Finish' : 'Next', 'hbat-go', function () { showMap(kind, i + 1); }));
    card = makeCard(s.title, s.text, buttons, (kind === 'build' ? 'Build tour · ' : 'Play tour · ') + (i + 1) + ' of ' + list.length);
    card.setAttribute('data-testid', 'map-tour-card'); document.body.appendChild(card);
    ring = document.createElement('div'); ring.className = 'hbat-ring'; document.body.appendChild(ring);
    try { el.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } catch (e) {}
    place(el, false); setTimeout(function () { if (ring && el.isConnected) place(el, false); }, 300);
  }
  // the first time the map is open in a mode, offer that mode's tour (not for someone who chose No tutorial)
  function offerMap() {
    if (page !== 'resolver' || card || mapRun || st.status === 'off' || st.status === 'new' || st.status === 'tour') return false;
    if (!find('[data-testid=map-board]')) return false;
    var kind = mapMode(); st.maps = st.maps || {}; if (st.maps[kind]) return false;
    st.maps[kind] = 1; save(st);
    card = makeCard(kind === 'build' ? 'Building the map' : 'The battle map', kind === 'build' ? 'A one-minute tour of Build: the trays, selecting and copying, lights, saved things and the keys.' : 'A one-minute tour of the map: moving, measuring, initiative, your windows and the dice.', [
      btn('Not now', '', function () { clear(); }), btn('Take the tour', 'hbat-go', function () { showMap(kind, 0); })]);
    card.setAttribute('data-testid', 'map-tour-offer'); document.body.appendChild(card); centre(); return true;
  }

  // ---- tips ----
  function checkDone() { if (st.status === 'tips' && ALL_TIPS.every(function (id) { return st.tips[id]; })) { st.status = 'done'; save(st); } }
  function showTip(t) {
    st.tips[t.id] = 1; save(st);
    if (tipEl && tipEl.parentNode) tipEl.parentNode.removeChild(tipEl);
    tipEl = makeCard('Tip', t.text, [btn('Stop tips', '', function () { st.status = 'done'; save(st); tipEl.remove(); }), btn('Got it', 'hbat-go', function () { tipEl.remove(); checkDone(); })]);
    tipEl.classList.add('hbat-tip'); tipEl.setAttribute('data-testid', 'tutorial-tip'); tipEl.style.position = 'fixed';
    document.body.appendChild(tipEl);
    setTimeout(function () { if (tipEl && tipEl.isConnected && tipEl.dataset.id === t.id) { tipEl.remove(); checkDone(); } }, 20000); tipEl.dataset.id = t.id;
  }
  function scanTips() {
    st = load(); st.tips = st.tips || {}; st.step = st.step || { builder: 0, resolver: 0 };
    if (st.status !== 'tips' && st.status !== 'tour') return;
    if (card || mapRun) return; // not over a tour card
    for (var i = 0; i < TIPS[page].length; i++) { var t = TIPS[page][i]; if (!st.tips[t.id] && find(t.sel)) { showTip(t); return; } }
  }

  // ---- start ----
  function ready() { return window.innerWidth > 0 && document.body && document.getElementById('root') && document.getElementById('root').children.length > 0; }
  var started = false;
  function tick() {
    if (!ready()) return;
    st = load(); st.step = st.step || { builder: 0, resolver: 0 }; st.tips = st.tips || {};
    if (!started) {
      started = true;
      if (st.status === 'new') { if (page === 'builder' || window.parent === window || !parentVisibleBuilder()) welcome(); else started = false; return; }
      if (st.status === 'tour') {
        if (page === 'builder' && st.step.builder < TOUR.builder.length) { show(st.step.builder); return; }
        if (page === 'resolver' && st.step.builder >= TOUR.builder.length - 1) { st.step.builder = TOUR.builder.length; save(st); show(st.step.resolver || 0); return; }
        if (page === 'resolver') { started = false; return; } // waits until the builder part is done
      }
    }
    if (offerMap()) return;
    if (st.status === 'tour' && page === 'resolver' && !card && st.step.builder >= TOUR.builder.length - 1) { st.step.builder = TOUR.builder.length; save(st); show(st.step.resolver || 0); return; }
    scanTips();
  }
  function parentVisibleBuilder() { try { var f = window.parent.document.getElementById('builder'); return f && !f.hidden; } catch (e) { return false; } }
  setInterval(tick, 1000);
  // Tutorial at the top of the Proving Grounds starts it again
  window.addEventListener('storage', function (e) { if (e.key === KEY) { st = load(); if (st.status === 'new') { started = false; clear(); } } });
  window.HBA_TUTORIAL = { reset: function () { save({ status: 'new', step: { builder: 0, resolver: 0 }, tips: {} }); started = false; clear(); },
    mapTour: function (kind) { st = load(); st.maps = st.maps || {}; st.maps[kind === 'build' ? 'build' : 'play'] = 1; save(st); showMap(kind === 'build' ? 'build' : 'play', 0); } };
})();
