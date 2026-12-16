# The Proving Grounds: how the work is done

Read this whole file before changing anything in dnd-table. Then read `NOTES.md` beside it (open items and deferred work) and the newest entries in `changelog.js` (what was done most recently). This file says how the work is done; NOTES.md says what is left to do.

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
| `src/RULES-AUDIT.md` | The rules audit: what is handled and what is missing. |
| `src/make-core-rules.py` | Makes `core-rules.js`. |
| `changelog.js` | Version and "What's new" list (shown by clicking the version number). |
| `tutorial.js` | The main tour and each part's tutorial. |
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
- New entries go at the top of the current version's `items` list (newest first). The current section is version `'5.5'`, titled "Trays, Ready to Play and light you can see".
- When something listed in `src/NOTES.md` is finished, delete it there.

---

## 7. The Content Pack AI instructions (keep in step with the program)

The Content Packs tab offers a prompt file that people give to an AI with their homebrew or a book they own; the AI returns a JSON Content Pack that the builder loads. The prompt is `<script type="text/plain" id="pack-prompt">` in `src/builder.html`, with the Patch Guide just above it and the checker `checkPack()` further down.

**When to update it:** only when a change sets a **new standard for how content is coded**: new information content can carry, something that applies to new content, or a more consistent way to encode something. Then update the prompt and `checkPack()` in the same change. Do **not** add a code for every program change (moving a button, restyling the sheet, a new UI view needs nothing there). The list of known rule switches in the prompt must match the Combat Resolver's.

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

**Monsters and NPCs:** prompt section "MONSTERS AND NPCS". Stat blocks can also be edited in play (section 11).

**Table rules:** a rule in a pack gets its own switch; `"toggle": "<id>"` connects it to a behavior the program already has. A new mechanical house rule needs code for its id. In `resolver.html`, `RULES_WIRED` lists the rule ids the program plays and `ruleOn(id)` checks them; add an id to `RULES_WIRED` only when code checks it. Anything the rules leave to the DM gets a simple switch where possible, otherwise a note.

**Map things** (in `resolver.html`):
- Props: `OBJ_KINDS` (`[key, name, group, [settings], [footprint]]`), `OBJ_DIMS` (length, width, height in feet), `OBJ_MATS` (material: name, AC, color), `MAT_COLORS` (12 sensible colors per material). Objects get AC by material and HP by size (fragile or resilient), per the 2024 object rules. Large objects block light; medium ones don't. Any item may have more than one state (barrel intact or broken, door open or closed); containers can hold items, creatures and triggers.
- Lights: `LIGHT_BOXES`, `LIGHT_OBJECTS` (2024 PHB radii).
- Trays: `BUILD_TRAYS` (Edit, Props, Advanced props, Scene, Saved) and `SCENE_TRAYS` (Structures, Ground, Lights, Weather). Trays are tabs, one open at a time, never stacked.
- Tray tiles drag straight onto the map or into Ready to Play; `startCarry` with kind `'newlight'` is the model for new draggable kinds.
- **Before drawing any new item, read "Drawing map items" (section 14).**
- Terrain (water, rubble, webs, fire, ice) is an Effect drawn as an area, not an item. Traps are triggers.
- The map box of prepared things is called **"Ready to Play"**. Never rename it. It must take every kind of map thing.
- Create (Build) mode edits stay hidden from players until the DM saves or leaves the mode.

---

## 9. Interface standards

General:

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

- Remove the extra dice roller in the phone Log tab, now that the floating dice button exists.
- Start version 5.6.
- Item storage: named stored places that don't count weight and can't be used; containers separate; DM sees all.
- Features tab rework: Bag of Tricks color to Inventory, the missing Thieves' Cant choice, merge ASI slots into Feats, remove the duplicate ASI in the Ledger, mark illegal Weapon Mastery options.
- Shared spell payment: each player pays their own share, others can cover the rest, DM sets anyone's.
- A player's right-click menu on an NPC that depends on the NPC's type.

Later phases: Phase 2 objects (materials, doors and locks, debris), Phase 3 elevation, Phase 4 triggers, Phase 5 smart outline, Phase 6 homebrew builder (the NPC creator moves into it). See `src/NOTES.md` for the full open list.

---

## 14. Making map items: the full guide (read all of it before making one)

This is how every item on the map is made, so that items made at different times by different people look and behave like one set. Everything is in `src/resolver.html`; search for the names in `code style`. The drawing pieces are under the heading "THE ITEM KIT".

### 14.1 What an item must do

Nobody draws an item at one size. Every item can be made longer, deeper and taller, turned to face four ways, mirrored, recolored, made of another material, opened or locked, and broken, and it is seen in three views, flat or Detailed. The code handles mirroring, color, material and broken pieces by itself. **Size, the four facings and the three views are the drawing's job.**

- Units: **20 to a foot.** A 5-ft square is 100 by 100.
- An item is L (across) by W (deep) by H (tall), in feet, when it faces the viewer (turn 0). Its footprint is L by W, and only its height may rise above it.
- Views: `top` (straight down), `3q` (three-quarter: the whole top, and a strip of the front), `obl` (oblique: the top squashed to half its depth, and the front at 11 units per foot of height).
- Light comes from the upper left. Shadows fall to the lower right.

