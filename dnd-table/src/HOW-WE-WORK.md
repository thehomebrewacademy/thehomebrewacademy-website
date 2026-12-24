# The Proving Grounds: how the work is done

Read this whole file before changing anything in dnd-table. Then read `NOTES.md` beside it (open items and deferred work) and the newest entries in `changelog.js` (what was done most recently). This file says how the work is done; NOTES.md says what is left to do. **`HOW-IT-WORKS.md`** says how the whole program fits together, how every setting of anything new is worked out from rules, what happens with no DM, and holds the numbered fix list. Read it before asking Lincoln, and update it with every change.

The Proving Grounds is Lincoln's D&D 5.5e (2024 rules) table program for The Homebrew Academy, live at https://thehomebrewacademy.com/dnd-table/. Lincoln is the owner, a DM and a homebrew designer. Much of what he sends comes by voice, so read for meaning, not exact words.

---

## 1. How Lincoln wants the work done

These are firm. Breaking them has cost his trust before.

- **When he says to do something, do it all the way:** build it, test it, look at it, publish it (git push), then report in detail what was done so he can ask for changes.
- **When he only asks about something, answer it. Do not build it.** "What do you think about X?", "Should X...?", "Is there a way to...?" are questions. "Make X", "Fix X", "Let's do X", "Yes" to your proposal are go-aheads.
- **Ask about anything unclear, however slight.** Ask one question at a time, in plain words, and wait. Never guess on his behalf. If several things need asking, ask the most important first.
- **Look at every screen you changed before reporting it done.** Take screenshots on desktop (about 1467 to 1500 px wide) and on a phone (390 x 844), open them, and check them yourself: nothing repeated, nothing overlapping, nothing running off an edge, nothing wrapping that should fit on one line, headings not touching, text sizes by importance. Passing tests are not enough. Tests check that a button exists; they do not check that the page looks right. He has called out careless, unchecked layouts more than once.
- **If you find an obvious layout mistake while checking (text off the page, overlap, a box outside its margin), fix it** rather than only reporting it.
- **Screen changes are talked through first** (Dec 15 2026): anything that adds a button or changes what people see, describe it to him and wait. A fix that only works behind the scenes can just be made.
- **Change only what he asked for.** Don't expand scope on your own. If you notice something else worth doing, mention it and ask.
- **No progress updates.** Don't narrate what you are about to do. Report finished work only. One report at the end of a multi-part request is fine.
- **Keep the change document up to date (Lincoln, Dec 23 2026).** "The Proving Grounds: what has changed", (Lincoln has the link). When a batch is finished, add it at the top as a new batch (Part, What changed), with the fix list codes it settles, and take what was built out of "Agreed, not built yet". `changelog.js` is still updated too.
- **Send snapshots of finished work** (screenshots) with the report, especially for anything visual. Stitch several phone screens side by side into one image.
- **Never use em dashes.** Not in code text, labels, notes, changelog entries or messages. Use a comma, colon, period or parentheses instead.
- **Use 2024 Player's Handbook rules and terms** and check them, never older conventions: Bonus Action, Reaction, Short Rest, Long Rest, Advantage, Disadvantage, D20 Test, Temporary Hit Points, Origin Feat, species (never race), Heroic Inspiration. Spell levels are written "Level 3 Evocation", never "3rd-level".
- **Balance:** when judging a class, subclass or feature, consider all three pillars of play (combat, exploration, social), not just combat power.
- **Don't ask what his channel is about.**
- **The work is never "done."** The version number is 5.5 (it matches D&D 5.5). He was asked whether to start 5.6 and has not answered: don't change it unless he says.
- **Voice promises count.** If a voice reply said "I'll add that" and he agreed, it is a request. Only his own lines are requests, though, not the suggestions made to him.
- **Name no assistant.** Nothing in this repository (code, comments, notes, file names, commit messages, commit authors) names a tool or assistant used to make it. Commit as The Homebrew Academy. (The Content Pack prompt may say "an AI assistant": that is a feature for users.)

### Report format

Short paragraphs or bullets grouped by what changed (Character sheet, Map, Builder...). Say exactly what moved where and what it is called now, quote any new labels exactly, and say what you did not do or what needs his answer. End with at most one question.

---

## 2. Legal policy (keep exactly)

- The program ships only **SRD 5.2.1** content (CC BY 4.0). The SRD notice lives in `legal.js` and file headers. Add no extra Wizards of the Coast attribution beyond what is already there.
- Rules from the Player's Handbook, Dungeon Master's Guide and Monster Manual that are not in the SRD stay **locked, with no book text**, until the user confirms they own that book (an honor system in `legal.js`).
- Descriptions of rules in our own words are our own summaries, never copied book text.
- The Content Pack AI instructions must make the AI **refuse to convert content the person does not own** (Step 0 of the prompt).
- Avoid copyrighted D&D names (characters, settings, product names) in shipped content.
- Planned Patreon gating will only ever cover map features, never rules or content.

---

## 3. Files

Everything lives in `dnd-table/` of the repo `thehomebrewacademy/thehomebrewacademy-website` (GitHub Pages, branch main, domain thehomebrewacademy.com).

| File | What it is |
|---|---|
| `index.html` | The Proving Grounds page: four tabs (Character Builder, Combat Resolver, Map, Content Packs). Edited directly. |
| `src/builder.html` | Source of the Character Builder, including the Content Pack AI prompt (`<script type="text/plain" id="pack-prompt">`), the Patch Guide, and `checkPack()`. |
| `src/resolver.html` | Source of the Combat Resolver **and** the Map (one page, about 2 MB). |
| `builder.html`, `resolver.html` | Built pages. **Never edit these by hand**; they are generated from `src/`. |
| `src/build.js` | The build script. |
| `src/NOTES.md` | Open items, deferred work, rulings. |
| `src/HOW-IT-WORKS.md` | How the program works, by section, how to add anything, and the fix list (codes such as PROP-1, marked FIX in the code). To be joined to the Content Pack instructions. |
| `src/RULES-AUDIT.md` | The rules audit: what is handled and what is missing. |
| `src/make-core-rules.py` | Makes `core-rules.js`. |
| `changelog.js` | Version and "What's new" list (shown by clicking the version number). |
| `tutorial.js` | The main tour and each part's tutorial. |
| `wheel.js` | The number wheel for number boxes on a phone. It reads `min`, `max` and `step` from the box, so give every number box sensible ones; `data-sign` shows a + (modifiers). |
| `glossary.js` | SRD Rules Glossary. |
| `core-rules.js` | Core Rules with on/off switches. |
| `rules.js`, `mechanics.js` | Rules data and the mechanics for built-in options (abilities in Content Pack format). |
| `spells.js`, `items.js`, `equipment.js`, `monsters.js`, `monster-spells.js` | SRD data, written in the same format a Content Pack uses. |
| `academy-pack.js` | The Homebrew Academy's own built-in pack (`HBA_ACADEMY_PACKS`). **All Homebrew Academy content goes into this one pack** unless Lincoln says otherwise. |
| `packs.js` | Content Pack storage, switches and patches, shared by both pages. |
| `legal.js` | Legal notices and owned-book unlocks. |
| `firebase-config.js`, `database.rules.json` | Live sync (Firebase Realtime Database). |

---

## 4. Building

Edit only `src/`. Then build:

```
cp dnd-table/src/build.js dnd-table/build.js     # it reads src/ next to itself
cd dnd-table && npm i @babel/standalone            # once
node build.js resolver.html                        # about 70 s
node build.js builder.html                         # a few seconds
node build.js                                      # both
```

Don't commit the copied `dnd-table/build.js` or `node_modules`. The build compiles the JSX once with Babel so browsers don't compile it on every load. The pages use React 18 UMD from a CDN.

`changelog.js`, `index.html`, `tutorial.js`, `glossary.js`, `packs.js` and the other data files are plain scripts: edit them directly, no build. Check `changelog.js` still loads after editing:

```
node -e "global.window={};require('./dnd-table/changelog.js')"
```

