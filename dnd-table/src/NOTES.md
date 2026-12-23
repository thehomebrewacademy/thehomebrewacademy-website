# The Proving Grounds: open items and standing notes

Read this before editing anything in dnd-table. Every source file points here.
When something is finished, move it to changelog.js (the "What's new" list) and delete it here.
When something is deferred, add it here right away, with enough detail to pick it up cold.

## How Lincoln wants the work done

See HOW-WE-WORK.md in this folder: it has the full rules for how work is done, the legal policy, building, testing, publishing, how content is coded and the interface standards. Read it first. (Two rules here used to be different: there are no progress updates now, only a report when the work is finished; and every changed screen must be looked at on desktop and phone before reporting.)

- The lower-left box is called "Ready to Play." Don't rename it.
- Falling must be built with elevation: from heights (ledges, pits, pushed off) and from flying (knocked Prone, Speed 0, flying effect ends), 1d6 Bludgeoning per 10 feet to 20d6, Prone on landing, the water check halving it.

## Building

See HOW-WE-WORK.md, section 4.

## The order of work

1. Phase 1, batch 4 (done Dec 10 2026):
   - Invisibility features: your own token shown ghosted; allies see a faint last-known circle; a "Hide from party" option; a table rule for whether invisibility hides gear.
   - Map tutorials for Play and for Build.
   - The Information panel follows the DM's reveal settings (what players may see of each creature).
   - Homebrew Academy content pack: a full-swap rule toggle, and an uploads review with a toggle for each item.
2. Testing and effects sweep:
   - Fog and sight for each viewer.
   - As DM, use Add a spell to place every spell's effect (area or targets) with no slot and no Concentration. Use that to test each spell's targeting, area, effects, duration and Concentration.
   - Weapon attacks, including 10-foot reach.