### 14.2 Before drawing: agree on these

Ask Lincoln which items to make. For each one, settle:

1. **Name**: plain, one or two words, as a DM would say it ("Water trough", not "Livestock watering station").
2. **Category**: exactly one of Furniture, Containers, Nature, Debris, Decor, Camp and work. It is what the thing is, not where it is found. A new category is a change to the interface: ask first.
3. **Where it belongs** (as many as fit): rooms are Tavern, Home, Temple, Wizard's study, Dungeon, Camp. Biomes are Arctic, Coast, Desert, Forest, Grassland, Mountain, Swamp, Underdark, City.
4. **Size in feet**, its real size, rounded to 2.5 across and deep so it sits on the grid (small things get 2.5 by 2.5). Height is the real height.
5. **Material**, from `OBJ_MATS`. It decides the Armor Class (cloth, paper, rope 11; crystal, glass, ice 13; wood, bone 15; stone 17; iron, steel 19; mithral 21; adamantine 23). Then the other materials it could sensibly be made of, if any.
6. **Resilient or fragile.** Solid, heavy things are resilient. Hit Points follow from this and the size.
7. **Can something stand on it?** (a table, a crate, a stump: yes; a tent, a brazier: no).
8. **Does it open, lock or change?** (Closed, Open, Locked; Cold, Bubbling).

Generic things only, drawn by us. Never copy or trace someone else's art, and never draw a known character, symbol or logo.

### 14.3 Register it

Add one row to the end of its category's rows in `OBJ_MORE`:

```
[key, name, category, rooms, [L, W, H], material, resilient 1 or 0, stand on it 1 or 0, {t: how it is drawn, ...}]
```

The key is short, lower case, one word, and **never changes** once published: saved maps use it. Then, only if it applies:

| Table | Add the key when |
|---|---|
| `OBJ_SET_ADD` | it belongs in a biome (a room goes in the row itself) |
| `OBJ_MATS_OK` | it can be made of more than its own material. List its own first. Leave it out otherwise |
| `OBJ_STATES` | it opens, locks or changes. The first state is the normal one |
| `OBJ_OPENS` | it is a container that opens |
| `OBJ_ONE` | there is only one of it: stretched, it becomes a row of the same thing, so you only ever draw it square |
| `OBJ_UP` | it is tall and narrow, standing on a small base (with `OBJ_ONE`) |
| `OBJ_2D` | it is flat and has no height (a rug) |
| `OBJ_BITS` | its broken pieces should not be wood-brown |

`objOver` says how far an item rises above its footprint, for clicking and for the selection box. Boxes, blocks, round things and `OBJ_UP` things are handled. Anything else that rises an unusual amount needs a line there.

### 14.4 Pick how to draw it

Find the nearest item that already exists, read how it is drawn, and follow it.

| The thing is | Draw it with | Follow |
|---|---|---|
| A solid box with a front | `{t: 'box'}`, its top in `objTop`, its faces (front, back, side) in `objFace` | dresser, chest, bar, altar |
| Built from several blocks (legs, arms, a back, wheels) | a branch in `objKitDraw` that gives `objParts` a list of blocks | bench, throne, cart, anvil |
| Round, seen from above as a circle | `{t: 'cyl'}`: `top`, `body`, `open` (what is inside), `pat`, `ped` (on a foot), `taper`, `fire`, `water` | stool, pot, brazier, fountain |
| Tall and one of a kind | `OBJ_ONE` and `OBJ_UP`, and a branch in `objKitDraw`: a drawing for the top view, and one standing drawing for the other two | statue, pine, candelabra |
| Lying down, long and round | the log branch in `objKitDraw` | log, fallen pillar |
| Many small things on the ground | `objScatter`, in `objKitDraw` or as `{t: 'flat'}` | mushrooms, rubble, bones |
| Flat on the ground | the rug branch in `objKitDraw` | rug, bedroll |

**Blocks (`objParts`) are the best choice for most new furniture and gear**, because the kit does the turning, the sorting and all three views. You only describe the thing once, facing the viewer:

- `x, y, w, d`: where the block is on the footprint, in units. `y` 0 is the back edge, the front edge is at the bottom (`Wu`).
- `z, h`: from what height to what height, in **feet**. A tabletop on legs goes from `H - 0.5` to `H`.
- `top`, `face`: its two colors. The face is always darker than the top.
- `topArt(w, d)`: what is on its top. `faceArt(side, w, h)`: what is on the side that shows; `side` is `'front'`, `'back'` or `'side'`, so doors and drawers only go on `'front'`. Check `h` first, because in three-quarter view it is only a few units high.
- `poly`: an outline for a top that is not a rectangle. `rx`: rounded corners. `ink`: its outline's width.

Helpers: `objCount(length, partSize)` (how many real-sized parts fit, never less than 1), `objEven(count, length)` (their centers), `objScatter(w, h, count, margin, rng)`, `objLines(w, h, gap, down)` (boards and joints), `ringSpots(rx, ry, gap)` (things around an oval), `sh(x, y, w, d)` (the shadow of what stands there), `foot(rx, ry, y)` (the shadow under a small base). For anything random use `rng()`, never `Math.random()`, or the item changes every time the map is drawn.

