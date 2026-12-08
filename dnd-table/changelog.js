// The Proving Grounds: its version and what changed in each update (newest first). Shown by clicking the version number.
window.HBA_VERSION = '5.5';
window.HBA_CHANGELOG = [
  {v: '5.5', date: 'December 6, 2026', title: 'Trays, Ready to Play and light you can see', items: [
    'The map has trays along the bottom in Build: Structures, Terrain, Lights and Weather, each a row of picture boxes, with up to 4 rows and the controls centered just above the tabs.',
    'To place opens on its own when creatures need placing.',
    'Ready to Play: keep creatures and spell areas with a map for later, drag them out or click where they go, edit them, or send them to another map. Maps can be exported and imported as files.',
    'Add a creature (set the name players see, its picture and what players may see, including the stat block) and Add a spell, beside the Ready to Play box.',
    'Lights: bright light, dim light, darkness (ordinary or magical), sunlight, light spells and light objects; round, square or cone, sized by dragging; a fading glow in Play and an outline in Build; overlapping lights and darknesses do not stack; an optional lit-squares view.',
    'Light and darkness now decide who can see whom on attacks (Disadvantage when you cannot see your target, Advantage when it cannot see you), along with heavy fog.',
    'Perception and light: a Wisdom (Perception) check on the map shows its result for something in clear view and, with Disadvantage, for something Lightly Obscured (Dim Light, light fog, or Darkness seen with Darkvision). Heavily Obscured things cannot be found by sight.',
    'Hiding: a hidden creature keeps its Stealth total. A Perception check that meets it finds the creature, which stops being hidden, and the DM privately sees who missed it and enemies whose Passive Perception (-5 when Lightly Obscured) notices it anyway.',
    'Taking things out of Ready to Play: drag any row onto the map and it shows at full size under the pointer, held by the exact spot you grabbed it by, and lands where you let go. "Click where" shows the same full-size preview until you click.',
    'Edit tray (Build): Select, Copy, Delete, Turn (a quarter turn) and Mirror. Drag a selection onto a spot, or click it. Copied creatures are new creatures with full Hit Points and a number on their name; players\' characters and their summons and companions are never copied.',
    'Keyboard in Build: Ctrl+C and Ctrl+V copy and paste (the copy lands under the pointer), Delete removes the selection, Ctrl+drag drops a copy and leaves the original, Ctrl+Z undoes, Ctrl+Y or Ctrl+Shift+Z redoes.',
    'Undo and Redo buttons in the Build bar, for changes to the map and where creatures stand (a drag or a brush stroke is one step).',
    'A selection stays selected after it moves, and a drag from anywhere inside its area picks the whole thing up; a click outside lets go.',
    'Ready to Play keeps copies: dropping a creature, a light, a selection or a spell area on the box puts a copy in it and leaves the original on the map.',
    'Select tool (Build): click a thing to select it, Shift+click to add or take one away, or drag over empty map to select everything in that area (walls, doors, lights, spell areas, creatures, fog, darkness, difficult terrain). Drag the selection to move it all, snapped to the grid.',
    'Groups in Ready to Play: drag a selection onto the box, name it (a room, a building, a camp), and it is kept as one thing. Put it back where it was, or click where it goes; send it to another map\'s box.',
    'Fixed: a map set to Sunlight went back to Bright light when the session saved it.',
    'Ready to Play is one list of everything in the box (creatures, spell areas, lights and darkness), each row saying what it is, with a filter by kind. Drag anything from the map onto the box to put it away.',
    'Character window: the hands row now measures its spacing from the window border, so the space at both edges matches the space between the main hand, the off hand and the turn symbols.',
    'DM Controls: a Passive Perception button for hidden creatures that cycles through Search only (the default: only the Search action finds them), Seen by that creature only, and Ends hiding. Hover it for what each means.',
    'Truesight and Blindsight in range, and a Passive Perception notice when the DM allows it, cancel the Invisible condition\'s Advantage and Disadvantage against that creature, without ending the condition.',
    'Weather: light and heavy fog with how far creatures see through it, Cover the whole map, Clear all fog and Clear all weather; fog clears for each player out to the distance they can see.',
    'Cover from the map counts on attacks; Half and Three-Quarters Cover effects.',
    'Information and Combat Log share one panel under the dice; the Initiative panel folds to a round table that stretches into an oval for a crowd, with a turn timer and an End turn button.',
    'Character window: named for the character, two big hand squares, Action, Bonus Action and Interaction symbols, Temp HP, Active Effects, and skills that open all the way.',
    'Hotkeys ask which level to cast a spell at; multi-target spells show a box for each target; teleports pick the landing square first.',
    'Area spells that let the caster choose who is affected list everyone caught, with allies preselected.',
    'Windows can be dragged over the side panels; the map has 4 squares of room past every edge.',
    'A newer version of a character in the Character Builder is offered when you come back to the Combat Resolver.',
    'Name your session beside the session code; players on a phone can see the turn order as a list or a table.',
    'Saved maps remember who stands on them, and the DM\'s last maps open again in a new session.',
    'A Begin combat button under "Not in combat", on the round table and in the Initiative panel.',
    'Light by the 2024 rules: Sunlight as a map light level and a light, Sunlight Sensitivity gives Disadvantage on attacks in sunlight, and spells that need "a creature you can see" warn when the caster cannot see the target.',
    'Placed lights can last a set time (a round to 24 hours, or any number of minutes) and run out by themselves; light spells bring their own duration; Faerie Fire\'s light goes on everyone in its 20-foot Cube.']},
  {v: '5.4', date: 'December 5, 2026', title: 'Map windows', items: [
    'Hands window: what each creature holds, with pictures; click to use, swap weapons with each attack, pick things up from your items.',
    'Character window with HP, AC, speed, saves, ability checks and what is left of your turn.',
    'Hotkeys bar: number keys 1 to 9, confirm before use, use anyway with a warning.',
    'Summons window: find, drag, place all, group alike and attack together on the map.',
    'Initiative and Creature Info docked at the sides; warnings pop up for the player and the DM.',
    'Out-of-range targets offer the move to reach them; the DM picks the distance rule.']},
  {v: '5.3', date: 'December 4, 2026', title: 'The Map tab', items: [
    'The map gets its own tab in the Proving Grounds bar.',
    'The DM has Build and Play: Build for terrain, walls and doors, light, fog and map settings; Play for measuring and moving.',
    'Tokens without a picture show initials; windows resize from the corner.']},
  {v: '5.2', date: 'December 2, 2026', title: 'Spells on the map', items: [
    'Spell areas on the map with 8 textures over any color; teleport landing, push and pull.',
    'Select targets on the map; stat block spells and item spells work on the map.',
    'Tremorsense, sight conditions and item lights.']},
  {v: '5.1', date: 'December 1, 2026', title: 'Maps that remember, fog of war and light', items: [
    'Map library on the DM\'s computer, with two maps up at once and Send to map.',
    'Fog of war with walls, doors and locked doors; map light levels, light sources, carried lights and magical darkness; Darkvision, Blindsight, Truesight and Devil\'s Sight.',
    'Character Builder: any spellcasting progression (own slot tables, Warlock-style, Short Rest slots, third casters).',
    'The Mentalist in the built-in Homebrew Academy content.']},
  {v: '5.0', date: 'November 30, 2026', title: 'The battle map', items: [
    'A battle map in the Combat Resolver with square, diamond and hex grids, tokens and targeting on the map.',
    'Area templates (sphere, cylinder, cube, cone, line, emanation), token library, follow and rally.',
    'The built-in Homebrew Academy content: the Horizon Walker and The Undying.']},
  {v: '4.2', date: 'November 30, 2026', title: 'On the Academy website', items: [
    'The Proving Grounds moves onto thehomebrewacademy.com.',
    'SRD monster audit, content pack switches and patches, the DM\'s table version of packs.',
    'The Proving Grounds tutorial and tighter session security.']},
  {v: '4.1', date: 'Before November 30, 2026', title: 'Character Builder and Combat Resolver', items: [
    'The Character Builder and the live-synced Combat Resolver, with player codes, session codes and the full 2024 rules data.']}
];