---

## 5. Testing

Tests are Playwright (Python) scripts that open the built pages from a local server. They are not stored in this repo, so a new session may need to set them up:

- Serve the repo root over HTTP (any static server on port 8765, e.g. `python3 -m http.server 8765` from the repo root), so pages are at `http://127.0.0.1:8765/dnd-table/resolver.html`.
- Route CDN requests (React, ReactDOM, Firebase) to local copies from `npm i react@18 react-dom@18 firebase`, and stub Firebase when a test doesn't need sync.
- Before loading, set `localStorage['hba-tutorial'] = '{"status":"off"}'` so the tutorial doesn't cover the page.
- Load a character by setting files on `input[type=file][accept*=json]` in the Combat Resolver, then "Roll for me" and "Add to Combat". Character files are made by the Character Builder's export.
- **Run `node src/check-rules.js` before every publish.** It checks that every rule has a route, that everything named is in the program, and that every choice in the rules text is a choice in the program. Then try the menus themselves: for every class, compare what each list offers with what the rules allow, starting from the rules and not from the code. (Origin feats were missing from the level 4 feat list because the code was only compared with itself.)
- Each test prints `PASS ...` / `FAIL ...` lines and `ALL OK` at the end; watch page errors (`pageerror`, console errors) too.
- Elements carry `data-testid` attributes. When you add a control, give it one.

Rules:

- **Test what you changed** after each change. Run the **whole suite only when Lincoln says the open issues are settled**, or before a big publish.
- After a change, update any test that checked the old layout, and say so in the report.
- **Then look at the screenshots yourself** (section 1). Desktop and phone, every screen you touched.
- If the local server dies, tests time out on "navigating... waiting until load". Restart it.

---

## 6. Publishing

```
cd <repo root>
git add -A dnd-table
git commit -m "Short plain summary of the change"
git push origin HEAD:main     # if rejected: git fetch origin && git rebase origin/main && push again
```

Every published change gets an entry in `changelog.js` in the same commit:

- Entries are plain sentences for players and DMs: what they will notice, where it is, what it is called. No code words, no em dashes. Escape apostrophes (`\'`) inside the single-quoted strings.
- New entries go at the top of the current version's `items` list (newest first). The current section is version `'5.9'`, titled "Items, trading and haggling" (5.6 to 5.9 were split out of 5.5 by date on Dec 23 2026). Start a new version for each new phase or theme (6.0 goes live after elevation and floors and the two-step rules sweep: see the Road to version 6.0 in NOTES.md), and set `window.HBA_VERSION` to match.
- When something listed in `src/NOTES.md` is finished, delete it there.

---

## 7. The Content Pack AI instructions (keep in step with the program)

The Content Packs tab offers a prompt file that people give to an AI with their homebrew or a book they own; the AI returns a JSON Content Pack that the builder loads. The prompt is `<script type="text/plain" id="pack-prompt">` in `src/builder.html`, with the Patch Guide just above it and the checker `checkPack()` further down.

**What it holds:** only how things are coded and how they are interacted with, written as specifically as possible so that everything is coded the same way by anyone's AI. It never lists specific features, items or content (Lincoln, Dec 18 2026).

**It also explains the whole program (Lincoln, Dec 23 2026; this replaces "a moved button needs nothing there").** The part "THE PROGRAM, PLACE BY PLACE" says what every feature is, the rule it follows and where its buttons are, summarized, so that anything about the program can be worked out from it. **Read it before asking Lincoln a question**, and look there first for something like the new thing ("look at how doors operate"). Every change to the program, a moved button included, updates that part in the same commit. `test_guide.py` (outside the repo) compares it with the toolbox, the trays, the weather and the material numbers.

**Every change gets this check (Lincoln, Dec 20 2026):** for every change to the program, without exception, decide whether it should update the Content Pack instructions, and say in the report which way you decided. Ask it this way (Dec 23 2026): does this present a new rule that could change how things are coded in the future, or set a ruling for future cases? If so, update them. **Every decision gets a written rule** (Lincoln, Dec 23 2026), not only object settings: every aspect, in the instructions, so two people's AIs always code the same thing the same way. Some decisions take several rules together; write each one down.

**When to update it:** only when a change sets a **new standard for how content is coded**: new information content can carry, something that applies to new content, or a more consistent way to encode something. Then update the prompt and `checkPack()` in the same change. Do **not** add a new code for every program change (moving a button or restyling the sheet needs no code, only a line in the place-by-place part). The list of known rule switches in the prompt must match the Combat Resolver's.

What the prompt must keep doing:

- Step 0: ask whether the user owns the content; refuse if not.
- Identify each feature by what its text says (tests T1 to T10: pool, list, versions, chosen word, always on, chosen when gained, companion, used, creature, makes a thing, text only), never by its name.
- Give the same file for the same book every time: names copied exactly, one printed entry = one entry, book order, rules text word for word, nothing invented, formulas never worked out, unsure things left as text and listed for the user.
- Code to how the program already plays the game (turns, targets, rolls, cover, light, hiding, movement, height, reactions, Concentration, hands, forms, rests), never re-code it as text. Anything new goes in `requests`.

---

## 8. How content is coded

The full, authoritative format is the Content Pack prompt (section 7). Built-in data (`spells.js`, `items.js`, `mechanics.js`, `academy-pack.js`) uses the **same format**, so new built-in content is written exactly as a pack entry. A summary:

**Pack file:** `{"format": "homebrew-academy-content", "version": 1, "name", "author", "classes", "subclasses", "species", "backgrounds", "feats", "spells", "items", "abilities", "monsters", "rules"}`. Names are keys; an entry with a built-in name replaces it.

**Items** (prompt section "SPELLS AND ITEMS"). Work through every magic item in this order:
1. The item: `name`, `rarity`, `type` (written exactly in one of the prompt's forms, which decides where it shows up, e.g. `"Armor (plate)"`, `"Weapon (any sword)"`, `"Wondrous Item"`), `attunement`, `description` (full text), and `bonus` for a flat +1/+2/+3. A "+1, +2 or +3" item is three items.
2. What it does all the time: one ability with only `statics`, `"grantedBy": {"type": "item", "name": ...}`.
3. Charges: one ability with only `resource`, named exactly as the item (`max`, `recharge` such as `"dawn"`, `regain` dice).
4. Each spell it casts: an ability with `castSpell` (`spell`, `level`, `maxLevel`, `perLevel` charges).
5. Anything else it does: an activated ability.
- A multi-kind item (any armor, any weapon) asks which kind in a drop-down **when added**, not when equipped.
- Other item slots (tattoos, runes) are defined once in `slotTypes`; items name their `slot`.
- Created things: physical ones are items (`creates` with `"kind": "item"`, `count`, `spoil`, `use`); lights, wards and the like are effects, not items.
- In the Combat Resolver, actions that come from items (`fromItem` / `item` fields) are used from the **Inventory** tab only, never listed on Main.
- Unidentified items: a player can be given a magic item shown completely unknown or with only its type known, and identifies it by the rules (Short Rest with it, a check, or a spell). Lincoln sees this as a key selling point; don't break it.

**Spells:** the spell entry plus a `record` with every field (activation, range, area, targets, the main kind `k`: attack / save / auto / heal / apply / info, damage, on-hit / on-fail / on-success / on-use conditions and effects, duration, upcasting, `again`, `movable`, `summon`, `timing` for every effect). Effects use only the prompt's EFFECT KEYS; anything else is a `note`. Light-making spells get `light`. Every spell gets a `summary` of at most 100 characters. Every spell and feature follows one protocol, "as if programmed into a video game": cast (slot or Ritual), cost, target, choice, resolve, apply every statistic change, one clock for active effects.

**Abilities:** everything a character activates or has always on (prompt section "ABILITIES"). Pools are one `resource` spent with `pool` and `cost`. Long abilities get a `summary` of at most 160 characters for the printed sheet.

Keys added since the first version of this guide (all in the prompt and `checkPack()`): the effect keys `skillAdv` and `skillDis` (a list of skills an effect gives Advantage or Disadvantage on, for spells and abilities alike); the static `skillAdvantage`; the static `jumpFor: [feet, cost]` (once on each of its turns it can jump that far for that much movement). When you add a key, add it in all three places at once: the prompt's key list, `checkPack()`'s list of known keys, and the code that reads it.

**Monsters and NPCs:** prompt section "MONSTERS AND NPCS". Stat blocks can also be edited in play (section 11). An NPC made without a class is a stat block, and its spells may come from outside any class list (a generic mage or priest). An NPC made with a class (an Adventurer) keeps to that class's spell list and will get a short character sheet, not a fully detailed one (waiting on Lincoln's sample sheet).