### 14.5 The look

- Outline: `OBJ_INK` (`#2b2118`) around everything. 3 for big shapes, 2 to 2.5 for parts, 1 to 1.5 for small details. Rounded joins.
- Flat colors: one for the top, one darker for the front, and one detail color. Three to five colors in an item. Lines for boards and joints are the same color, darker, or `#00000030`.
- Use these before inventing a color: wood `#9a6a3d` top, `#8a5a32` darker top, `#7a5230` and `#6b4423` faces, `#5e3b1c` dark wood, `#c8a070` cut wood; stone `#b8b8b0` top, `#9a9a92` face, `#7a7a74` dark; iron `#4a4a4a`, `#3a3f45`, `#2c3035`; steel `#9aa3ad`, `#aeb7c0`; gold `#c9a227`, `#e0bd45`; red cloth `#8f2b2b`; canvas `#b59a6a`, `#8f7a52`; leaves `#3f6b34`, `#5a8a44`; water `#4a88c0`; paper `#ece4d4`; flames `#d4471f`, `#ffb02e`, `#fff3b0`.
- Real part sizes, in units: a board 20, a leg 6 to 10, a door 36 to 50, a drawer about 50, a pillow or a person's place 68, a seat 100, a brick 25 by 10, a book 4 to 7, a candle 5, a fist-sized stone 14.
- Each item has one thing that says what it is: the anvil's horn, the chest's lock, the statue's head and shoulders. Make that part big and clear, and leave small extras out.
- Detailed (`detail`) adds grain, shine and soft shadows. It never adds something that matters, because most people see the flat look.

### 14.6 The rules, learned from the first 51 items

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

### 14.7 A worked example: a water trough

It is a long wooden box on feet, full of water. 5 by 2.5 ft and 2 ft tall, wood, resilient, nothing stands on it, found in camps, cities and grassland. Made longer, it stays one trough with more feet, so it is not in `OBJ_ONE`. It has no front, so nothing is drawn on its faces but boards.

In `OBJ_MORE`, with the other Camp and work rows:

```
['trough', 'Water trough', 'Camp and work', ['Camp'], [5, 2.5, 2], 'wood', 1, 0, {t: 'blocks'}],
```

Add `'trough'` to City and Grassland in `OBJ_SET_ADD`, and `trough: ['wood', 'stone', 'iron']` to `OBJ_MATS_OK`. In `objKitDraw`:

```
if (k === 'trough') { const n = objCount(Lu, 70) + 1, rise = Math.min(0.4, H * 0.2); // a foot about every 3.5 ft, and one at each end
  const feet = Array.from({length: n}, (_, i) => ({x: 6 + i * (Lu - 22) / (n - 1), y: 2, w: 10, d: Wu - 4, z: 0, h: rise, top: '#5a3a1e', face: '#5e3b1c', ink: 2}));
  return <g>{sh(2, 2, fw - 4, fd - 4)}{objParts([...feet, {x: 0, y: 0, w: Lu, d: Wu, z: rise, h: H, rx: 4, top: '#9a6a3d', face: '#7a5230',
    faceArt: (side, w, h) => h > 14 ? objLines(w, h, 13) : null, // two or three boards, where there is room for them
    topArt: (w, d) => <><rect x="8" y="8" width={Math.max(0, w - 16)} height={Math.max(0, d - 16)} rx="3" fill="#4a88c0" stroke={ink} strokeWidth="2"/>
      {objEven(objCount(w, 60), w).map((x, i) => <path key={i} d={`M${x - 10} ${d * (i % 2 ? 0.6 : 0.42)}q5 -4 10 0t10 0`} stroke="#a9d0ee" strokeWidth="2" fill="none"/>)}</>}], ctx)}</g>; }
```

That is the whole item. Turning, mirroring, materials, the three views, the tray picture and the broken look all come from the kit.

### 14.8 Check it, then publish

1. Build: `node build.js resolver.html`.
2. From the site's top folder run `python3 -m http.server 8765`, and in another window `python3 dnd-table/src/check-items.py trough` (leave the name off for every item). It draws the item in every view at its standard size, very long, very deep, turned 90, 180 and 270, and in each state, broken, and in another material. The dashed line is the footprint.
3. **Look at every picture.** Ask: would someone know what it is without its name? Is every part its real size? Does anything stick out, float, overlap or leave a gap? Does the shadow belong to it? Does it look like it was made with the others? Put it beside two or three old ones (`check-items.py trough,bench,barrel`).
4. Open a map and place it from the tray: the tray picture, the selection box, turning, resizing, and the Detailed look. (Touch screens have no Build mode; items only show there.)
5. An error during the check is never left alone: it nearly always means a size went below zero.
6. Add it to the changelog under the next version. If it taught you something new, add a rule to 14.6.

Make items in small batches, about six at a time, and show Lincoln a picture of the batch beside some older items before starting the next one.