3. Full rules audit (first pass done Dec 10 2026: see RULES-AUDIT.md for what is missing, and the suggested order): go through the Basic Rules, the Player's Handbook and the Dungeon Master's Guide and make sure every rule is handled somewhere. Make sure the rules for how content is added (content packs, uploads) put all D&D rules into practice accurately. (This is about the rules for adding content, not checking pack entries.) Anything left to the DM gets a simple toggle where possible, otherwise a note.
   - Rules batch (Dec 10 2026, done): Core Rules section (core-rules.js, made by make-core-rules.py; the Dungeon Master's Guide placement is a first pass, check it), Opportunity Attacks on the map, Instant Death, crits at 0 HP, Exhaustion 6, Prone/auto-crit by distance, ranged in close combat, one slot spell per turn, Surprise, improvised weapons, Long Rest limits. RULES_WIRED in resolver.html lists the rule ids the program plays; add an id there only when its code checks ruleOn(id).
   - Done Dec 10 2026: movement costs (crawl, swim, drag a grappled creature, squeeze, stand up, drop Prone), map hazards (Fire, Deep water, Underwater, No air in the Terrain tray: map.env), Burning, Suffocation (breath, Choking), food and water by the day, heights (c.elev) and falling, Knocking Out, underwater combat.
   - Done Dec 10 2026 (later): Rules section with choices, Common House Rules, shove-into-hazard ask, Feather Fall Reaction, Wild Shape forms (formSwap/formRevert, known forms, form pictures, gear), mounted combat.
   - Done too: Heroic Inspiration roll picker, Hero Points, custom checks, ability score Method dropdown, Spell Points, food and water on a Long Rest. Done Dec 10 (night): knock out switch, death saves as two choices, castConc pack rule, SRD section name, mount asks, falls ask the DM, carried creatures, height box, Wild Shape PB and ASI choice (scoreParts in character files), Initiative ties, cover by corners, Content Pack naming/patch-for/Patch Document, Feather Fall sight check. Hiding choices: listed for Lincoln, not built yet.
   - Earlier: Squeezing only changes movement cost so far (not its Disadvantage and Advantage). When elevation arrives in Phase 2, c.elev is the creature's height: build on it (falling already uses it).
   - Lincoln asked (Dec 10) about choice rules for debated rulings (Wild Shape gear, diagonals, etc.): offered choice switches in Core Rules; waiting for his answer.
4. Phase 2:
   - Fill the trays: Props and Scene are filled; Advanced props is still empty (see Map items).
   - Objects with AC and HP by material; debris (splinters, shards, rubble) as items.
   - Doors open or closed, with a separate Lock item picked with Thieves' Tools.
   - Large objects block light (medium ones don't).
   - Elevation.

## Deferred items

- Pick-up list in the Hands window: a second column when there are many items.
- Hide action: check that it requires being Heavily Obscured or behind Three-Quarters or Total Cover, and out of every enemy's line of sight. Warn if not, with a DM toggle for tables that allow it anyway.
- DM Controls may need separate pages for different kinds of controls (Lincoln, Dec 6 2026: "We can work that out later.").

## Map items

- Done Dec 15 2026: the first 51 redrawn from one kit, then 106 new ones (157 in all). How to make more: HOW-WE-WORK.md, section 14. Check them with src/check-items.py.
- Done: search by name, style or other words (the magnifying glass beside the sorting pill). Debris is now Miscellaneous. Scale details (the padlock beside the resize handle).
- Lincoln decided against a Place many tool: copying and pasting does it, and you choose the spacing.
- Next: a way for content creators to upload their own items into it, with the same styles and search words. Talk it through with Lincoln first (a picture, or a drawing made from the kit; how it keeps its shape when resized; whether it travels in a Content Pack).
- Done Dec 15 2026: the three-quarter view follows one rule for every item (the whole top, and a quarter of the height as the side), worked out in three dimensions for one-of-a-kind things (`OBJ_Q`). Fancy and royal pieces are ornate (HOW-WE-WORK.md, 14.4b and 14.4c).
- Done Dec 15 2026: scattered coins fade at the edges and join into one pile (`OBJ_FADE`, HOW-WE-WORK.md 14.4d). Fallen leaves, tall grass, flowers, rubble and bones fade and join the same way (done).
- Done: Nature items are in Scene only (By type: Nature; By biome: a Nature section in each). The Props search still finds them.
- Done: cover from items goes by how much of the target is hidden (`OBJ_SOLID`, `objHides`): half, three quarters or all of it. Height counts, so Small, crouching and Prone creatures get more (`CRE_TALL`, `standsTall`).
- Done: the **Design** button (Style, Material, Primary and Secondary color) at the top right of an item's panel; see HOW-WE-WORK 14.4f. Open: in the Detailed view, an item made of another material is now tinted part by part, without that material's surface texture.
- Tags: when packs can add map items, a pack can also add tags to items that are already here (Lincoln asked for this), and its items can use new tags such as elven or dwarven. Add it to the Content Pack AI instructions then.
- Workbench, Work table and Goods shelf are families by trade (212 in the Props tray, 334 counting every choice).
- Trades: 25 workplaces, and all 37 SRD tools as three families (Tools, Game set, Instrument). They have their own Workshop room under By room, after Shop (Lincoln said yes); the sets of tools are in both.
- Props are filled out (219 in the tray, 283 counting every style, sign and tool; Nature 41, 58 counting trees), with a Shop room. Mines were left for a pack Lincoln puts up later (Mine room, rails, ore piles, support beams, pickaxes); only the mine cart is in. Advanced props are still empty: the hidden trapdoor, levers, pressure plates, traps and portals need their settings agreed with him first.
- Styles: by quality only (crude, plain, fancy, royal), decided by Lincoln. All seven sets are complete. Arcane, holy and unholy are for packs he puts up later that people download; the drawings so far are in `src/style-samples.jsx` (not on the site), from two photos of thrones he sent for holy and unholy. They need items in packs first (see the next line). Worn is built (see HOW-WE-WORK).
- Next, to go over with Lincoln: people uploading their own items in a Content Pack. He wants both: a drawing in their own style, or a picture given to their AI with a guide that redraws it in ours. Either way the item says its Primary and Secondary parts, size, height, material, category, rooms or biomes, style and cover. The Content Pack AI instructions and checkPack() change with it.
- Decided: items people upload go where their maker puts them (category, rooms, biomes); any with no place go in a section called Custom.
- Wanted, with elevation: several floors (four stories, say) over each other on one map. Each person sees the floor they are on. Floors share the outer walls where the building goes straight up, and everything outside on the ground is the same spot whatever floor you are on. Stairs, ladders and hatches then lead to the same spot one floor up or down. Stairs are then one thing through both floors, with no other end to put down, and a choice to show all of them or only a 5-foot part. From an upper floor, the ground outside looks a little smaller, drawn in toward the building, and a bit faded. It moves in behind the walls at half the rate of the 3/4 view: 1/8 of a square for every 5 feet up, so half a square for every 20 feet. So what stands right against the building goes partly, then fully, out of sight (a 5-foot square against the wall is gone at 40 feet up). Walls block the view of the ground from upstairs: a player sees out only through a window or an opening near their creature. The shrink is centered on where that creature stands, so right at a window or an edge it looks straight down there, and the ground draws in toward that spot. The same goes for any height: cliffs, towers, balconies, roofs, flying. Not settled: what the DM sees (suggested: everything, centered on the creature that is picked). With fog of war, each floor and the outside keep the three states: never seen is dark, seen before shows faded as it was when last seen, seen now shows as it is. Nothing that has changed there since (a creature coming or going, a door, a moved item, a light) shows until someone can see it again, such as from the window right above it. (Built for today's one-floor maps; each floor and the outside need their own memory.) Seen before is only slightly faded. Decided: no haze at any height. Whatever can be seen right now is at full strength, however far down; whatever was seen before and can't be seen now is about 25% dimmer, at any distance; the ground below gets no other fade, only the shrink toward the building. The harder part is the sight lines: today's are flat (walls and creatures on one level), and floors need height in them (a window's sill and top, an edge, a stairwell, how far back you stand). Do that first, with tests, then the drawing.
- Decided (Dec 18 2026, replacing the earlier plan): a hidden trapdoor is the ordinary hatch with a Hidden setting (a DC to spot it). A trap is whatever the DM sets up with a trigger; Advanced props may gather ready-made kinds of traps in one place.
- Mines and other niche rooms, and theme styles, are Lincoln's own add-ons for later (like DLC): not work left for us.
- Advanced props is still empty.
- Done: in a window 701 to 1250 px wide, the tab bar starts where the row above it starts, clear of the settings panel. The search opens in the pill's exact place; the magnifying glass becomes an X, and the X, Escape, or picking a category closes it and clears it (a click elsewhere on the row does not, so it is never closed by accident). Below about 980 px the categories still take three lines.

## Decided Dec 18 2026 (Lincoln said do these; build in this order)

1. **Structures gets its own tray tab**, right after Props: Edit, Props, Structures, Advanced props, Scene, Saved. Scene keeps Ground, Nature, Lights, Weather.
2. **Hide eye on everything placed**: props, structure items (stairs, ladders, hatches, bridges), tokens, doors and windows (secret doors look like plain wall), lights, hazards and marked ground, spell areas. Give Lincoln the full list in the report.
   - Spot: the top-right corner of the picked thing (across from the red X). Closed eye when visible to players; open eye, in color, when hidden. Hover says what it does.
   - Hidden things are found **both** ways: a Find DC set with the eye (Passive Perception meeting it when it comes into view, or the Search action: Wisdom (Perception) or Intelligence (Investigation)), and the DM can reveal it to everyone at any time. A player who finds it alone sees it with an "Only you can see this" badge; the DM sees who found it.
   - Anything a player can't see, they can't click or interact with.
   - A hidden trapdoor is just the Hatch with the eye on.
3. **Locks**: a locked door, chest or other item has a Lock DC (15 to start, the 2024 Thieves' Tools DC) in its settings. Right-click menu (the same menu that opens, closes and locks): **Unlock**, for a creature next to it with Thieves' Tools: a Dexterity check using Thieves' Tools (proficiency in the tools adds the bonus). No separate Lock item.
4. **Objects block light and sight** the same way they give cover: what gives Total Cover from a spot blocks sight and light from it.
5. **Material means something**: it changes the look (its surface in the Detailed view), the standard DCs (Break DC; a DC the DM typed in stays), the debris it breaks into, and its weight. (Lincoln thought weight might change size category; by the rules an object's size goes by its dimensions, so tell him that.) Suggested to him, not decided: wood, cloth, paper and rope burn; glass and ice let sight through.
6. **Floors**: the elevation plan in Map items above. The DM's floor picker is a column of floor buttons up the **left edge of the map**, like an elevator panel. Players see their creature's floor. Sight lines with height come first, with tests.
7. **Smart outline** (Phase 5), agreed after a mock-up: a "Trace the picture" tile in the Structures tray after Erase walls, shown only when the map has a picture. It follows the long, thick, dark strokes along the grid and makes them real walls; a gap in a wall with a door symbol becomes a door. If the walls aren't dark (caves, textures), the DM clicks one wall first and it looks for that color. Then, optionally, the DM clicks a symbol, picks what item it is, and it finds the matching ones and can make them items. Nothing is kept until Keep; everything can be undone and edited like drawn walls.

Progress (Dec 18): 1, 3, 4 and 5 done. 4: `objSightBlocks`, `rectCut` (solid items 6 ft or taller, `SIGHT_TALL`). 3: `onPickLock` (MapView prop, rolls in the parent with `rollTest`), "Unlock it (Thieves' Tools)" in the right-click menu (`objMenu`), door Lock DC in `map.locks`, item Open DC `dco`. 5: `MAT_TEX` (Detailed view surface, only when the material differs from the item's own), `MAT_BREAK` (Break DC placeholder), `MAT_LB` and `objWeight` (shown in the DM's hover label), debris kinds by material (`shards`, `scrap`). 2 done for items and structure items (`hd` Find DC and `fd` finders in the item's options; `seesObj`, `EyeIcon`, `obj-h-hide`, `obj-hid-row`, Search in `rollTest`) and for doors and windows (`map.hid` keyed by `wallKey`, `seesWall`, "Hide it" in the DM's door menu). Still to do for 2: lights, tokens, ground and hazards, spell areas (zones already have a DM-only `hidden`), each with the eye and a Find DC; settle with Lincoln where the eye goes for things that are painted (ground) rather than picked. Then 6 (floors) and 7 (Trace the picture), each a large job: start each in a fresh session from these notes. Lincoln also said: if Trace the picture gets the walls wrong, the DM can say no and show it a wall instead (the other way). The local Playwright tests that click through the tray are out of date with other sessions' work (they failed the same way before these changes); test_sightobj, test_hideeye and test_secretdoor are new.

Dec 18, later: the hide eye is open while visible and closed while hidden (door menu: the eye only, no words). Ground textures (`GND_N`, `groundBits`, `GroundDefs`, patterns 'gnd-' on the map and 'gsw-' in the tray). Quicksand looks like sand except in Build. Underwater is not offered any more: with heights, water depth against the ground and a creature's height decides underwater (Lincoln). Lincoln asked what remembered areas (seen before, not in view now) should look like; answer given, waiting on his pick.

Dec 18, evening: fog of war memory done (remembered places blurred, `map-fog-blur`; last-seen dotted outlines, `fogLastRef`, kept per device under the seen key + ':last'). Tint optional: the Tint box in the Ground tray (new marks; `map.envPlain`), Ground tints in map Settings (`map.envNoTint`). Magical darkness is the Darkness tile in the Lights tray with its Magical box. Waiting on Lincoln: which animated look to build (sample video sent: fire as ember cracks / glowing coals / low flames; wind streaks that curl into a swirl and fade, in the wind's direction; water ripples; ice sheen sweeping; haze; quicksand swirls in Build). He also wants Vegetables and Flowers each as one item with the kinds as options (Vegetable patch, Pumpkins and Flowers exist today); the number of kinds is to settle.

Dec 18, night (agreed with Lincoln by voice, to build next, in this order unless he says otherwise):
- Done: Fire A (ember cracks breathing, sparks) and the other moving ground patterns; Strong Wind streaks on the map with 8 directions (`windDir` in the travel/weather state, `wind-dirs` in the Weather tray).
- Water: DONE (Dec 19): `map.wdepth` per square, darker with depth, Depth field with 2.5 ft arrows; Shallow water is its own layer `map.wet` over the ground. (Was: deep water is its own Water ground with a depth setting, darker the deeper; shallow water and puddles are an overlay that lets the ground under it show (less the deeper it is). With no ground painted under it, it is just water.
- Nature: Flowers, Vegetables and a Potted plant as props, each one item with its kinds as a choice (five kinds each: e.g. roses, tulips, sunflowers, lilies, wildflowers; cabbages, carrots, pumpkins, potatoes, beans); Flower beds and Crop rows as paintable ground (rows follow the paint direction).
- Weather: more kinds (rain and heavy rain, snow and blizzard, sandstorm, thunderstorm with lightning; Strong Wind, Extreme Heat and Cold exist), each a switch with a strength, animated on the map, with their rules effects. Weather can also be painted in one spot as a zone.
- Gather (proposed, not yet approved: he asked what else could be harvested): a Gather setting any prop can have (what item and how many, free / an action / a check or tool, optional regrowth over Pass Time; no ownership settings, the DM handles that). Players right-click the prop and choose Gather.
- Scene list he asked for (not yet picked): portcullis, gate and archway, arrow slits, railings and balconies, ramps, drawbridge, rope bridge, pit in the floor, murder holes, cliff edges and ledges, flowing rivers and streams, waterfalls, lava, fog patches. Curtains go in Decor. More structures offered by voice: fences and palisades (just "Fences", any material as a setting; the same for gates and walls), battlements (Half Cover), cell bars and grates, double doors and sliding stone doors, natural cave walls, roofs that hide what is under them until someone goes inside, lifts and pulleys, scaffolding, docks and piers. Parametric props (archway: opening width, pillar thickness, arch shape, rise) with sliders and presets; Content Packs list an item's settings (name, range, default).
- Quicksand: done. Hidden by default with a map-wide Find DC (`map.qsDC`, set in the Ground tray options with Quicksand in hand); found cells in `map.hid['g:x,y']`. Any Find DC can be X (`DC_X` = 99, `DcInput`): nobody finds it by Perception or Search; the DM decides.

Not now: the isometric view (a later phase).

## Decided Dec 15 2026

- Tray sorting: the By type switch is a sliding pill in its own color at the start of the category row; that row's left, right and bottom edges never move. Props and Advanced props: By type or By room. Scene: By type or By biome.
- Travel and weather are one shared state (`outd`, cleaned by `cleanLand`): {trip, wx, heatH}. A fight pauses travel. The weather is one set of switches, shown in DM Controls and in the Weather tray.
- NPC spell lists: only Adventurers (made with a class) keep to a class list.
- Readied actions: whoever controls the creature lets its action go.

## Waiting on Lincoln (Dec 15 2026)

- Phone and desktop sheet: a simple and an extended view the player can switch between, to see more at once. Lincoln will give a sample companion character sheet as the model; wait for it before designing.
- NPCs: one made without a class is a stat block; one made with a class gets a short character sheet (not fully detailed). Same sample sheet. He will also upload his PHB house rules.
- An isometric view of the map as an extra view beside top-down, now that the map items are fixed.

## Requested, not yet scheduled (ask Lincoln where it goes in the order)

- Done Dec 7 2026: Select tool, Edit tray (copy, delete, turn, mirror), undo/redo, keyboard keys (listed by the ⌨ on the tray bar; add new keys there), Ready to Play keeps copies, full-size preview out of the box, Saved tray.
- Done Dec 7 2026: lights drag straight from the Lights tray (and Light objects) onto the map or Ready to Play, with the tile's settings or the ones set up first. When Phase 2 objects, doors, traps and triggers arrive, make their tray tiles draggable the same way (startCarry with kind 'newlight' is the model) and let them go in Ready to Play and the Saved tray.
- Done Dec 11 2026: battlefield setup, Reposition (right-click a token), off-grid partial moves, hiding choices, Stance on the sheet, Wild Shape rules and items (My Settings tab), reaction slot picker, Concentration ask, Knock out next/all, height box on the left with "height follows elevation", patches override with annotated Source document.
- Waiting on Lincoln: where Unarmed Strike options go (damage, grapple, shove). Grapple and Shove are already their own actions.
- Ready to Play must take every kind of map thing: creatures, spell areas and lights now; walls, doors, objects, traps and triggers when they exist.

## DM-discretion rules (toggles) and rulings

- House rules with mechanics come from Content Packs as rules entries with a "toggle" id the Combat Resolver knows (today only fullSwap, in academy-pack.js). A new mechanical house rule needs code for its id; the rules audit should list which DMG/PHB optional rules deserve one.
- Full Swap: on with The Homebrew Academy content (switched in the builder's uploads review); off means the 2024 two-step swap. The DM's packs decide for the table (meta fswap).

- Passive Perception and hidden creatures (DM Controls, under Encumbrance): one button that cycles through three choices.
  - Search only (the default, Treantmonk's reading): only the Search action finds a hidden creature.
  - Seen by that creature only: an enemy whose Passive Perception meets the Stealth total sees the hider; the hider stays hidden from everyone else.
  - Ends hiding: an enemy whose Passive Perception meets the Stealth total finds the hider.
- The Invisible condition is never removed because someone can see the creature (See Invisibility, Truesight, Blindsight, a passive notice). Only its Advantage and Disadvantage stop against that viewer. Hiding ends only by the four things the Hide action lists: a sound louder than a whisper, an enemy finds you, an attack roll, or a spell with a Verbal component.

## Dec 21 2026 requests (Lincoln, in this order: all of this, then weather, then elevation, then trace the picture)
- Doors, windows, arrow slits, murder holes are things ADDED to walls (not walls). Two doors placed side by side become a double door (the second turns the other way by default). Many placements should have such defaults with a way to override when placing.
- Gates work like doors: single or double. Archways and gates get more options under Design (opening width, pillar thickness, arch shape).
- Roofs: rooms get highlighted and a roof put over them; click to add or remove; or drag a box to roof any area at the walls' height (can reach past the walls). Roof types; soffits on or off with their length, per section; options carry over until changed; material (shingles of several kinds, thatch...). A roof only hides what is under it from above (it blocks line of sight like a ceiling), never from someone under it.
- "From this scene" must follow the scene open in the tray, not the map (a map mixes scenes). Add a creature gets preset tags: the tray's scene, plus a second tag (to settle), plus typing to search.
- Items can be picked up: one or two free hands; small items can go into the inventory.
- Climbing onto crates (higher ground) is a trope: settle the rule for what can be climbed and stood on.
- Fix: Bluebells showing as Violets on a map with no scene; raised flower beds side by side should join.
- Hide eye: NOT for lights (it would defeat their purpose). Others still to do.
- Floors: placing a floor asks its elevation; the next floor up starts higher than that; walls are built on it.
- Gathering is approved (see the Gather plan above).
- DONE Dec 21: "Stand on it" (sturdy items: built in, or at least 2.5 ft across and wood/stone/metal; Design setting yes/no overrides).
- Add a creature tags (decided): scene (from the tray), type, Challenge Rating, size, source, legendary; plus typing to search.
- Picking up (decided): one free hand up to 5 lb. per point of Strength, two hands up to carrying capacity (Str x 15 lb.), heavier only pushed or dragged; small items into the inventory. Whatever is in hand can be used as an improvised weapon, swung or thrown (2024: 1d4, thrown 20/60), each with a custom option for different damage.
- Doors (decided): two doors placed side by side become a double door (the second faces the other way). Override: a Flip button in the item panel next to Turn, and the F key while the see-through door follows the pointer. A door placed apart and dragged next to another keeps the way it faces (the double-door default only happens when placing).
- Roofs (decided): Roof tile in Structures; rooms light up on hover, click roofs one, or drag a box (can reach past walls); options: roof type, material (wooden shingles, slate, clay tiles, thatch), soffits on/off and length; each section keeps its own settings, new ones start with the last choices. Windows moved away leave plain wall.
- Advanced props (Lincoln, Dec 21, approved list: switches, traps, magic, moving parts). Triggers are a setting of a trap. Linking flow: place a lever, click a door, it asks "Should this lever control the door's lock state?". Set a trap's trigger to Lever and after placing the trap a lever follows the cursor to place. Gatherable: a mode where "the next item you click is gatherable", then type what it gives (with autofill). Cranes, several kinds; one spans between two walls (click one wall, then the other side) with controls mounted on a wall or free-standing, always linked to the crane.
- Decided Dec 21: "Make gatherable" button in the Props tray's options row (next item clicked becomes gatherable; a box asks what it gives, with autofill). Trap triggers: all of these: step on a space (pressure plate with a weight in pounds), cross a line, lever/button/pull chain, open or close something, pick up or move an item, enter an area (can be limited to kinds of creatures), touch or use an item, light or noise, breaking something, time (rounds), another trap, the DM's button; plus Custom (for a spoken word, the DM checks it). The DM also gets "Trigger" in a trap's right-click menu.
- DONE Dec 21 (published): Add a creature tags (scene from the tray when Build is on a scene, type, CR, size, source, legendary); raised beds join; Underwater in SCENE_BIOMES; Gathering (Make gatherable in Props options panel, gather box, right-click Gather, check via rollTest, goes to sheet.items; Content Pack line). Bluebells/Violets was not a bug.
- DONE Dec 21: door hinges, double doors, Flip button + F key, arrow slits (wall kind 5), gates single/double + styles, archway shape/pillars.
- DONE Dec 21: murder holes, Pick it up (item menu, hands by Strength), Custom damage for improvised weapons (c.impDmg).
- STILL TO BUILD from Dec 21 list: roofs (tool as decided); floors asking their elevation; hide eye for tokens, painted ground, hazards, spell areas (not lights). Then weather, elevation, trace the picture; then triggers/traps/advanced props phase.
- Decided Dec 21: the creature right-click menu should look like the item menu (same single-window style). Walls in angled views: style and thickness still being decided (never see-through; a creature next to a wall is drawn over it).

- DONE Dec 21: repeat-don't-stretch rule coded (shelves, drawers, scaffold decks, crate stacks, battlement merlons). Bunk beds add a bunk about every 4.4 ft.
- DONE Dec 21: walls black, seen by players, height (default 10, min 5) with faces in angled and side views; fence rails round-repeat.
- DONE Dec 21: roofs (Roof tile, room highlight, click/drag, type, material, soffits, height from walls; players under a roof see inside; DM sees them at half). Creature menu has the name header like the item menu, with a DM hide eye (c.dmHid). Spell areas/hazards: eye button beside the gear (z.hidden).
- ASKED Dec 21: where the hide eye goes for painted ground (proposed: an eye toggle in the options panel while painting, so what you paint next is hidden). Floors asking their elevation waits for elevation (after weather).
- DONE Dec 21 (evening): hire payment pledges on each player's creature (hirePl), suggested even share; NPC player menu (Talk/Influence, Read them, Give, Offer gold, inn room/meal at 2024 prices, commission, repair, companion); roles innkeeper/artisan/adventurer; npc.life/coin/hasMagic; trade window two columns, limited stock and coin, Haggle (Persuasion vs max(15, Int), 10%, once per merchant); Unknown items three-way (normal/type/hidden); creature sheet restyle; phone Log dice panel removed; roofs show through where players can see.
- Floor switcher: Lincoln said on the RIGHT side of the map, only when a map has more than one floor (earlier note said left edge). Build with floors (elevation).
- Companions Ember Hound and Nib vs the wolves: set differently on purpose to test on-your-turn, right after, and own initiative. Leave them.
- DONE Dec 21 (night): map toolbox (top left, R/A/P/D/G, Alt+click ping, Shift+D, Esc), map settings in three sections, legend chip (Play), easter eggs (see HOW-WE-WORK Secrets), per-character pack versions (packUse in the character file; reloadHere keeps a just-switched version; new characters at a table start with the DM's versions; differences listed), pack downtime activities ('downtime' section).
- WITH ELEVATION: when a new floor or structure is built, choose which floor it is (buildings at different elevations, different floor levels). Floor switcher on the right of the map when a map has more than one floor.
- Pen: each person picks Instant (default) or Fade 5 s and a color (localStorage hba-pen); lines shared live while drawn (live: 1). No DM slider, no pen eraser (Lincoln). DM Marker (M): map.marks, permanent, Eraser + Erase all. Tool options pop out right of the toolbox (tb-pop). Pings shared (map.ping / c.ping). Key hints: keyHint 15 s, tb-keys button.
- DONE Dec 22: Ball of light tool (L, lampShape rays, local only, drawn under fog). Pen: no thickness, no arrow (Lincoln).
- DONE Dec 22: range ring (hold, drag, wheel 5 ft), DM fog brush (map.rev 1/-1, Hide is dark even if explored), DM spot notes (map.spots), lamp only blocked by known walls/items.
- DONE Dec 22 (weather): gusts (LAND.gust {die,on}, gustNow rolled each round by the DM, wxOn wind only on gusts), Rain light/heavy (rainLight) with drawing, Snow light/heavy (snowLight), snow cover (open ground; under roofs 5 ft from open edge, +5 ft salted with wind; walls keep it out), snow on item tops and roofs. Weather order so far: wind, rain, snow; next: the rest of the list (thunderstorm, blizzard?, fog, sandstorm, hail, extreme heat/cold) to go through with Lincoln.
- DONE Dec 22 (weather 2): Lightning tile (LAND.bolt {die,on,rolls,dc,n,d,fire,tall,metal,top,flash,blind,blindPct,blindDc}; boltNow {id,t,at,flash} drawn on every screen), flameOut (rain: candles; heavy rain or Strong Wind: open flames; outside only), snow drifts and wind shadows, Snow cover switch (snowBare), rain and snow together. ASKED, not built: Thunder (own switch, rolled like lightning, Con save vs Deafened: who it affects?), DM 'strike here' button (confirm).
- DONE Dec 22 (weather 3): Thunder tile (LAND.thunder {with,die,on,dc,ft,n,d,out}; walls kind 0 block it, doors/windows pass), Strike here (tool 'bolt', onBoltAt -> strikeAt), flash range blindFt (walls and closed doors block). Storm logic is stormDo/stormRound/strikeAt in the App. Hail DONE (LAND.hailDie, hailCells, damage applied in the new-round code). Next weather to go through: fog, sandstorm, extreme heat, extreme cold.
- DONE Dec 22 (weather 4): Sandstorm (LAND.sand {vis,hit,n,d,blind,blindDc}; sandAC = AC minus Dex part; items roll vs objAC and lose hp; patchMapA so several map changes in one round build on each other). Weather left to go through: fog (and the existing extreme heat / cold).
- DONE Dec 22: fog heights (map.fogLo, map.fogHi; sightCells fogOk checks the sight line's height). Agreed on voice, NOT built yet: Light tile (sky sunny/partly/overcast, time of day slider, place the sun) + shadows from each item's side-view silhouette, width squeezed by sun direction, every view. Existing shadows: map.sun 8 directions ('Light comes from' in Props).
- DONE Dec 22: Light tile (LAND.sky {sky,hr,az}; lightAt sets map.light; sunEl/shadowLen) and ObjShadow (the 'obl' drawing measured with getBBox, blacked out by #hba-silh, matrix laid away from the sun, width = footprint across the shadow). Wall shadows are polygons. Old fixed drop shadows (map.sun) are off while Light is on. Open: tie the time to the DM world tracker clock? (asked). DONE: Sleet (LAND.sleet {rounds,r}; ice in map.env; weights 1..2 across the rounds); lightning color (LAND.boltCol); shadow drawing turned to the sun's side. Was: Sleet (rain with icy bits; exposed squares freeze an exact share each round, weighted toward the end, about double at the end, next to ice first; rounds or Already iced; 2024 slippery ice: Difficult Terrain, DC 10 Dex (Acrobatics) or Prone; fire melts it).
- DONE Dec 22: Light Link to Time (sky.link, worldHr/onWorldHr from the Trackers clock), day length (sky.len reg/long/short, DAY_LEN), sun strength (sky.int 25-150%).
- DONE Dec 22: heat haze (map-heat), cold frost/crystals/breath (map-cold), Acid rain (LAND.acidDie, acidItems), adamantine immune to storms (sand, acid). Wild magic storm dropped (the surge table is not SRD).
- DONE Dec 22: haggling reworked (npc.ask {pct, roll} per player; DM sets npc.deal % in NPC settings; npc.buyPct default 50; trade window totals). Merchant coin 100 days of lifestyle: Lincoln OK. Still asking: a 'looks like' box for Looks-normal unknown items; hide eye switch while painting ground.
- DONE Dec 23: give 'Looks like' box (it.looks, unidLabel), inventory rarity letter column (.item-row.rar, item-rar). Asked next: hide eye switch while painting ground.
- DONE Dec 23: pack version differences pop up for the player on joining (HBA_PACKS.tableDiffs) and the DM gets a log note. Hide switch for painted ground: skipped (Lincoln indifferent). Asked next: Unknown switch on the same line as its checkbox.
- DONE Dec 23: Features rework: ASI levels inside Feats, Ledger ASI once, Thieves' Cant language option (mechanics.js), illegal Weapon Mastery marked, item option slots (grantedBy item) moved to Inventory 'Item Choices'. Discussed next, NOT approved yet: item storage (click a container or the ground: put an item there; wagons/vehicles count as both).
- DONE Dec 23: item storage (map.drops by square, container o[9].inv, CONTAINER_KEYS, stow window, invMove in App). AGREED, to build next: loot (lootable toggle per creature item; player asks to loot, DM adds items with the add-item box and Ready to Play, running total, check mark; players then see and take), throwing items lands them as an icon (fragile ones break; sturdy take damage only if the DM says), DM 'Change properties' in Play (HP, AC...), picking up uses the free object interaction then Utilize; if the DM rules it takes an action the player un-ticks the interaction and ticks the action.
- DONE Dec 23: DM Add items (stow op 'add'), hand/toss (stow op 'pass', passItem, prompt 'passask', check q.pass), Unconscious drops held items (effect in App, DM screen). Still to build (agreed): loot, thrown items landing (improvised throw), DM Change properties in Play, pickup action economy.
- DONE Dec 23: haggling DM switch (npc.noHaggle), 'again' log, no DM present (dmHere: the DM's device in aim/scr-<dm>) = one try with the suggested answer. AGREED, still to do: every DM question gets a suggested answer that happens on its own with no DM present (for solo play); split the 5.5 changelog by theme into versions up to 5.9; loot; thrown items landing; Change properties; pickup action economy.

## Road to version 6.0 (Lincoln, Dec 23 2026)
1. Elevation and floors (started Dec 23 2026; see Elevation progress below).
2. The two-step sweep: first update every older feature to the current rules (2024, SRD 5.2.1), one system at a time; then check everything that was updated for new bugs.
3. Then version 6.0 goes live (set window.HBA_VERSION to '6.0' and start a 6.0 section in changelog.js).
- DM defaults (Lincoln, Dec 23 2026), built during the sweep: everything that asks the DM gets a recommended answer, used when no DM is present. It is the standard, strict reading of the rules. Where a ruling is arguable, the players can change it in settings. The goal: encounters people load and play themselves without a DM.
- The sweep also makes every feature organized, easy to follow and built on the same design philosophy.

### Elevation progress
- Decided Dec 23 (Lincoln): **what makes a floor.** Build walls, and the surface on top of them is the next floor (in a cave: walls, solid rock, and the surface on top). Otherwise the DM sets floor heights by hand ("this height starts floor two, this height starts floor three"), for things like a spiraling cave.
- BUILT Dec 23: sight lines with height. `sightBlocker` (walls, windows, open doors, tall items, roofs), `sightCells(..., tgt)` asks about one creature at its own height, `creSight` in MapView, `sightOf(c).of(x)`, heights in `coverFrom` and `objHides`. Checked: 60 random ground-level maps give the same sight and cover as before.
- READY BUT OFF: `map.openTop`. Off (every map today), a wall goes up to a ceiling and stops every line. On, a wall stops lines only up to its height (`wallH`), so flyers and giants see over it and a 5 ft wall gives cover by how much it hides. Nothing in the program turns it on yet. ASKED: what is above a wall when there is no roof or floor on it?
- Not yet: light still spreads flat. Distances between creatures (`gapCells`, `GAP_FT`) are flat too: range should count height. Then floors, then the drawing (the ground drawing in, the floor switcher).
- Found for the sweep: arrow slits and closed windows give Total Cover today; by the 2024 rules an arrow slit is Three-Quarters Cover.