**Table rules:** a rule in a pack gets its own switch; `"toggle": "<id>"` connects it to a behavior the program already has. A new mechanical house rule needs code for its id. In `resolver.html`, `RULES_WIRED` lists the rule ids the program plays and `ruleOn(id)` checks them; add an id to `RULES_WIRED` only when code checks it. Anything the rules leave to the DM gets a simple switch where possible, otherwise a note.

**Map things** (in `resolver.html`):
- Props: the first set is in `OBJ_KINDS` and `OBJ_DIMS`; every newer item is a row in `OBJ_NEW` and is made the way section 14 says. `OBJ_MATS` (material: name, AC, color), `MAT_COLORS` (12 sensible colors per material), `OBJ_PAINT` (its parts and colors), `OBJ_TAGS` (search tags). Objects get AC by material and HP by size (fragile or resilient), per the 2024 object rules. Large objects block light; medium ones don't. Any item may have more than one state (barrel intact or broken, door open or closed); containers can hold items, creatures and triggers.
- Lights: `LIGHT_BOXES`, `LIGHT_OBJECTS` (2024 PHB radii).
- Trays: `BUILD_TRAYS` (Edit, Props, Advanced props, Scene, Saved) and `SCENE_TRAYS` (Structures, Ground, Lights, Weather). Trays are tabs, one open at a time, never stacked.
- Tray tiles drag straight onto the map or into Ready to Play; `startCarry` with kind `'newlight'` is the model for new draggable kinds.
- **Before drawing any new item, read "Drawing map items" (section 14).**
- Terrain (water, rubble, webs, fire, ice) is an Effect drawn as an area, not an item. Traps are triggers.
- The map box of prepared things is called **"Ready to Play"**. Never rename it. It must take every kind of map thing.
- Create (Build) mode edits stay hidden from players until the DM saves or leaves the mode.

**Map items in Content Packs (decided, not built; talk it through with Lincoln before building):**
- People can add their own map items in a pack, two ways: a drawing in their own style, or a picture given to their AI with a guide that redraws it in our style (section 14).
- Either way, each item says: its Primary and Secondary parts, size, height, material, category, rooms or biomes, style, search words and how much cover it gives (the same facts as an `OBJ_NEW` row plus `OBJ_PAINT` and `OBJ_SOLID`).
- An uploaded item goes where its maker puts it; one with no place goes in a section called **Custom**.
- A pack can also add tags to items already here (`OBJ_TAGS`), and its items can bring new tags (elven, dwarven).
- When this is built, the Content Pack prompt and `checkPack()` change with it (section 7).

**Hidden things and traps (Lincoln, Dec 18 2026):** a hidden trapdoor is not its own item. It is the ordinary hatch with a Hidden setting (a DC to spot it). A trap is whatever the DM sets up with a trigger on any item; Advanced props may gather ready-made kinds of traps (fire, spears and so on) in one place. Advanced props (levers, pressure plates, ready-made traps, portals, which will use the same links as stairs, 14.4i) are still empty: settle each one's settings with Lincoln first.

**Lincoln's own add-ons (like DLC):** niche rooms and sets (a mine, for example) and theme styles (arcane, holy, unholy) are his to make later as downloadable packs. Don't build them or list them as work left. Drafts of the themes are in `src/style-samples.jsx`, not on the site.

