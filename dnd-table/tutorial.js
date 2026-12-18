// Copyright (c) 2025-2026 The Homebrew Academy. All rights reserved. See COPYRIGHT.md. SRD 5.2.1 content is CC BY 4.0.
// The Proving Grounds tutorial.
// 1. The main tour (run from the Proving Grounds page itself): Content Packs, the Character Builder, the Combat Resolver and the Map,
//    each opened by clicking its tab, with an overview of its main parts; then back to the Character Builder to upload or build a character.
// 2. A tutorial for each part, offered the first time that part is opened: the Combat Resolver sheet, the map, Build mode and each build tray.
//    They are interactive: a step can wait for you to click the real thing (or skip it).
// 3. Tips the first time things happen at the table.
// Tutorial at the top of the Proving Grounds lists every tutorial (to take any of them again) and can reset them all.
// The state is shared by every page of this browser through localStorage ('hba-tutorial').
(function () {
  var KEY = 'hba-tutorial';
  var TABS = document.querySelector('.bar button[role=tab][data-tab]') ? true : false; // this is the Proving Grounds page (the tab bar), not one of its pages
  var PACKS = /[#&]packs-only\b/.test(location.hash);
  var page = TABS ? 'top' : PACKS ? 'packs' : /resolver/.test(location.pathname) ? 'resolver' : 'builder';
  if (!TABS && /[#&]as=/.test(location.hash)) return; // a phone opened from a QR code plays characters; no tutorial there
  var EMBEDDED = (function () { try { return window.parent !== window && !!window.parent.document.querySelector('.bar button[role=tab][data-tab]'); } catch (e) { return false; } })();
  function fresh() { return { status: 'new', main: 0, parts: {}, tips: {} }; }
  function load() { try { var s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && typeof s === 'object') { s.parts = s.parts || {}; s.tips = s.tips || {}; if (s.main == null) s.main = 0; return s; } } catch (e) {} return fresh(); }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
  var st = load();

  // ---------------------------------------------------------------- what the tutorials show
  // A step: {sel, title, text, wait (a selector to click, or a function that turns true), next (button label), dm (only when that is on screen), wide}
  var MAIN = [ // the main tour; {tab} steps happen on the Proving Grounds page, {frame} steps inside that tab's page
    { tab: 'packs', title: 'Content Packs', text: 'The Proving Grounds has four parts, along the top. Start with Content Packs: click it.' },
    { frame: 'packs', sel: '[data-testid=fold-make]', title: 'Bring your own content', text: 'Homebrew, or a book you own: Make a pack gives you a prompt for an AI assistant, which turns your content into a Content Pack.' },
    { frame: 'packs', sel: '[data-testid=fold-upload]', title: 'Upload and fix', text: 'Upload a pack adds the file the AI gives back. Fix an entry changes a few entries with a patch instead of redoing the pack. Your packs lists everything, to switch on or off. Each section opens when you click it.' },
    { frame: 'packs', sel: '[data-testid=content-search]', title: 'Search everything', text: 'Search every spell, monster, item and rule you have, built in or from your packs.' },
    { tab: 'builder', title: 'Character Builder', text: 'Next, the Character Builder: click it.' },
    { frame: 'builder', sel: 'input[placeholder="Character Name"]', title: 'Make a character', text: 'Here you build characters. Everything saves itself on this computer as you go.' },
    { frame: 'builder', sel: '[data-tut=tab-identity]', wide: true, title: 'Left to right', text: 'Work through these tabs: Identity (species, background and class), Abilities, Skills and Saves, Combat, Features, Spellcasting, Inventory and Journal. The rules are built in, so you are only offered what you can take.' },
    { frame: 'builder', sel: '[data-tut=act-load]', title: 'Save and load', text: 'File has My Characters, saving to a file and loading one, and your player code. Send to Combat Resolver takes the character to the table.' },
    { frame: 'builder', sel: '[data-testid=player-code]', title: 'Your player code', text: 'There is no account: this code opens your characters on another device.' },
    { tab: 'resolver', title: 'Combat Resolver', text: 'Next, the Combat Resolver, where the game is played: click it.' },
    { frame: 'resolver', sel: ['[data-tut=join]', '[data-testid=session-code]', '[data-testid=head-menu]', '[data-testid=left-dm]'], title: 'Play together', text: 'To play online, the DM creates a session and sends the invite link; players open it, or type the session code. The DM\u2019s tools are under DM Controls.' },
    { frame: 'resolver', sel: '[data-tut=add-me]', title: 'Your character', text: 'Add My Character Sheet brings in the character you built, every feature worked out.' },
    { frame: 'resolver', sel: '[data-tut=roster]', title: 'Monsters', text: 'The DM adds creatures from the Monster Roster: every SRD stat block, plus any from Content Packs.' },
    { frame: 'resolver', sel: ['[data-testid=dice-roll]', '[data-testid=dice-simple]'], title: 'Dice and the log', text: 'Roll any dice here. Every roll, and everything that uses a resource or affects someone, goes in the Combat Log.' },
    { tab: 'map', title: 'Map', text: 'Last, the Map: click it.' },
    { frame: 'resolver', sel: ['[data-testid=map-board]', '[data-testid=map-blank]'], title: 'The battle map', text: 'The same game on a battle map: tokens, movement, spell areas, light and fog. The DM builds the map in Build mode and runs the game in Play mode.' },
    { frame: 'resolver', sel: ['[data-testid=map-mode-build]', '[data-testid=map-blank]'], title: 'Build and Play', text: 'Each part of the map, like Build mode and each tray in it, gives you its own short tutorial the first time you open it.' },
    { tab: 'builder', title: 'Your first character', text: 'Now back to the Character Builder: click it.' },
    { choose: true }
  ];
  var PARTS = { // the tutorials for each part; page: where it runs
    'builder-upload': { page: 'builder', name: 'Character Builder: upload a character', steps: [
      { sel: '[data-tut=act-load]', title: 'Upload a character', text: 'Click File, then Load Character File, and pick the character file (a .json file you saved, or one someone sent you).', wait: function () { return loadedChar(); }, next: 'Done' },
      { sel: '[data-tut=tab-sheet]', title: 'It is loaded', text: 'Your character is in. Look it over on the Character Sheet, then Send to Combat Resolver takes it to the table.' }
    ], after: 'build' },
    'builder-build': { page: 'builder', name: 'Character Builder: build a character', steps: [
      { sel: 'input[placeholder="Character Name"]', title: 'Name', text: 'Give your character a name. Type it in.', wait: function () { var i = document.querySelector('input[placeholder="Character Name"]'); return i && i.value.trim().length > 0 && document.activeElement !== i; } },
      { sel: '[data-tut=tab-identity]', title: 'Identity', text: 'Click Identity.', wait: '[data-tut=tab-identity]' },
      { sel: '[data-tut=tab-identity]', title: 'Species, background, class', text: 'Pick a species, a background and a class here. Each choice shows what it gives you. Pick them now, then press Next.' },
      { sel: '[data-tut=tab-abilities]', title: 'Abilities', text: 'Click Abilities, and set your six ability scores (Standard Array is the quickest). Your background adds its increases.', wait: '[data-tut=tab-abilities]' },
      { sel: '[data-tut=tab-skills]', title: 'Skills and saves', text: 'Click Skills & Saves to choose the skills your class and background let you pick.', wait: '[data-tut=tab-skills]' },
      { sel: '[data-tut=tab-combat]', title: 'Combat', text: 'Click Combat: Hit Points, Armor Class, weapons and Weapon Mastery.', wait: '[data-tut=tab-combat]' },
      { sel: '[data-tut=tab-features]', title: 'Features', text: 'Click Features: what your class and species let you do, with any choices they ask for.', wait: '[data-tut=tab-features]' },
      { sel: '[data-tut=tab-spells]', title: 'Spellcasting', text: 'Click Spellcasting. Spellcasters pick their spells here; for anyone else it stays empty.', wait: '[data-tut=tab-spells]' },
      { sel: '[data-tut=tab-inventory]', title: 'Inventory', text: 'Click Inventory: your starting equipment, or gold to buy it, and everything you carry.', wait: '[data-tut=tab-inventory]' },
      { sel: '[data-tut=tab-sheet]', title: 'Character Sheet', text: 'Click Character Sheet to see the finished character, ready to print or share.', wait: '[data-tut=tab-sheet]' },
      { sel: '[data-tut=act-send]', title: 'To the table', text: 'When you are ready, Send to Combat Resolver takes your character to the game.' }
    ] },
    'sheet': { page: 'resolver', view: 'sheet', name: 'Combat Resolver: your character', steps: [
      { sel: '[data-tut=add-me]', optional: true, title: 'Bring in your character', text: 'Click Add My Character Sheet.', wait: '[data-tut=add-me]' },
      { sel: '.combatant-card', title: 'Open the sheet', text: 'Click a character’s card to open its sheet.', wait: '.combatant-card' },
      { sel: '.pp-mod', title: 'Roll a check', text: 'Try it: click one of the ability numbers to roll a check.', wait: '.pp-mod' },
      { sel: '[data-testid=fold-log]', optional: true, title: 'The Combat Log', text: 'There is your roll, in the Combat Log, with everything that went into it.' },
      { sel: '.action-btn', optional: true, title: 'Actions', text: 'Your attacks, spells and other actions are here. Click one to use it: pick a target, and it rolls and applies the result.' },
      { sel: ['[data-testid=dice-simple]', '[data-testid=dice-fab]'], title: 'Any dice', text: 'Click a die to add it, as many times and as many kinds as you like, then press Roll. The minus takes one away, and Clear all empties it. Type it and Next roll, under them, open more. On a phone, tap the dice button for the dice, again for the full menu, and once more to go back.', wait: '[data-testid=dice-roll]' },
      { sel: '[data-testid=explain-toggle]', title: 'Where a number comes from', text: 'Click Explain, then click any number on the sheet to see how it was worked out. Click Explain again to go back.', wait: '[data-testid=explain-toggle]' }
    ] },
    'map': { page: 'resolver', view: 'map', name: 'Map: overview', steps: [
      { sel: '[data-testid=map-board]', title: 'The battle map', text: 'Left-click does things: drag a token to move it, click a token or a spell area to work with it. Right-drag or Alt-drag moves the map, and the mouse wheel zooms. In combat a move uses that creature’s movement.' },
      { sel: '[data-testid=map-tray]', optional: true, title: 'Waiting to be placed', text: 'Creatures not on the map yet wait in the tray at the bottom. Drag one onto the map.' },
      { sel: '.hba-dock.dock-left', optional: true, title: 'Initiative', text: 'Whose turn it is and who is next. On your turn, End turn passes it on.' },
      { sel: '[data-testid=map-tool-ruler]', optional: true, title: 'Measure', text: 'Drag from one square to another to see how far it is.' },
      { sel: '[data-testid=map-panels]', optional: true, title: 'Windows', text: 'Your Character window (Hit Points, AC, saves, hands and what is left of your turn), Hotkeys and Summons. Drag a window anywhere.' },
      { sel: '[data-testid=right-dock]', optional: true, title: 'Dice, Information and the Log', text: 'Roll dice, look up a creature you clicked, and read the Combat Log without leaving the map.' },
      { sel: '[data-testid=ready-box]', optional: true, title: 'Ready to Play (DM)', text: 'Things set aside for this map. Drag one out onto the map, or drag something from the map onto the box to keep a copy.' },
      { sel: '[data-testid=add-spell]', optional: true, title: 'Add a spell or a creature (DM)', text: 'Put down any spell’s effect, or any creature from the roster.' },
      { sel: '[data-testid=map-mode-build]', optional: true, title: 'Build', text: 'Switch to Build to change the map. Build, and each tray in it, has its own short tutorial the first time you open it.' }
    ] },
    'map-build': { page: 'resolver', view: 'map', mode: 'build', name: 'Map: Build mode and the tray', steps: [
      { sel: '[data-testid=map-mode-build]', title: 'Build', text: 'Here you change the map itself. The players keep playing on it while you work, and the play windows step aside.' },
      { sel: ['[data-testid=bt-open]', '[data-testid=build-tray]'], title: 'The tray', text: 'Everything you build with is in the tray along the bottom. Open it if it is folded.', wait: function () { return !!find('[data-testid=bt-body]'); } },
      { sel: '[data-testid=bt-mode-full]', title: 'Keep it open', text: 'These three buttons set how the tray behaves: \u25a3 keeps it open, \u25c8 opens it when the pointer is over it, \u25be folds it away. Click \u25a3 to keep it open.', wait: function () { var b = document.querySelector('[data-testid=bt-mode-full]'); return b && b.classList.contains('on'); } },
      { sel: '[data-testid=bt-keys-btn]', title: 'Keyboard shortcuts', text: 'Point at the keyboard to see every shortcut: Ctrl+Z undo, Ctrl+C and Ctrl+V copy and paste, Delete, Escape and more.', wait: function () { return !!document.querySelector('[data-testid=bt-keys-btn]:hover'); } },
      { sel: '[data-testid=bt-tab-edit]', title: 'Edit', text: 'Click Edit.', wait: '[data-testid=bt-tab-edit]' },
      { sel: '[data-testid=bt-grid-edit]', title: 'Selecting', text: 'Select picks things on the map (click, Shift+click, or drag over an area). Then drag them to move them, or onto Delete, Turn, Mirror or Save.' },
      { sel: '[data-testid=bt-tab-objects]', title: 'Props', text: 'Click Props: the things you put down.', wait: '[data-testid=bt-tab-objects]' },
      { sel: '[data-testid=bt-subtab]', title: 'Props, sorted', text: 'Furniture, containers, lights and more. By type and By biome, on the right, sort them by what they are or where they belong, and this row picks a group. The magnifying glass searches everything. The window on the right has the look of the item in hand (Design), its settings (Item) and how items are drawn (View).' },
      { sel: '[data-testid=bt-tab-structures]', title: 'Structures', text: 'Click Structures: walls, doors and windows, and stairs, ladders, hatches and bridges. They are their own tray because nearly every map needs them.', wait: '[data-testid=bt-tab-structures]' },
      { sel: '[data-testid=bt-tab-adv]', title: 'Advanced props', text: 'Props that do things (triggers, traps, portals) will go here.' },
      { sel: '[data-testid=bt-tab-scene]', title: 'Scene', text: 'Click Scene: the ground, plants and rocks, light and weather. By type splits it into Ground, Nature, Lights and Weather. By biome shows what fits one place.', wait: '[data-testid=bt-tab-terrain]', start: function () { var b = document.querySelector('[data-testid=bt-org-type]'); if (b && !b.classList.contains('on')) b.click(); } },
      { sel: ['[data-testid=map-obj-bridge]', '[data-testid=build-tray]'], title: 'Put down a bridge', text: 'Some items do more than sit there. Click Bridge, then click the map.', start: function () { openTray('structures'); base.br = kindNow('bridge').length; }, wait: function () { return kindNow('bridge').length > base.br; } },
      { sel: ['[data-testid=obj-h-size]', '[data-kind=bridge]'], title: 'Make it wider', text: 'Press Escape to empty your hand and click the bridge. Then drag the little square at its corner until the bridge is two squares wide. The wider it is, the more it is built: one square is rope and planks, two is timber with railings, three or more is stone on piers. Design, on the right, can pick the material instead.', wait: function () { return kindNow('bridge').some(function (o) { return o[5] >= 10; }); } },
      { sel: ['[data-testid=map-obj-ladder]', '[data-testid=build-tray]'], title: 'Put down a ladder', text: 'Draw two floors side by side, or on two maps, and a ladder joins them. Click Ladder, then click where it stands. The next click puts down its other end, so click where it leads to.', start: function () { openTray('structures'); base.la = kindNow('ladder').length; }, wait: function () { return kindNow('ladder').length > base.la + 1; } },
      { sel: '[data-testid=obj-way]', title: 'What linked ladders do', text: 'In Play, a creature that moves onto one is asked if it climbs, and comes out at the other. Up, Down and the feet set how far it is. Stairs and hatches work the same way, and Link to\u2026 in the settings links any two later. A hatch can also have no ladder under it: then whoever goes through it falls.' },
      { sel: '[data-testid=bt-tab-terrain]', title: 'Ground', text: 'Click Ground: Effects that change the rules (Difficult Terrain, fire, water, ice) and Terrain that sets the look, painted onto squares.', wait: '[data-testid=bt-tab-terrain]' },
      { sel: '[data-testid=bt-tab-lights]', title: 'Lights', text: 'Click Lights: bright and dim light, darkness, sunlight, and light from spells and objects.', wait: '[data-testid=bt-tab-lights]' },
      { sel: '[data-testid=bt-tab-weather]', title: 'Weather', text: 'Click Weather: light and heavy fog, painted or over the whole map.', wait: '[data-testid=bt-tab-weather]' },
      { sel: '[data-testid=bt-tab-saved]', title: 'Saved', text: 'Click Saved: your own things, kept for every map. Drag a selection onto this tab to save it, and drag a saved thing out to place a copy.', wait: '[data-testid=bt-tab-saved]' },
      { sel: '[data-testid=ready-box]', optional: true, title: 'Ready to Play', text: 'Drag anything from the map onto the box to keep a copy for later in the game.' },
      { sel: '[data-testid=map-setup]', title: 'Map settings and Maps', text: 'Map settings has the grid, distance and who may move tokens. Maps (beside it) keeps your saved maps.' },
      { sel: '[data-testid=map-undo]', title: 'Undo and Redo', text: 'Take back a change (Ctrl+Z) or put it back (Ctrl+Y).' },
      { sel: '[data-testid=map-mode-play]', title: 'Back to Play', text: 'Switch back to Play to run the game. Items, and walls, terrain, lights and weather, each have a short hands-on tutorial the first time you open them.' }
    ] },
    'tray-objects': { page: 'resolver', view: 'map', mode: 'build', tray: 'objects', name: 'Map: static items', steps: [
      { sel: '[data-testid=bt-grid-objects]', title: 'Put one down', text: 'Drag an item onto the map, or click it and then click a square.', wait: function () { return count('[data-testid=map-object]') > base.objects; } },
      { sel: '[data-testid=map-object]', title: 'Pick it', text: 'Press Escape to put the item in hand down, then click the item on the map.', wait: function () { return !!find('[data-testid=obj-picked-mark]'); } },
      { sel: '[data-testid=obj-picked-mark]', title: 'Move it', text: 'Drag it somewhere else.', start: function () { base.pos = objsNow().map(function (o) { return o[0] + ',' + o[1]; }).join(';'); }, wait: function () { return objsNow().map(function (o) { return o[0] + ',' + o[1]; }).join(';') !== base.pos; } },
      { sel: '[data-testid=obj-h-size]', title: 'Change its size', text: 'Drag the little square on its corner to make it bigger or smaller. (If the handles are gone, click the item first.)', start: function () { base.dims = objsNow().map(function (o) { return o.slice(3, 7).join(','); }).join(';'); }, wait: function () { return objsNow().map(function (o) { return o.slice(3, 7).join(','); }).join(';') !== base.dims; } },
      { sel: '[data-testid=obj-picked]', title: 'Its settings', text: 'The settings box has the rest: turn it, its length, depth and height, and the pin to use this one\u2019s size for new ones. The handles on the map turn (\u27f3) and flip (\u21cb) it too.' },
      { sel: '[data-testid=obj-sub-view]', optional: true, title: 'How items look', text: 'View: Top-down, Three-quarter or Oblique, and Detailed. The tray pictures change with it. Only your screen changes.' },
      { sel: '[data-testid=obj-h-del]', title: 'Remove it', text: 'Click the \u2715 (or press Delete) to remove it.', start: function () { base.cnt = objsNow().length; }, wait: function () { return objsNow().length < base.cnt; } }
    ] },
    'tray-world': { page: 'resolver', view: 'map', mode: 'build', tray: 'structures', name: 'Map: walls, terrain, lights and weather', steps: [
      { sel: '[data-testid=bt-tab-structures]', title: 'Walls', text: 'Click Structures, then Wall.', wait: '[data-testid=map-wall-wall]' },
      { sel: '[data-testid=map-board]', title: 'Draw a wall', text: 'Drag from one grid corner to another to draw a wall along the grid lines. Doors draw the same way; in Play, click a door to open or close it.', wait: function () { return count('[data-testid=map-wall]') > base.walls; } },
      { sel: '[data-testid=bt-tab-scene]', title: 'Scene', text: 'Click Scene, then By type.', wait: '[data-testid=bt-tab-terrain]' },
      { sel: '[data-testid=bt-tab-terrain]', title: 'Ground', text: 'Click Ground, then Difficult Terrain, and click or drag on the map to paint it. The mouse wheel sizes the brush.', wait: function () { return terrNow() > base.terr; } },
      { sel: '[data-testid=bt-tab-lights]', title: 'Lights', text: 'Click Lights, then Bright light, and click the map. Drag a light onto a token and it carries it.', wait: function () { return lightsNow() > base.lights; } },
      { sel: '[data-testid=bt-tab-weather]', title: 'Weather', text: 'Click Weather: light and heavy fog, painted on or over the whole map, and ways to clear it.', wait: '[data-testid=bt-tab-weather]' },
      { sel: '[data-testid=bt-tab-edit]', title: 'Clean up', text: 'Click Edit, then Select, and drag over what you made. Drag it onto Delete, or press Delete. (Drag it onto the Saved tab instead to keep it for any map.)', wait: function () { return count('[data-testid=map-wall]') <= base.walls && lightsNow() <= base.lights; } }
    ] }
  };
  var PART_ORDER = ['builder-upload', 'builder-build', 'sheet', 'map', 'map-build', 'tray-objects', 'tray-world'];
  var TRAY_OF = { 'tray-world': ['structures', 'terrain', 'lights', 'weather'] }; // a tutorial offered the first time any of these trays is opened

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
      { id: 'r-map-hand', sel: '[data-testid=map-brush]', text: 'You have something in hand. While you do, the scroll wheel changes its size instead of zooming. Press Escape to put it down.' },
      { id: 'r-phone', sel: '[data-testid=phone-modal]', text: 'Anyone with this QR code can play your characters, so do not post it anywhere public.' }
    ]
  };

  // A phone has its own layout: one panel at a time, so the map's tutorials are shorter and say what is there
  var PHONE = false; try { PHONE = window.matchMedia('(max-width: 640px)').matches; } catch (e) {}
  if (PHONE) {
    PARTS.map.steps = [
      { sel: '[data-testid=map-board]', title: 'The battle map', text: 'One finger moves the map, two fingers zoom it. Drag a token to move it, and tap a token to see what it is.' },
      { sel: '[data-testid=ph-edge-l]', title: 'Three panels', text: 'There is a thin handle on each edge of the screen. Tap or pull this one for the turn order, and the one on the right for information and the log. Anywhere but the map you can just swipe.' },
      { sel: '[data-testid=ph-plus]', optional: true, title: 'Put creatures down', text: 'The plus has every creature waiting to be placed. Pick one, then tap the square it goes on.' },
      { sel: '[data-testid=map-tool-ruler]', optional: true, title: 'Measure', text: 'Drag from one square to another to see how far it is.' },
      { sel: '[data-testid=map-mode-build]', optional: true, title: 'Build', text: 'Switch to Build to change the map.' }
    ];
    PARTS['map-build'].steps = [
      { sel: '[data-testid=ph-edge-l]', title: 'Build on a phone', text: 'The map, the tray and the settings are three panels in a ring. Tap this handle for the tray.', wait: function () { return !!find('[data-testid=bt-body]'); } },
      { sel: '[data-testid=bt-tab-scene]', title: 'Pick something', text: 'Pick an item in the tray. Props has the things you put down, Scene has walls, stairs, bridges, ground and lights.', wait: '.bt-tile' },
      { title: 'Change it, then place it', text: 'Swipe right for its settings, and swipe right again for the map. Tap the map to put it down.' }
    ];
    ['tray-objects', 'tray-world'].forEach(function (k) { delete PARTS[k]; });
  }

  // ---------------------------------------------------------------- helpers the steps use
  var base = { objects: 0, walls: 0, lights: 0, terr: 0 };
  function count(sel) { return document.querySelectorAll(sel).length; }
  function objsNow() { try { return (JSON.parse(localStorage.getItem('hba-map')) || {}).objects || []; } catch (e) { return []; } }
  function openTray(k) { if (document.querySelector('[data-testid=bt-tab-' + k + '].on')) return; (k === 'structures' ? ['bt-tab-' + k] : ['bt-tab-scene', 'bt-org-type', 'bt-tab-' + k]).forEach(function (id) { var b = document.querySelector('[data-testid=' + id + ']'); if (b && !b.classList.contains('on')) b.click(); }); } // Scene, By type, that tray
  function kindNow(k) { return objsNow().filter(function (o) { return o[2] === k; }); }
  function terrNow() { try { return Object.keys((JSON.parse(localStorage.getItem('hba-map')) || {}).terrain || {}).length; } catch (e) { return 0; } }
  function lightsNow() { try { return ((JSON.parse(localStorage.getItem('hba-map')) || {}).lights || []).length; } catch (e) { return 0; } }
  var loadedAt = null; function loadedChar() { var n = document.querySelector('input[placeholder="Character Name"]'); var v = n ? n.value : ''; if (loadedAt === null) loadedAt = v; return v !== loadedAt && v.trim() !== ''; }

  // ---------------------------------------------------------------- drawing
  var css = '.hbat-ring{position:fixed;z-index:2147483000;border:2px solid #4FC3F7;border-radius:8px;box-shadow:0 0 0 9999px rgba(10,16,24,.5),0 0 18px #4FC3F7;pointer-events:none;transition:all .2s}' +
    '.hbat-ring.hbat-open{box-shadow:0 0 18px #4FC3F7}' +
    '.hbat-card{position:fixed;z-index:2147483001;max-width:340px;background:#0B2030;color:#EDE4D3;border:1px solid #2B8FBF;border-radius:10px;padding:14px 16px;box-shadow:0 12px 36px rgba(0,0,0,.6);font:15px/1.45 "Crimson Text",Georgia,serif}' +
    '.hbat-card h4{margin:0 0 6px;font:700 14px "Cinzel",Georgia,serif;letter-spacing:.5px;color:#C9A84C}' +
    '.hbat-card .hbat-row{display:flex;gap:8px;justify-content:flex-end;align-items:center;margin-top:10px;flex-wrap:wrap}' +
    '.hbat-card button{font:600 12px "Cinzel",Georgia,serif;border-radius:6px;padding:6px 12px;cursor:pointer;border:1px solid #2B8FBF;background:transparent;color:#4FC3F7}' +
    '.hbat-card button.hbat-go{background:#2B8FBF;color:#1B2430}.hbat-card .hbat-n{margin-right:auto;font-size:12px;color:#9BAAB8}' +
    '.hbat-card .hbat-wait{font-size:12px;color:#9BAAB8;margin-top:6px;font-style:italic}' +
    '.hbat-tip{position:fixed;right:16px;bottom:16px;z-index:2147483001}' +
    '.hbat-pulse{outline:3px solid #D4A017 !important;outline-offset:2px;box-shadow:0 0 16px #D4A017 !important}' +
    '.hbat-menu{position:fixed;z-index:2147483002;background:#0F1923;border:1px solid #3A4A5C;border-radius:10px;padding:6px;width:300px;max-height:80vh;overflow-y:auto;box-shadow:0 18px 48px rgba(0,0,0,.6);font:14px Georgia,serif}' +
    '.hbat-menu button{display:block;width:100%;text-align:left;background:none;border:0;color:#EDE4D3;padding:7px 10px;border-radius:6px;cursor:pointer;font:inherit}' +
    '.hbat-menu button:hover{background:#22303F}.hbat-menu .hbat-mh{font:600 11px "Cinzel",serif;color:#C9A84C;letter-spacing:.06em;padding:6px 10px 2px}' +
    '.hbat-menu .hbat-done{color:#7f9; font-size:11px;margin-left:6px}.hbat-menu .hbat-reset{color:#F0A0A0;border-top:1px solid #2a3a4c;margin-top:4px}';
  function addCss(doc) { if (doc.getElementById('hbat-css')) return; var el = doc.createElement('style'); el.id = 'hbat-css'; el.textContent = css; (doc.head || doc.documentElement).appendChild(el); }
  addCss(document);
  var ring = null, card = null, tipEl = null, waitTimer = null, waitClick = null, pulsed = null;
  function clear() {
    [ring, card].forEach(function (e) { if (e && e.parentNode) e.parentNode.removeChild(e); }); ring = card = null;
    if (waitTimer) { clearInterval(waitTimer); waitTimer = null; } if (waitClick) { document.removeEventListener('click', waitClick, true); waitClick = null; }
    if (pulsed) { pulsed.classList.remove('hbat-pulse'); pulsed = null; }
  }
  function btn(label, cls, fn) { var b = document.createElement('button'); b.type = 'button'; b.textContent = label; if (cls) b.className = cls; b.addEventListener('click', fn); return b; }
  function makeCard(title, text, buttons, count, note) {
    var c = document.createElement('div'); c.className = 'hbat-card'; c.setAttribute('role', 'dialog'); c.setAttribute('data-testid', 'tutorial-card');
    if (title) { var h = document.createElement('h4'); h.textContent = title; c.appendChild(h); }
    var p = document.createElement('div'); p.textContent = text; c.appendChild(p);
    if (note) { var w = document.createElement('div'); w.className = 'hbat-wait'; w.textContent = note; c.appendChild(w); }
    var row = document.createElement('div'); row.className = 'hbat-row';
    if (count) { var n = document.createElement('span'); n.className = 'hbat-n'; n.textContent = count; row.appendChild(n); }
    buttons.forEach(function (b) { row.appendChild(b); }); c.appendChild(row); return c;
  }
  function visible(el) { if (!el || !el.getBoundingClientRect) return false; var r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; }
  function find(sel) { var list = Array.isArray(sel) ? sel : [sel]; for (var i = 0; i < list.length; i++) { var all = document.querySelectorAll(list[i]); for (var j = 0; j < all.length; j++) if (visible(all[j])) return all[j]; } return null; }
  function place(el, wide) {
    var r = el.getBoundingClientRect(), pad = 6, top = r.top - pad, left = r.left - pad, w = r.width + pad * 2, h = r.height + pad * 2;
    if (wide && el.parentElement) { var pr = el.parentElement.getBoundingClientRect(); left = pr.left; w = pr.width; top = pr.top - pad; h = pr.height + pad * 2; }
    if (ring) { ring.style.top = top + 'px'; ring.style.left = left + 'px'; ring.style.width = w + 'px'; ring.style.height = h + 'px'; }
    var cw = card.offsetWidth || 340, ch = card.offsetHeight || 150, vw = window.innerWidth, vh = window.innerHeight;
    var cy = top + h + 10 + ch < vh ? top + h + 10 : top - ch - 10 > 10 ? top - ch - 10 : Math.max(10, vh - ch - 10), cx = Math.min(Math.max(10, left), vw - cw - 10);
    if (cy < top + h && cy + ch > top && left < 360) cx = Math.min(vw - cw - 10, left + w + 12); // the card would sit on the thing: beside it instead
    card.style.top = cy + 'px'; card.style.left = cx + 'px';
  }
  function centre() { card.style.top = Math.max(10, (window.innerHeight - card.offsetHeight) / 2) + 'px'; card.style.left = Math.max(10, (window.innerWidth - card.offsetWidth) / 2) + 'px'; }

  // ---------------------------------------------------------------- one step, on this page
  // opts: {count, onNext, onBack, onEnd, endLabel, last}
  function showStep(s, opts) {
    clear(); if (s.start) try { s.start(); } catch (e) {} var el = s.sel ? find(s.sel) : null, waiting = !!s.wait;
    var buttons = [];
    if (opts.onBack) buttons.push(btn('Back', '', function () { clear(); opts.onBack(); }));
    buttons.push(btn(opts.endLabel || 'End', '', function () { clear(); opts.onEnd(); }));
    var go = function () { clear(); opts.onNext(); };
    buttons.push(btn(waiting ? 'Skip' : s.next || (opts.last ? 'Finish' : 'Next'), waiting ? '' : 'hbat-go', go));
    card = makeCard(s.title, s.text, buttons, opts.count, waiting ? 'Waiting for you to do it.' : '');
    document.body.appendChild(card);
    if (waiting) { // an interactive step: it moves on when you have done it
      var done = false, finish = function () { if (done) return; done = true; setTimeout(go, 450); };
      if (typeof s.wait === 'string') { waitClick = function (e) { var t = e.target && e.target.closest && e.target.closest(s.wait); if (t) finish(); }; document.addEventListener('click', waitClick, true); }
      else waitTimer = setInterval(function () { try { if (s.wait()) finish(); } catch (e) {} }, 400);
    }
    if (!el) { centre(); return; }
    ring = document.createElement('div'); ring.className = 'hbat-ring' + (waiting ? ' hbat-open' : ''); document.body.appendChild(ring); // waiting: no dark veil, so the page can be used
    try { el.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } catch (e) {}
    place(el, s.wide);
    var mine = card; // only while this step's card is up: an earlier step must not pull the ring back to its own thing
    var again = function () { if (card !== mine) return; if (!el.isConnected) { var now = find(s.sel); if (!now) return; el = now; } place(el, s.wide); };
    setTimeout(again, 300); if (waiting) { var follow = setInterval(function () { if (card !== mine) clearInterval(follow); else again(); }, 700); }
  }

  // run a list of steps on this page; only the steps whose thing is on screen (optional ones are skipped when it is not)
  function runSteps(list, label, done) {
    var shown = function (i) { var s = list[i]; return !s.optional || !s.sel || find(s.sel); };
    var go = function (i) {
      while (i < list.length && !shown(i)) i++;
      if (i >= list.length) { clear(); done(true); return; }
      var prev = i - 1; while (prev >= 0 && !shown(prev)) prev--;
      var last = true; for (var j = i + 1; j < list.length; j++) if (shown(j)) { last = false; break; }
      showStep(list[i], { count: label + ' · ' + (i + 1) + ' of ' + list.length, last: last, onNext: function () { go(i + 1); }, onBack: prev >= 0 ? function () { go(prev); } : null, onEnd: function () { done(false); } });
    };
    go(0);
  }

  // ---------------------------------------------------------------- the part tutorials (in a page)
  var running = null; // the part running here
  function partDone(id) { st = load(); st.parts[id] = 2; save(st); }
  function inView(p) { if (page !== p.page) return false; if (p.view === 'map') return !!find('[data-testid=map-board]'); if (p.view === 'sheet') return !find('[data-testid=map-board]') && !!find(['[data-tut=add-me]', '.combatant-card']); return true; }
  function prepare(p, then) { // a tutorial picked from the menu: get the page ready for it first (Build mode, the tray)
    var tries = 0, t = setInterval(function () {
      tries++;
      if (p.mode === 'build') { var b = document.querySelector('[data-testid=map-mode-build]'); if (b && !b.classList.contains('on')) b.click(); }
      if (p.tray) { if (p.tray === 'structures') { var stb = document.querySelector('[data-testid=bt-tab-structures]'); if (stb && !stb.classList.contains('on')) stb.click(); } else if (/^(terrain|lights|weather)$/.test(p.tray)) { var sc = document.querySelector('[data-testid=bt-tab-scene]'); if (sc && !sc.classList.contains('on')) sc.click(); var bt = document.querySelector('[data-testid=bt-org-type]'); if (bt && !bt.classList.contains('on')) bt.click(); }
        var tb = document.querySelector('[data-testid=bt-tab-' + p.tray + ']'); if (tb && !tb.classList.contains('on')) tb.click(); }
      var ok = inView(p) && (!p.tray || find('[data-testid=bt-grid-' + p.tray + ']'));
      if (ok || tries > 20) { clearInterval(t); then(); }
    }, 300);
  }
  function runPart(id, fromMenu) {
    var p = PARTS[id]; if (!p) return;
    var start = function () {
      running = id; st = load(); st.parts[id] = 1; save(st);
      base = { objects: count('[data-testid=map-object]'), walls: count('[data-testid=map-wall]'), lights: lightsNow(), terr: terrNow() }; loadedAt = null; loadedChar();
      runSteps(p.steps, p.name, function (finished) {
        running = null; partDone(id);
        if (finished && p.after === 'build') { // uploaded: offer the build tutorial too
          card = makeCard('Want to build one?', 'To build a character from scratch, I can walk you through that too.', [btn('Not now', '', clear), btn('Build tutorial', 'hbat-go', function () { clear(); runPart('builder-build', true); })]);
          document.body.appendChild(card); centre(); return;
        }
        if (finished) { card = makeCard('That’s it', 'Every other part has its own tutorial the first time you open it. Tutorial at the top lists them all.', [btn('Got it', 'hbat-go', clear)]); document.body.appendChild(card); centre(); setTimeout(function () { if (card && card.textContent.indexOf('That’s it') === 0) clear(); }, 8000); }
      });
    };
    if (fromMenu) prepare(p, start); else start();
  }
  function offerPart(id) { // the first time a part is opened
    var p = PARTS[id]; st = load(); st.parts[id] = 1; save(st); running = 'offer';
    card = makeCard(p.name, 'Want a short, hands-on tutorial for this? It takes about a minute.', [
      btn('Not now', '', function () { clear(); running = null; partDone(id); }),
      btn('Show me', 'hbat-go', function () { clear(); running = null; runPart(id); })]);
    card.setAttribute('data-testid', 'part-offer'); card.setAttribute('data-part', id); document.body.appendChild(card); centre();
  }
  function scanParts() {
    if (running || card || st.status === 'off' || st.status === 'new' || st.status === 'tour') return false;
    for (var i = 0; i < PART_ORDER.length; i++) {
      var id = PART_ORDER[i], p = PARTS[id]; if (!p || p.page !== page || st.parts[id] || /^builder-/.test(id)) continue;
      if (!inView(p)) continue;
      if (p.mode === 'build' && !find('[data-testid=map-mode-build].on')) continue;
      if (p.mode !== 'build' && p.view === 'map' && find('[data-testid=map-mode-build].on') && id === 'map') continue; // the overview is offered in Play
      if (p.tray && !(TRAY_OF[id] || [p.tray]).some(function (t) { return find('[data-testid=bt-grid-' + t + ']'); })) continue;
      if (id === 'map-build' || !p.tray || st.parts['map-build']) { offerPart(id); return true; }
    }
    return false;
  }

  // ---------------------------------------------------------------- tips
  function showTip(t) {
    st.tips[t.id] = 1; save(st);
    if (tipEl && tipEl.parentNode) tipEl.parentNode.removeChild(tipEl);
    tipEl = makeCard('Tip', t.text, [btn('Stop tips', '', function () { st = load(); st.tipsOff = true; save(st); tipEl.remove(); }), btn('Got it', 'hbat-go', function () { tipEl.remove(); })]);
    tipEl.classList.add('hbat-tip'); tipEl.setAttribute('data-testid', 'tutorial-tip'); tipEl.style.position = 'fixed'; tipEl.dataset.id = t.id;
    document.body.appendChild(tipEl);
    setTimeout(function () { if (tipEl && tipEl.isConnected && tipEl.dataset.id === t.id) tipEl.remove(); }, 20000);
  }
  function scanTips() {
    if (st.status === 'off' || st.status === 'new' || st.tipsOff || card || running) return;
    var list = TIPS[page] || [];
    for (var i = 0; i < list.length; i++) { var t = list[i]; if (!st.tips[t.id] && find(t.sel)) { showTip(t); return; } }
  }

  // ---------------------------------------------------------------- the page API (the Proving Grounds page drives the main tour and the menu through it)
  window.HBA_TUTORIAL = {
    page: page,
    step: function (s, opts) { showStep(s, opts); },
    has: function (sel) { return !!find(sel); },
    ready: function () { var r = document.getElementById('root'); return !!(r && r.children.length && window.innerWidth > 0); },
    clear: function () { clear(); },
    runPart: function (id) { clear(); running = null; runPart(id, true); },
    reset: function () { save(fresh()); clear(); running = null; },
    mapTour: function (mode) { this.runPart(mode === 'build' ? 'map-build' : 'map'); }
  };

  // ---------------------------------------------------------------- the Proving Grounds page: the main tour and the Tutorial menu
  if (TABS) {
    var frames = { builder: document.getElementById('builder'), resolver: document.getElementById('resolver'), packs: document.getElementById('packs') };
    var tabBtn = function (t) { return document.querySelector('.bar button[role=tab][data-tab="' + t + '"]'); };
    var api = function (f) { try { var w = frames[f].contentWindow; return w && w.HBA_TUTORIAL && w.document.readyState !== 'loading' ? w.HBA_TUTORIAL : null; } catch (e) { return null; } };
    var frameOf = function (tab) { return tab === 'map' ? 'resolver' : tab; };
    var ended = function () { st = load(); if (st.status === 'tour') st.status = 'tips'; save(st); clearAll(); };
    var clearAll = function () { clear(); Object.keys(frames).forEach(function (f) { var a = api(f); if (a) a.clear(); }); };
    var mainAt = function (i) {
      clearAll(); st = load(); st.status = 'tour'; st.main = i; save(st);
      if (i >= MAIN.length) { ended(); return; }
      var s = MAIN[i], n = 'Tour · ' + (i + 1) + ' of ' + MAIN.length, back = i > 0 ? function () { mainAt(MAIN[i - 1].tab ? Math.max(0, i - 2) : i - 1); } : null;
      if (s.tab) { // click the tab
        var b = tabBtn(s.tab);
        if (b && b.getAttribute('aria-selected') === 'true' && i > 0) { mainAt(i + 1); return; } // already there
        card = makeCard(s.title, s.text, [btn('End tour', '', ended), btn('Skip', '', function () { if (b) b.click(); mainAt(i + 1); })], n, 'Waiting for you to click it.');
        document.body.appendChild(card); if (b) { b.classList.add('hbat-pulse'); pulsed = b; var r = b.getBoundingClientRect(); card.style.top = (r.bottom + 12) + 'px'; card.style.left = Math.max(10, Math.min(window.innerWidth - card.offsetWidth - 10, r.left)) + 'px'; } else centre();
        var once = function () { b.removeEventListener('click', once); setTimeout(function () { mainAt(i + 1); }, 500); };
        if (b) b.addEventListener('click', once);
        return;
      }
      if (s.choose) { // upload or build
        card = makeCard('Upload or build?', 'Do you already have a character file to upload, or do you want to build a new character?', [
          btn('Later', '', ended),
          btn('Upload one', '', function () { finishMain(); whenReady('builder', function (a) { a.runPart('builder-upload'); }); }),
          btn('Build one', 'hbat-go', function () { finishMain(); whenReady('builder', function (a) { a.runPart('builder-build'); }); })], n);
        card.setAttribute('data-testid', 'tutorial-choose'); document.body.appendChild(card); centre(); return;
      }
      var tries = 0; (function wait() { // a step inside a tab's page: wait for the page and the thing
        var a = api(s.frame);
        if (!a || (!a.has(s.sel) && (!a.ready() || tries < 3) && tries < 20)) { tries++; setTimeout(wait, 400); return; } // the page is still loading: wait for it, then for the thing a moment
        if (!a.has(s.sel)) { mainAt(i + 1); return; } // not on this screen (a player sees no DM tools): skip it
        a.step(s, { count: n, onNext: function () { mainAt(i + 1); }, onBack: back, onEnd: ended, endLabel: 'End tour', last: false });
      })();
    };
    var finishMain = function () { st = load(); st.status = 'tips'; st.main = MAIN.length; save(st); clearAll(); };
    var whenReady = function (f, fn) { var tries = 0; (function w() { var a = api(f); if (a) { fn(a); return; } if (++tries < 30) setTimeout(w, 300); })(); };
    var welcome = function () {
      clearAll();
      card = makeCard('Welcome to the Proving Grounds', 'Take the tour: a quick look at each part of the Proving Grounds, then help making your first character. After that, each part offers its own short tutorial the first time you open it.', [
        btn('No tutorial', '', function () { st = load(); st.status = 'off'; save(st); clear(); }),
        btn('Just tips', '', function () { st = load(); st.status = 'tips'; save(st); clear(); }),
        btn('Take the tour', 'hbat-go', function () { mainAt(0); })]);
      card.setAttribute('data-testid', 'tutorial-welcome'); document.body.appendChild(card); centre();
    };
    // the Tutorial menu
    var menu = null;
    var closeMenu = function () { if (menu && menu.parentNode) menu.parentNode.removeChild(menu); menu = null; };
    var openMenu = function (anchor) {
      closeMenu(); st = load(); menu = document.createElement('div'); menu.className = 'hbat-menu'; menu.setAttribute('data-testid', 'tutorial-menu'); menu.setAttribute('role', 'menu');
      var head = function (t) { var h = document.createElement('div'); h.className = 'hbat-mh'; h.textContent = t; menu.appendChild(h); };
      var item = function (label, done, fn, tid) { var b = btn(label, '', function () { closeMenu(); fn(); }); b.setAttribute('role', 'menuitem'); if (tid) b.setAttribute('data-testid', tid); if (done) { var s = document.createElement('span'); s.className = 'hbat-done'; s.textContent = '✓'; b.appendChild(s); } menu.appendChild(b); };
      head('The tour'); item('The Proving Grounds tour', st.main >= MAIN.length, function () { mainAt(0); }, 'tut-main');
      head('Each part'); PART_ORDER.forEach(function (id) { var p = PARTS[id]; if (!p) return; item(p.name, st.parts[id] === 2, function () { var tab = p.page === 'builder' ? 'builder' : p.view === 'map' ? 'map' : 'resolver'; var b = tabBtn(tab); if (b) b.click(); clearAll(); whenReady(frameOf(tab), function (a) { a.runPart(id); }); }, 'tut-' + id); });
      var r = btn('Reset all tutorials', 'hbat-reset', function () { closeMenu(); if (!window.confirm('Reset every tutorial? The tour starts again, and each part offers its tutorial again the next time you open it.')) return; save(fresh()); clearAll(); welcome(); }); r.setAttribute('data-testid', 'tut-reset'); menu.appendChild(r);
      document.body.appendChild(menu); var ar = anchor.getBoundingClientRect(); menu.style.top = (ar.bottom + 8) + 'px'; menu.style.left = Math.max(10, Math.min(window.innerWidth - 310, ar.right - 300)) + 'px';
      setTimeout(function () { document.addEventListener('click', function off(e) { if (menu && !menu.contains(e.target)) { closeMenu(); document.removeEventListener('click', off, true); } }, true); }, 0);
    };
    var link = document.getElementById('tutorial-again');
    if (link) { link.title = 'Take the tour again, or any part’s tutorial'; link.addEventListener('click', function (e) { e.preventDefault(); e.stopImmediatePropagation(); if (menu) closeMenu(); else openMenu(link); }, true); }
    var startTop = function () {
      st = load();
      if (/[#&]room=/.test(location.hash) && st.status === 'new') { st.status = 'tips'; save(st); return; } // opened from an invite link: straight to the game
      if (st.status === 'new') { welcome(); return; }
      if (st.status === 'tour') mainAt(Math.min(st.main || 0, MAIN.length - 1));
    };
    setTimeout(startTop, 2500);
    return; // the Proving Grounds page has no tips or parts of its own
  }

  // ---------------------------------------------------------------- a page on its own (not inside the Proving Grounds): its part of the tour, then the rest
  function welcomeAlone() {
    clear();
    var mine = MAIN.filter(function (s) { return s.frame === page; });
    card = makeCard('Welcome to the Proving Grounds', 'Take a quick tour of this page? After that, each part offers its own short tutorial the first time you open it.', [
      btn('No tutorial', '', function () { st = load(); st.status = 'off'; save(st); clear(); }),
      btn('Just tips', '', function () { st = load(); st.status = 'tips'; save(st); clear(); }),
      btn('Take the tour', 'hbat-go', function () { st = load(); st.status = 'tour'; save(st); runSteps(mine, 'Tour', function () { st = load(); st.status = 'tips'; save(st); }); })]);
    card.setAttribute('data-testid', 'tutorial-welcome'); document.body.appendChild(card); centre();
  }

  // ---------------------------------------------------------------- start
  if (PACKS) return; // Content Packs only shows steps the main tour sends it
  function ready() { return window.innerWidth > 0 && document.body && document.getElementById('root') && document.getElementById('root').children.length > 0; }
  var started = false;
  function tick() {
    if (!ready()) return;
    st = load();
    if (!started) { started = true; if (!EMBEDDED && st.status === 'new') { welcomeAlone(); return; } }
    if (st.status === 'tour') return; // the main tour is running (from the Proving Grounds page)
    if (scanParts()) return;
    scanTips();
  }
  setInterval(tick, 1000);
  window.addEventListener('storage', function (e) { if (e.key === KEY) { st = load(); if (st.status === 'new' || st.status === 'off') { clear(); running = null; } } });
})();