**Rulings the code follows** (decided by Lincoln; don't change them without asking):
- Jumping follows the 2024 rules as written: any 10 feet moved right before the jump counts as the run-up, with no straight line needed.
- Influence: the 2024 DCs win where versions differ, expanded with the 2014 ones. The DM sees three DCs with the recommended one highlighted; attitude is set by hand.
- Travel and weather are one shared state (`outd`, cleaned by `cleanLand`: `{trip, wx, heatH}`). A fight pauses travel. The weather is one set of switches, shown in DM Controls and in the Weather tray.
- Readied actions: whoever controls the creature lets the action go, by hand (Release).

---

## 9. Interface standards

General:

- **Hover tells more** (Lincoln, Dec 23 2026): pointing at most things gives new information (the reason, the rule, the numbers), never just the same words again. Use it to save room: show a short word, a switch or a small picture, and put the rest in the hover. A phone has no hover, so nothing a player must know may be only there. Tool options are as compact as they can be.
- **Fold-out sub-menus wherever possible.** Sections fold; folded they take one line with just their name (example: "▸ Common actions", nothing after it).
- **Map layout:** tools that change the map itself sit around the outside; the more "right now" something is, the closer to the center it goes.
- Anything the rules say you can't do is **greyed out but still usable**: it says why and asks to do it anyway; going ahead logs a red error banner in the combat log.
- **Combat log:** only things that affect another creature or spend a resource go in it.
- Prompts (a Reaction you can use, a save to roll, something that happened to you) are **centered pop-ups** with plain buttons. Reactions pop up only when an enemy or DM source triggers them.
- Question boxes are real choices with plain buttons (e.g. "Just the next one / All of them / Cancel"), not yes/no riddles.
- Colors: effects on you green, what you concentrate on purple; initiative outlines blue (yours), green (ally), red (hostile), yellow (neutral), black (defeated).
- Lists keep one consistent order everywhere (armor by light, medium, heavy, then AC).
- Labels are plain words a player would use. Don't capitalize ordinary words in small pills (languages, tools).

### Character sheet (Combat Resolver, `renderPaper`)

- **Text size follows importance.** Names of attacks and spells large; descriptions smaller; languages, tools and sources smallest. Skill text is the smallest reading text.
- **Never repeat the character's name and class.** The title shows it once. The sticky line under the banner (`.pp-mini`) holds Heroic Inspiration.
- **HP:** a heart with current HP, a small "of max" outside it; Temporary HP is a circle on the right, partly behind the heart. Hit Dice are plain text ("5/5 d6"), not dice shapes.
- **Hotkeys bar** across the sheet's top, opens on hover, with "Keep open"; the 9 slots spread across the full width.
- **Tabs in one row.** When they don't fit they share the row and shorten their names like browser tabs ("Inv...", "Jou..."), with the full name on hover. Never scroll or wrap them.
- **Limited uses are pips** (up to 6); more than 6 shows a number. Pips are clickable to spend or restore (no −/+ buttons). The main place a feature is listed shows pips; lists elsewhere may say "2/2". A pool's options sit on one line with a ▸ for each description. A pool feature like Second Wind: its name is the button, all on one line. When a pool is being spent, the target bar shows its pips with the one being spent blinking.
- **Attacks:** one line each. Columns Name, Range, To Hit, Damage. Range reads "5 ft." or "20/60 ft.". Long names are shortened (`shortAtk`): "Improvised (M/T/R)", "Shove (push 5 ft.)"; full name on hover. Headings never wrap or touch.
- **Action rows:** at most two lines until opened. Features open short (first sentence) with a ▸; the source is small gray text, no colored level pills.
- **Active box** (conditions and effects) sits below the ability scores and HP; folded it shows conditions and effects with Concentration on the right in the accent color; opened it groups Conditions, On you, Yours, On others (hover says who). Its placement icons (▭ full width, ◨ beside the skills) are remembered. Defenses are not in Active.
- Item actions live in Inventory; Main holds attacks, actions, features and (on desktop) spells.
- Journal tab (Build mode in the builder, before Inventory) holds personality, appearance, backstory and note pages; entries are editable on the sheet. Trackers live in the left panel's Characters tab, with a notification choice (Not at all / In the combat log / With a pop-up / Pop-up and log).

### Phone (sheet at ≤ 640 px; Order / Sheet / Log pane tabs at ≤ 900 px)

Phone changes must not change the desktop layout.

- Order down the page: title (a long name drops the species), Heroic Inspiration, tabs, HP with an AC box and "🛡 Defenses" beside it, Proficiency / Speed / Initiative, Skills (folded), passive scores with a "👁 Senses" button, then attacks, actions (Common actions folded to one line), features.
- The header is one line (`head-min`), the rest behind `☰ Menu`. No name strip, Actions heading, Resources chips or Active Effects panel around the sheet. Hotkeys is a button in the header: the first 6 slots in one row (9 on desktop). Grapple, Shove and Improvised fold into "Other attacks". "Do something" also takes minutes and hours.
- Ability scores and saves fold. Money shows folded as "💰 On hand: X GP".
- Tabs: Main, Spells, Inventory, Journal, Companions. Features and traits (and Homebrew to check, DM only) open from buttons on Main with "← Back to Main".
- A dice button floats at the bottom right (`dice-fab`): d4 to d100, a modifier, typed dice ("2d6+3"), last roll.
- Check at 390 x 844 every time.

---

### What a player remembers under fog of war

- `seenMem` holds what each square, item, door and spell area looked like when last seen (kept with `seenStore` on that device). Draw anything new on the map through it: live where `sight.seen` has the square, remembered elsewhere (`asSeen`, `oldObjs`, `oldDoors`, `memo.z`). Never draw live things in a place a player can't see.
- A token slides for longer on a longer move (`glides` holds each one's last spot and time). Anything that travels with a token needs the same `slide` transition.
- Lights glow only where a player can see. A player can't click an item or a door they can't see.

### Phone panels and the controller (Combat Resolver, 640 px and under)

- `phRing` is `'play'` (turn order, sheet or map, log) or `'build'` (tray, map, settings). `phGo(-1)` is a swipe right, `phGo(1)` a swipe left, and the panels go round. The map itself does not take swipes: the handles `.ph-edge` work on every screen. New panels or pop-ups that need sideways dragging go in the `busy` list there, or scroll sideways themselves.
- `MapView` gets `phone` and `phPage`. On a phone nothing floats over the map but the one-row bar (`ph-bar`), the plus button and the dice (Play only). Not every feature has to be on a phone.
- Two screens of the same player in one session: `aim/scr-<player>` in the session holds who is open (`dev`), who controls (`ctl`), what is in hand (`hand`), Play or Build (`mode`), the map shown (`slot`), the creature clicked (`info`) and Undo (`cmd`). It is under `aim` because the database rules allow it there.
- `iAmCtl`: this screen controls. `iAmMap`: it shows only the map. If the controller closes, the controls come back on the other by themselves.
- Anything new the DM can hold or pick in the tray must be added to `inHandNow` and to `put` beside it, or the other screen will not know of it. Those hooks sit above the map's early exit (no map yet), as every hook there must.

## 10. Builder standards

- Feats, spells and options are picked from drop-downs, never typed. Selecting a feat asks for its choices right there.
- Skills from every source are reconciled: only skills actually available are offered. Multiclass skill picks belong in Skills & Saves.
- Customization beyond the rules is allowed and marked in red (added: red outline; removed: red letters). Customize Origin is always available.
- The builder is a static sheet: rests happen only in the Combat Resolver.
- Hit Points: "Max" is the highest possible; "Total" is what the character has; the resolver shows current and total.
- Any class must be buildable from the ground up with its own rules, coded generally, never as one-off options.

---

## 11. NPCs and stat blocks (Combat Resolver)

- "Create an NPC" makes Artisans and Adventurers by tier; Adventurers take a class and spell list.
- Hiring a caster: price = (Spell Scroll price + component cost) × 1.1, with a "party provides the component" box and split payments. Concentration costs nothing extra (the DM can raise the price).
- "Edit stat block…" (token menu, DM only) edits every field. Sections show only when the creature has them; "+ Add to the stat block…" adds one. Attacks can be built (attack roll, save, no roll, healing, text only "DM decides", Limited use) or typed as text with live highlighting and "Did you mean" fixes. Multiattack, Legendary Actions (uses, Legendary Resistance, cost 1 to 3 per action).

---

## 12. Code landmarks in `src/resolver.html`

Search for these names: `renderPaper` (the sheet), `activeBox`, `renderHotWin` (hotkeys), `trackersBox`, `shortAtk`, `STD_ACTIONS`, `COND_KIND`, `DIE_SHAPE`, `compileAtk` / `parseAtkText` / `hlAtk` (stat block attacks), `statEd` (stat block editor), `RULES_WIRED` / `ruleOn`, `OBJ_KINDS` / `OBJ_DIMS` / `OBJ_MATS`, `BUILD_TRAYS`, `LIGHT_BOXES`, `startCarry`, `rollExpr`, `diceFab`. Phone checks use `PHONE_W()` (max-width 640px). Per-viewer settings are kept in localStorage keys beginning `hba-`.

CSS watch-outs: rules for `.sheet-acts .action-btn` once leaked into the paper sheet and broke the attack and spell rows; scope sheet styles under `.paper` and use `:not(.paper *)` for outside rules.

---

## 13. Proposed or asked, waiting on Lincoln (ask before building)

- Start version 5.6.
- Item storage: named stored places that don't count weight and can't be used; containers separate; DM sees all.

Later phases: Phase 2 objects (materials, doors and locks, debris), Phase 3 elevation, Phase 4 triggers, Phase 5 smart outline, Phase 6 homebrew builder (the NPC creator moves into it). See `src/NOTES.md` for the full open list.

---

## 13a. New buttons, and things that overlap

- Before building a button, settle with Lincoln **where it goes**, not only whether it goes in.
- When something new covers or crowds something else, or an overlap turns up that can be settled more than one way, send Lincoln a screenshot with the spot circled, say what is wrong with it, and let him say how to fix it.

## 14. Making map items: the full guide (read all of it before making one)

**Round repeating (Lincoln, Dec 21).** Count = size / spacing, rounded (`lvls`, `objCount`). The gap grows until another part fits, then they close up. Used by shelves, drawers, bunks (4.4 ft), fence rails (1.6 ft), ladder rungs (1 ft), stair steps (1 ft of length), scaffold decks (5 ft).

**Secrets (Lincoln, Dec 21; keep them out of the changelog).** A natural 20 on Initiative: the token shimmers gold and the log says "Ready before the bards finish tuning." A natural 1: "Zzz" on the token until its first turn is over. Clicking the round counter seven times: a dragon flies across the initiative list. The Konami code (up up down down left right left right B A) with the map open: retro mode on that screen, typed again to turn it off. Hovering your own token and typing "stache": a mustache everyone sees, typed again to take it off.

**Roofs and sight (Lincoln, Dec 21, said many times).** A roof never blocks sight from the ground; only walls do. A roof hides what is under it only from someone above it. Players outside see the roof, with what they can actually see under it (by the walls) showing through.

**Walls (Lincoln, Dec 21).** Black line with a light blue (#7fa8dc) stripe down the middle, centered on the grid line in top-down. Height w[6], default 10, minimum 5. Angled view: a quarter of its height (Q_UP, same as items). Side view: the same scale as items there (0.55). Wall faces sort with items by their front edge. Players see walls.

**Repeat, don't stretch (Lincoln, Dec 21).** If you'd add more parts in real life, the item repeats parts: they keep their real size and only the count changes. Taller adds shelves, drawers, rungs, steps, layers, decks and stone courses; longer or wider adds pillows, posts, seats, plants and book columns. One solid piece stretches (boulder, statue, chest, barrel, door, plain rug, tabletop). Ends keep their size and the middle stretches or repeats (pillar top and base, table legs). Scale details on makes everything bigger, parts included. The part count depends only on real size, never on the view. Helpers: `lvls(H, gap, z0)` for shelf heights, `stk(n, H, k)` for face rows, `OBJ_STACK` for items that stack whole copies (crates).

This is how every item on the map is made, so that items made at different times by different people look and behave like one set. Everything is in `src/resolver.html`; search for the names in `code style`. The drawing pieces are under the heading "THE ITEM KIT".

### 14.1 What an item must do

Nobody draws an item at one size. Every item can be made longer, deeper and taller, turned to face four ways, mirrored, recolored, made of another material, opened or locked, and broken, and it is seen in three views, flat or Detailed. The code handles mirroring, color, material and broken pieces by itself. **Size, the four facings and the three views are the drawing's job.**

- Units: **20 to a foot.** A 5-ft square is 100 by 100.
- An item is L (across) by W (deep) by H (tall), in feet, when it faces the viewer (turn 0). Its footprint is L by W, and only its height may rise above it.
- Views: `top` (straight down), `3q` (three-quarter, the view the map starts in, see 14.4b), `obl` (oblique: the top squashed to half its depth, and the front at 11 units per foot of height). **Anything lying on the floor fills its squares in every view**, oblique too: rugs, puddles, coins, bones, debris, and the ground that flowers and rubble are spread over. The map's squares never squash, so a squashed rug would leave them partly empty.
- Light comes from the upper left. Shadows fall to the lower right.

### 14.2 Before drawing: agree on these

Ask Lincoln which items to make. For each one, settle:

1. **Name**: plain, one or two words, as a DM would say it ("Water trough", not "Livestock watering station").
2. **Category**: exactly one of Furniture, Containers, Nature, Decor, Camp and work, Miscellaneous (debris and loose things). It is what the thing is, not where it is found. A new category is a change to the interface: ask first. Nature items show under Scene, not Props.
3. **Where it belongs** (as many as fit): rooms are Tavern, Home, Shop (what is sold and shown), Workshop (where things are made), Temple, Wizard's study, Dungeon, Camp. Biomes are Arctic, Coast, Desert, Forest, Grassland, Mountain, Swamp, Underdark, City.
4. **Size in feet**, its real size, rounded to 2.5 across and deep so it sits on the grid (small things get 2.5 by 2.5). Height is the real height.
5. **Material**, from `OBJ_MATS`. It decides the Armor Class (cloth, paper, rope 11; crystal, glass, ice 13; wood, bone 15; stone 17; iron, steel 19; mithral 21; adamantine 23). Then the other materials it could sensibly be made of, if any.
6. **Resilient or fragile.** Solid, heavy things are resilient. Hit Points follow from this and the size.
7. **Can something stand on it?** (a table, a crate, a stump: yes; a tent, a brazier: no).
8. **Does it open, lock or change?** (Closed, Open, Locked; Cold, Bubbling).
9. **Search words.** First its style, if it has one: crude, plain, fancy, royal, ruined (`OBJ_STYLES`). Then other words people may type: "sofa settee" for the couch, "wood debris" for the broken cart. Its name, category and rooms are searched already.

**Styles.** Only make versions of a thing where style really shows (beds, chairs, tables, wardrobes, desks, chests, rugs). A boulder is a boulder. Each style has its colors in `STY`, so a fancy bed and a fancy chair belong together. Don't be shy with the richer ones: fancy means gold corners, scrollwork and a set stone, and royal means jewels, pearls and gold all over (see `richChest`, `jewel` and `pearls`). A change of color alone is not a style.

Generic things only, drawn by us. Never copy or trace someone else's art, and never draw a known character, symbol or logo.

### 14.3 Register it

Add one row with the others of its category in `OBJ_NEW`:

```
[key, name, category, rooms, [L, W, H], material, resilient 1 or 0, stand on it 1 or 0, 0, 'style and search words']
```

Rooms and biomes go in the same list. The 0 is for things drawn by a ready-made shape instead, such as `{t: 'cyl', ...}`.

The key is short, lower case, one word, and **never changes** once published: saved maps use it. Then, only if it applies:

| Table | Add the key when |
|---|---|
| `OBJ_MATS_OK` | it can be made of more than its own material. List its own first. Leave it out otherwise |
| `OBJ_STATES` | it opens, locks or changes. The first state is the normal one |
| `OBJ_OPENS` | it is a container that opens |
| `OBJ_ONE` | there is only one of it: stretched, it becomes a row of the same thing, so you only ever draw it square (everything in `OBJ_STAND` is in already) |
| `OBJ_ROWS` | made deeper, it should become several, one behind the other (pews, fences) |
| `OBJ_TILE` | it lies flat and should repeat instead of stretch (a skeleton, a fur rug) |
| `OBJ_THIN` | it is much narrower than its footprint, so its shadow should be too |
| `OBJ_Q` | it is one of a kind and standing up: how it looks in three-quarter view (14.4b). Its tray picture and click area also need `Q_TOP`, how far its top reaches back from its middle, in feet |
| `OBJ_2D` | it is flat and has no height (a rug) |
| `OBJ_BITS` | its broken pieces should not be wood-brown |

`objOver` says how far an item rises above its footprint, for clicking and for the selection box. Boxes, blocks, round things and `OBJ_UP` things are handled. Anything else that rises an unusual amount needs a line there.

### 14.4 Pick how to draw it

Find the nearest item that already exists, read how it is drawn, and follow it.

| The thing is | Draw it with | Follow |
|---|---|---|
| Built of boxes: furniture, chests, machines | `OBJ_BOX[key] = (Lu, Wu, H, rng) => [blocks]` | trough, fancydesk, stove |
| A bed, chair, table, chest or wardrobe in a style | `OBJ_BOX`, calling `bedParts`, `chairParts`, `tableParts`, `chestParts`, or `doorFace` and `drawerFace`, with a style from `STY` | fancybed, royalchair |
| A shelf full of things | `OBJ_BOX` with `shelfFace` | potionshelf, winerack |
| One of a kind and standing up | `OBJ_STAND[key] = {foot, plan, up}`: `plan()` from above in a box 100 wide around 0, 0; `up(w, h, side)` standing at 0, 0 | globe, banner, signpost |
| Flat on the ground | `OBJ_FLOOR[key] = (Lu, Wu, rng) => drawing`, seen from above | royalrug, circle, skeleton |
| Loose things that pile up over many squares | `OBJ_FADE` (14.4d) | coins, leaves, tall grass, flowers, rubble, bones |
| Many small things on the ground | `OBJ_BITSY[key] = {per, m, up, draw}`: one for every `per` square units, `m` from the edges, `up` how tall they stand | candles, mushrooms |
| Round, seen from above as a circle | `{t: 'cyl'}` in its row: `top`, `body`, `open` (what is inside), `pat`, `ped` (on a foot), `taper`, `fire`; and `OBJ_LID[key]` for what is drawn on its top | well, bucket, sidetable |

**Blocks (`objParts`) are the best choice for most new furniture and gear**, because the kit does the turning, the sorting and all three views. You only describe the thing once, facing the viewer:

- `x, y, w, d`: where the block is on the footprint, in units. `y` 0 is the back edge, the front edge is at the bottom (`Wu`).
- `z, h`: from what height to what height, in **feet**. A tabletop on legs goes from `H - 0.5` to `H`.
- `top`, `face`: its two colors. The face is always darker than the top.
- `topArt(w, d)`: what is on its top. `faceArt(side, w, h)`: what is on the side that shows; `side` is `'front'`, `'back'` or `'side'`, so doors and drawers only go on `'front'`. Check `h` first, because in three-quarter view it is only a few units high.
- `poly`: an outline for a top that is not a rectangle. `rx`: rounded corners. `ink`: its outline's width.

Helpers: `objCount(length, partSize)` (how many real-sized parts fit, never less than 1), `objEven(count, length)` (their centers), `objScatter(w, h, count, margin, rng)`, `objLines(w, h, gap, down)` (boards and joints), `ringSpots(rx, ry, gap)` (things around an oval), `sh(x, y, w, d)` (the shadow of what stands there), `foot(rx, ry, y)` (the shadow under a small base). Short drawing pieces: `kp(path, color)` a filled shape with an outline, `kl(path, color, width)` a plain line, `kt(path, color, width)` a thick line with an outline (poles, ropes), `kc(x, y, r, color)` a dot or oval, `kr(x, y, w, h, color)` a rectangle, `kflame(x, y, h)`, `bottle`, `book`, `blk(x, y, w, d, z, h, top, face, more)` one block. For anything random use `rng()`, never `Math.random()`, or the item changes every time the map is drawn.

### 14.4b Three-quarter view: work it out, never guess it

Lincoln's rule: you are looking at it from high above and a little in front. You see **the whole top, and a quarter of its height as its side.**

- A 5-foot cube covers its whole square, and shows a strip of its front a quarter of a square tall.
- Every 5 more feet of height adds another quarter. A 7-foot bookcase shows more of its front than a 3-foot table, and a 20-foot palm has a whole square of trunk under its leaves.
- The top is **not** squashed. The map's squares never squash, so a top that did would not fit its own square.
- In numbers: a foot across is 20 units, and a foot up is 5 (`Q_UP`). There is no limit and no exception for any item.

**The mistake to avoid:** drawing the front of a thing (as in the oblique view) and making it a bit shorter. That is a front view, not three-quarter. The test: can you see the **top** of it, at its full width and depth? You look down into a pot, a font, a brazier or a potted plant; down on a hat, a head, a roof, a mushroom's cap or a tree's leaves. Things like a mirror, a banner, a gong or a target are upright, so their face is squashed to a quarter of its height and you see the thickness of their top edge.

Boxes, blocks and round things get this by themselves. **One-of-a-kind things are built in three dimensions in `OBJ_Q`**, and the kit works out what shows, in all four facings. Measures are in feet from the item's middle: x to the right, y toward the viewer, z up.

| Tool | Makes | Used for |
|---|---|---|
| `q.lat(x, y, [[height, radius], ...], color, {top, rim})` | a round shape from a profile | pots, urns, bodies, trunks, a hat |
| `q.loft([ring, ring, ...], color, {top, line, cap})` with `ring(x, y, z, radius, sides, turn, bumps)` | a cut or rough solid | crystals, stones, the obelisk, broken pillars |
| `q.box(x, y, z, w, d, h, color, {art, lid})` | a block | plinths, bases, the clock |
| `q.slab([[x, z], ...], y, thickness, color, {art, back})` | an upright board of any outline, with a picture on its front | mirror, banner, gravestone, signs, wings |
| `q.ball(x, y, z, radius, color)` | a ball | heads, the globe, planets |
| `q.line([[x, y, z], ...], color, width)` | poles, legs, arms, branches | tripods, the harp, the dead tree |
| `q.face([[x, y, z], ...], color)` and `leaf3` | a flat piece, or a leaf | a canvas, palm leaves |
| `q.plan(x, y, z, drawing)` | something drawn from above, lying at a height | water in a bowl, a halo, stew |
| `q.flame(x, y, z, size)` | a flame | torches, candles |

Set `q.g` to 1, 2, 3 as you go up: what rests on something is drawn after it. The light comes from the upper left, and the sides are shaded for you. Look at `font` (simple), `globe`, `gravestone` and `clock` (pieces on top of each other) before writing a new one. The same item still needs its `OBJ_STAND` drawing for the top-down and oblique views.

### 14.4d Piles that fade out and join up (`OBJ_FADE`)

For things that lie about in numbers and are put down many squares at a time. The pile is thick in the middle and thins to a few strays at its edges, and piles of the same kind that touch become one pile: no seam, no repeated square, no sudden stop. Scattered coins use it. To give it to another item, add its key to `OBJ_FADE` (and take it out of `OBJ_BITSY`):

- `reach`: how many feet in from the edge the thinning goes, short for the strays, longer for the heaped-up middle.
- `layers`: each is `[which reach, where it starts, where it is full, how high it sits]`. Each layer is its own scattering over the whole map, so three to seven of them laid over each other never repeat.
- `pitch` (space between pieces) and `jit` (how far each strays). Keep `pitch` minus twice `jit` at least as wide as a piece, so pieces in one layer don't overlap.
- Round pieces: `r` and `cols` (colors and their shares), which draws fast. Anything else: `draw(h, i, view, g)`, one piece drawn around 0, 0, where `h()` gives a steady random number, `view` is `'top'`, `'3q'` or `'obl'`, and `g` is how tall it was made against its standard height.
- `mix: 1` for things that stand up (grass, flowers), so the nearer ones are drawn over the farther ones across all the layers.

### 14.4e How much cover it gives (`OBJ_SOLID`)

Cover goes by how much of the target an item really hides from the attacker's eyes: half of it is Half Cover, three quarters is Three-Quarters Cover, all of it is Total Cover. Both width and height count, so a Small, crouching or Prone creature gets more from the same thing.

- An item is taken as solid over its whole space unless it is in `OBJ_SOLID`: `[how wide, how deep, how much of its height, how much of that is not gaps]`, in feet at its standard size. `0` gives no cover at all.
- Add a row when the solid part is narrower than the space it stands on (a trunk, a pole, a statue), or when you can see through it (a fence, a cage, table legs).
- **How much of it is open** (Lincoln, Dec 23 2026): ask this of every item when it is designed, and again when it is checked. The last number is the share that is not open. Half open (0.5): it is seen through and gives at most Half Cover. Open in the middle, like a frame: `0`, no cover, blocks nothing. Only an item with no gaps (0.95 or more) blocks sight.
- Sight and cover use the same lines, from the eyes: an item that hides a creature completely gives it Total Cover. Glass is the exception: it is seen through and still gives cover (`seeThru`: glass items except mirrors, and the glass part of a display case).
- **Solid on one side only**: a list of pieces instead of one, each `[how wide, how deep, how much of its height, share not open, feet right of the middle, feet below the middle]`. Write only the solid pieces; what is left is open. Each piece hides by itself, so what is behind the solid side is hidden and what is behind the open side is not. They turn and flip with the item.
- The widths are real feet at the item's standard size, never a share (a 10 ft portcullis is 10, not 1).
- For scale: a trunk is 4 ft wide, a palm 1 ft, a lamp post 5 inches. Flat things and loose things on the ground give none.

The rows with many choices are lists (`DesignPick`), two to a line: Style and Material, or Species and Season. Colors stay in sight as swatches. The styles go by quality: crude, plain, fancy, royal (and ruined, for broken scenery). Themes such as arcane, holy or unholy are not styles here; they will come as packs people add; an item lists only the ones that have a drawing.

**Items drawn once for every view** (`OBJ_3D`, use this for new items): `key: (q, H, r, L, W) => {...}` builds the thing in feet with the tools of `obj3` (`bx`, `q.lat`, `q.loft`, `q.line`, `q.ball`, `q.slab`, `q.plan`), and `objDraw3` turns it, shows it straight down, in three-quarter and oblique view, and repeats it when it is longer or deeper than usual. Then its row in `OBJ_NEW`, its colors in `OBJ_PAINT`, its rooms, and its real width in `OBJ_SOLID` if it is thinner than its space. Goods that keep their own color whatever the item is made of use `GD`. Look at all four turns and all three views before it goes out.

**Things that hang** go under their bar: draw them first (`q.g` 1), then the hook (2), then the bar (3), and start them low enough that their top does not come out above the bar. A foot down is only 5 units on screen, but a foot of depth is 20, so a deep thing needs to hang lower.

**Glass cases** (`OBJ_CASE`: the kind and how far up its shelf is). On the map a case with something in it is drawn in two parts (`q.part` is `base` or `glass`) with what is inside between them. `caseNo` says why something does not go in, `caseLay` keeps things side by side, and `caseKeep` takes out what no longer fits after a size change.

**Trades** (`TOOLSETS`, `GAMESETS`, `INSTRUMENTS`, `TRADES`): `TL` holds one drawing of each hand tool, pointing up, and `at3(x, y, turn, tool)` puts it on a roll (`toolRoll`) or a workbench (`bench3`). Use those again before drawing a new hammer.

**Tags.** `OBJ_TAGS` says who would use a thing and what it is for: `'words people type': 'keys of the items'`. An item can be in as many as fit, and a new item goes in every one that fits it. `TRADE_ANY` is what any workplace can use; it comes last when someone searches a trade. One row in `TRADE_SET` (three goods, the tools, what is on the shelf) gives a trade its bench, work table and shelf. Barrels and crates have no trade versions on purpose.

**Worn** (`w` in an item's options; the switch is beside Style) marks the finished drawing: `wearTree` finds its biggest shapes, `matOfHex` says what each is made of (from `OBJ_PAINT`), `wearMarks` draws that material's wear inside the shape, and `wearFn` dulls the colors. A new item gets it for free when its `OBJ_PAINT` line is right. Wear always fits the material: a cushion tears, it never cracks; nothing marks adamantine. Mark colors are written as `rgba()`, so the item's own colors never repaint them. Things that can't be worn (debris, plants, fires) are in `NO_WEAR`.

### 14.4h Where the tray's buttons go

While building, the tray is one panel (`bt-head` over `bt-body`). Big choices on the top row: which tray, and on the right how it is sorted, the search, its size, the keys and open, hover or folded. Under the short line, the choices inside that tray. Both rows stay one line and nothing in them moves: the lower row scrolls sideways (`bt-sub`). A tray with nothing to choose shows its hint there instead. In Play the tray keeps its small tab.

### 14.4f Its parts and their colors (`OBJ_PAINT`), and its styles (`OBJ_FAMS`)

The Design button on an item's panel opens Style, Material and Color. Color changes one part at a time and leaves the rest alone. It is the top part of the item's one window at the bottom right (`bt-design-slot`, then a short bar, then `bt-set`); don't float panels beside it. While building, that window is always as tall as the map (`optFull`), and its settings go from most used to least used: turn, state, size, use for new ones, remove, then Armor Class, Hit Points and breaking. Every item needs a row in `OBJ_PAINT`:

`couch: The fabric|437a83|cloth; The legs|e0b83c|b`

- One or two parts, the Primary first. Each is: what it is called, its main color in the drawing, what it is. Shades of the main color (close in hue) go with it by themselves.
- What it is: `b` is the part the material sets (a frame, a trunk); a part like that takes the material's color until someone picks another. Otherwise it says which twelve colors to offer: `cloth`, `metal`, `wood`, `stone`, `leaf`, `water`, `glass`, `bone`.
- With one part, leave the name empty: the panel just says Color.
- `*` for the main color means all of it (leaves, coins, crystals). Colors listed after the kind (`b,9b7519`) mean the part is exactly those colors.
- Gold trim, jewels, fire, outlines, and things lying on an item never change. A royal frame is drawn in `GF` and `GFD`, which look like the trim's gold (`GO`, `GOD`) but count as the frame.
- Check it by giving it a blue Primary, a red Secondary and another material: no part left behind, and nothing colored that shouldn't be.

Another style of something that exists (a royal desk) is its own item with its own drawing, and goes in `OBJ_FAMS` beside the others. The tray then shows only the first one, and the rest are in its Style row and in the search.

### 14.4g Trees (`TREES`)

A tree is one row in `TREES`, not a drawing: a crown (`round`, `weep`, `tiers`, `flat`, `tufts`, `column`; `fruit` adds fruit to a round one), a trunk (`thick`, `slim`, `bent`, `roots`, `fork`, `mast`, `giant`, `stilts`, `bottle`, `twist`), how far it spreads, where its crown starts, its bark, and its leaf color for each season it has. The first season listed is how it comes. Bare and Snowy come by themselves; an evergreen has only its own season and Snowy. The same recipe (`treeDraw`) draws all three views, because `obj3` can be told how much depth and height shows.

To add one: its row in `TREES`, its item row (with the biomes it grows in), its name in the trees' line of `OBJ_FAMS`, and its trunk's width in `OBJ_SOLID`. Add a tree only when a biome needs it or it looks unlike the others. In the tray they are all one Tree: the top row of its Design panel is Species (`OBJ_FAM_WHAT`), and sorted by biome it starts with, and lists, only what grows there, with Show all at the end of the row.

Other things can have a top row of their own the same way. Things that are just what they are (coins) need none.

### 14.4i Stairs, ladders, hatches and bridges (`WAYS`, `OBJ_BUILD`)

- Their category is `Structures`. They show in Scene under Structures after the walls, and in each biome in their row. Props does not list them; the search finds them.
- `OBJ_BUILD` kinds are drawn in feet by `buildDraw`, one recipe for all three views, at any size. Stairs climb toward +x.
- `WAYS` kinds lead somewhere: `'walk'` (stairs) or `'climb'` (ladder, hatch). Two with the same `lk` option are a pair, on one map or one on each map. `wayMate` finds the other end. A copy of both ends gets a new link of its own; a copy of one end has none.
- Options: `lk` the pair, `ht` how many feet (10 until it is set), `dn` 1 leads down and 0 leads up (a hatch leads down, the rest up, and linking sets the other end to the opposite), `nl` 1 a hatch with no ladder under it.
- Putting one down starts its link (`linking` with `auto`): the next `WAYS` item put down, of any kind and on either map, is its other end.
- Stairs, spiral stairs and ladders with `dn` 1 are drawn by `pitDraw`: an opening in the floor with the steps going down into it, cut off at its edges. Their height is how deep it looks. They give no cover.
- `ht` and the drawn height are separate. Without `ht` the feet are 10, or the height when it is drawn taller.
- Cost in combat: stairs cost their feet, a climb costs double unless the creature has a Climb Speed or flies. A drop costs nothing and uses `fallNow`. When a player does it, the DM is asked first.
- Moving onto one asks. Standing on one, the creature's right-click menu has it (`WAY_AT`), and so has the item's own menu for a creature beside it.
- A bridge: `bridgeBuild` picks rope, wood or stone by its width unless a material is picked. `bridgedCells` takes what is under it out of the movement rules. `ht` is the drop: breaking it makes everyone on it fall that far.
- Portals will use the same links later, in Advanced props.

### 14.4c What fancy and royal mean

A different color is not a style. Someone should be able to tell the sets apart with the colors taken away.

- **Plain**: boards, simple edges, nothing added. **Crude**: the cheapest there is. Bare weathered boards nailed by hand, no two alike (`crudeBoards`), rope and sacking, nothing soft. Its colors are in `CRU`. The keys `rusticchair`, `rustictable` and `strawbed` are older than the name and stay. **A chair's back** is wider and taller than its seat, at true height, and leans (`objLean`, `chairBack`): from this high up, the lean is what shows it. Never stretch a height to make something look right.
- **Fancy**: rich wood, a gold border with gold corner pieces, scrollwork, a set emerald, gold feet, gold swags along the front, piping and buttons on cloth.
- **Royal**: gold everywhere with purple panels, jewels of every color along each edge, and rows of pearls. The jewels go on the frame, the edges and the hardware, where they would really be. **Nothing hard goes on anything you sit or lie on:** a cushion gets cloth buttons (`tuft`) toward its sides and an empty middle. **No crowns.** A ruby in a gold star is the centerpiece only on the royal wardrobe and chest (Lincoln took the crowns out; when he says to remove something, don't put something else in its place).

The pieces are ready to use: `goldTop(w, d, royal)` borders a top, `goldFace(w, h, royal)` fills a front edge, `richFeet`, `richTop` (the top of a tall cupboard), `richDoors`, `richDrawers`, `curl` (scrollwork), `tuft` (a cushion's button), `jewel`, `pearls`. Whole pieces: `richBed`, `richChair`, `richTable`, `richChest`. The last value is 0 for fancy and 1 for royal. Jewels, pearls and curls keep their real size and repeat, like every other part.

### 14.5 Scale details: the padlock beside the resize handle

Every item on the map can be resized two ways, and the padlock chooses:

- **Off: more, at real size.** The parts keep their real size and there are more of them. A campfire gets more stones, a bed more pillows, and one-of-a-kind things fill the space with normal-size copies.
- **On: the same thing, bigger.** It keeps its shape and everything grows with it: the campfire's stones become boulders, and the bed is a giant's bed with giant pillows.

The code does both by itself (`objFactor`, `objStd`): with it on, the standard drawing is simply shown larger. So a new item only has to be right with it **off**, at any size. One-of-a-kind and round things start with it on, and everything else starts with it off (`objEven0`).

### 14.6 The look

- Outline: `OBJ_INK` (`#2b2118`) around everything. 3 for big shapes, 2 to 2.5 for parts, 1 to 1.5 for small details. Rounded joins.
- Flat colors: one for the top, one darker for the front, and one detail color. Three to five colors in an item. Lines for boards and joints are the same color, darker, or `#00000030`.
- Use these before inventing a color: wood `#9a6a3d` top, `#8a5a32` darker top, `#7a5230` and `#6b4423` faces, `#5e3b1c` dark wood, `#c8a070` cut wood; stone `#b8b8b0` top, `#9a9a92` face, `#7a7a74` dark; iron `#4a4a4a`, `#3a3f45`, `#2c3035`; steel `#9aa3ad`, `#aeb7c0`; gold `#c9a227`, `#e0bd45`; red cloth `#8f2b2b`; canvas `#b59a6a`, `#8f7a52`; leaves `#3f6b34`, `#5a8a44`; water `#4a88c0`; paper `#ece4d4`; flames `#d4471f`, `#ffb02e`, `#fff3b0`.
- Real part sizes, in units: a board 20, a leg 6 to 10, a door 36 to 50, a drawer about 50, a pillow or a person's place 68, a seat 100, a brick 25 by 10, a book 4 to 7, a candle 5, a fist-sized stone 14.
- Each item has one thing that says what it is: the anvil's horn, the chest's lock, the statue's head and shoulders. Make that part big and clear, and leave small extras out.
- Detailed (`detail`) adds grain, shine and soft shadows. It never adds something that matters, because most people see the flat look.

### 14.7 The rules, learned from the first 51 items

1. **Things around an oval: space by distance, never by angle.** Equal angles crowd the narrow ends and spread out the long sides (the campfire's stones). Use `ringSpots(rx, ry, gap)`.
2. **Parts keep their real size; a longer item gets more of them.** Doors, drawers, pillows, planks, straps, legs, weapons, coals. Work out the count from the length (`Math.max(1, Math.round(length / partSize))`) and spread them evenly. `objCount(length, partSize)` gives the count and `objEven(count, length)` their centers.
3. **One-of-a-kind things keep their shape.** A person-shaped stand, a cactus, a candelabra, a tree, a barrel, a pot: scale both ways by the smaller side and center it, or, if it makes sense, repeat it (a row of barrels). Never stretch one part by length and another by depth: the armor stand became a giant ball and the cactus two green blobs.
4. **Draw it in its own length and depth, then turn the whole drawing.** Don't redraw it from the turned footprint: the log and fallen pillar showed only a sawn end, and the bedroll's pillow moved to its long side. Front, side and back each need a drawing if the front is special.
5. **Never let a size go below zero.** Anything like `length - 2 * radius` needs `Math.max(0, ...)`.
6. **Scattered things: one per cell, then nudge.** Pure random makes clumps and bare patches (mushrooms, bones, broken crate, rubble). Use `objScatter`.
7. **Stay inside the footprint.** Keep half a part's width away from every edge (bones stuck out on the right). Only height may rise above it.
8. **Tall things stand at the base of the footprint and keep their height in every view.** In three-quarter view the pine, dead tree, stalagmite, candelabra and armor stand were flattened and floated in the middle.
9. **Parts must touch.** Seat to legs, top to base (the chair's seat floats above its legs in oblique view).
10. **The shadow is the item's own shape**, under its base, not the whole footprint (weapon rack, firewood, cart).
11. **It must read at a glance, from the tray picture alone** (the statue looks like a block with an eye on it).

### 14.8 A worked example: a water trough (it is in the tray)

It is a long wooden box on feet, full of water. 5 by 2.5 ft and 2 ft tall, wood, resilient, nothing stands on it, found in camps, cities and grassland. Made longer, it stays one trough with more feet. It has no front, so nothing is drawn on its faces but boards.

The row, in `OBJ_NEW`:

```
['trough', 'Water trough', 'Camp and work', ['Camp', 'City', 'Grassland'], [5, 2.5, 2], 'wood', 1, 0, 0, 'rustic farm horse stable'],
```

It can also be stone or iron, so `trough: ['wood', 'stone', 'iron']` goes in `OBJ_MATS_OK`. The drawing, in `OBJ_BOX`:

```
trough: (Lu, Wu, H) => { const n = objCount(Lu, 70) + 1, rise = Math.min(0.4, H * 0.2); return [ // a foot about every 3.5 ft, and one at each end
  ...Array.from({length: n}, (_, i) => blk(6 + i * (Lu - 22) / (n - 1), 2, 10, Wu - 4, 0, rise, '#5a3a1e', '#5e3b1c')),
  blk(0, 0, Lu, Wu, rise, H, '#9a6a3d', '#7a5230', {rx: 4, ink: 2.5, faceArt: (side, w, h) => h > 14 ? objLines(w, h, 13) : null, // boards, where there is room for them
    topArt: (w, d) => <>{kr(8, 8, w - 16, d - 16, '#4a88c0', 2, 3)}{objEven(objCount(w, 60), w).map((x, i) => kl(`M${x - 10} ${d * (i % 2 ? 0.6 : 0.42)}q5 -4 10 0t10 0`, '#a9d0ee', 2, i))}</>})]; },
```

That is the whole item. Turning, mirroring, materials, the three views, the tray picture and the broken look all come from the kit.

### 14.9 Check it, then publish

1. Build: `node build.js resolver.html`.
2. From the site's top folder run `python3 -m http.server 8765`, and in another window `python3 dnd-table/src/check-items.py trough` (leave the name off for every item, or use `new` for everything in `OBJ_NEW`). It draws the item in every view at its standard size, very long, very deep, turned 90, 180 and 270, and in each state, broken, and in another material. The dashed line is the footprint.
3. **Look at every picture.** Ask: would someone know what it is without its name? Is every part its real size? Does anything stick out, float, overlap or leave a gap? Does the shadow belong to it? Does it look like it was made with the others? In three-quarter view, can you see its whole top, and is its side a quarter of its height? Put it beside two or three old ones (`check-items.py trough,bench,barrel`).
4. Open a map and place it from the tray: the tray picture, the selection box, turning, resizing, and the Detailed look. (Touch screens have no Build mode; items only show there.)
5. An error during the check is never left alone: it nearly always means a size went below zero.
6. Add it to the changelog under the next version. If it taught you something new, add a rule to 14.7.

Make items in batches and look at every picture of a batch before starting the next, so one mistake is not copied into all of them. Show Lincoln a picture of the finished batch.

Search is the magnifying glass beside the sorting pill (it opens in the pill's place): after adding items, type each style and a few everyday words and see that the right things come up.

**No exceptions, only rules (Lincoln, Dec 23 2026).** Everything the program decides is worked out from written rules. Rules can have an order (one comes before another), but if something looks like an exception, write the rule that accounts for it, and put it in the Content Pack instructions too. Optional rules go in DM Controls > Rules, under where the rule comes from.

**Confirm, don't ask (Lincoln, Dec 23).** Work the answer out from the rules first, then tell him what it is so he can say yes or change it. Ask an open question only when the rules really don't answer it.
