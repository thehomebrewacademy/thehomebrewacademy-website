# The Proving Grounds: how it works

## 1. How to use this

Everything the program does is worked out from rules. Someone should be able to say "add this, and make it look like this" and every setting, every option and every button's place should follow from this document with nothing left to ask.

**When rules disagree, the first one on this list wins:**

1. What the DM decides at the table.
2. What the thing's own text says (a spell, a feature, an item). The specific beats the general.
3. An optional rule that is switched on.
4. The 2024 rules, read strictly.
5. The suggested answer (section 9), when the rules leave it to the DM.

**No exceptions.** If something looks like one, a rule is missing. Write the rule.

**Words used here.** Built: the program does it now. Agreed: decided, not built. Proposed: worked out from the rules above, open to change. A code such as PROP-1 points to the fix list in section 10.

**The other documents.** HOW-WE-WORK.md says how the work is done and how to draw. The Content Pack instructions hold the exact words for coding content. This one says how the whole thing fits together. If two disagree, that is a mistake to put on the fix list.

### Joining this to the Content Pack instructions

This document is written so its parts can be moved into the content creator as they are. Each part has one job, uses the same words the instructions use, and says nothing about one single feature or item.

| Part | Where it goes there |
| --- | --- |
| 1, the order rules win in, and Adding anything new | First thing in "THE PROGRAM, PLACE BY PLACE" |
| 2, a character's path, using anything, the clock | "HOW THE PROVING GROUNDS PLAYS THE GAME" |
| 3, the map | The same part, before the numbered map rules |
| 4, the builder and the sheet | "THE PROGRAM, PLACE BY PLACE" |
| 5, character options | "HOW TO IDENTIFY A FEATURE" and the class, species and feat sections |
| 6, items | "SPELLS AND ITEMS" |
| 7 and 8, props and scenes | A new section, "MAP THINGS", when packs can hold them (CONTENT-1) |
| 9, rules and suggested answers | A new section, "WHEN THE DM DECIDES" |
| 2, the files, and 10, the fix list | Stay here. They are for whoever changes the program |

Where the instructions already say the same thing, theirs stays and this one is cut, so nothing is written twice. Anything marked Agreed or Proposed goes in only once it is built, so nobody codes for something that isn't there.

### Adding anything new

Answer these in order. Stop asking as soon as the answer follows.

1. **What is it?** Something on a map (section 3, 7 or 8), something a character has (4, 5 or 6), or a rule (9).
2. **Does it exist already in another form?** A royal desk is a desk in another style. Add the style, not a new thing.
3. **What works most like it?** Copy all of that thing's features. A window copies a door. A closet copies a chest.
4. **What does it hold?** Fill in every field for its kind. A blank field is a mistake, never a choice.
5. **What can be changed?** Offer an option only where real ones differ from each other. A door can be oak or iron, so material is an option. A door is never made of water, so water is not listed.
6. **What does it start as?** The most ordinary one you would meet.
7. **How is each option shown?** Yes or no: a checkbox. Two to four choices: buttons side by side. More: a list, or small pictures when it is about looks. A number: a box with a lowest, a highest and a step.
8. **Where does it go?** In the place its kind already has. The more often it is used, the nearer the top.
9. **Who sees it?** Everyone, unless it gives something away. Then the DM, and players once they find it.
10. **What happens with no DM?** Its suggested answer, from section 9.
11. **Does it need a new rule?** Write it here and in the Content Pack instructions.
12. **Check it** in the three views, on a computer and on a phone, with its text in the hover.
13. **Check its rules** with the three questions below.

### Every rule has a route

Three questions, asked of everything, every time (Lincoln, Dec 24 2026):

1. **Does every rule have a route?** For each thing the rules let somebody do, there is a place to do it that works, or the program does it by itself. Words that tell the player to do it are not a route.
2. **Is everything it mentions here?** A spell, condition, item, feat, class or pool named by something is in the program. If it isn't, the thing that names it isn't offered.
3. **Is anything here against the rules?** A menu offers all the rules allow and nothing they don't. Something with a requirement (a level, a class, a Challenge Rating, knowing a spell) isn't offered until it is met.

Check them from the rules toward the program, starting from the rules text and looking for the place, and not from what the program already has. Reading a feature next to its own code can't show a choice that was never put in.

`node src/check-rules.js` asks questions 1 and 2 of every rule, feature, spell and item. It stops if a rule has no route written in `src/routes.js`. What each menu offers and refuses is tried in the running program, for every class.

## 2. How the program operates

**Four parts.** The page has four tabs: Character Builder, Combat Resolver, Map, Content Packs. The Map is part of the Combat Resolver. The builder makes a character; the resolver plays it.

**The files**

| File | What it does |
| --- | --- |
| src/builder.html | The builder and the Content Pack instructions and checker |
| src/resolver.html | The Combat Resolver and the map |
| rules.js | Class tables, feature text, species, armor, weapons |
| mechanics.js | What each class feature, species trait and feat does |
| spells.js, items.js, equipment.js | Spells, magic items, ordinary gear |
| monsters.js, monster-spells.js | Stat blocks and the spells they cast |
| adv.js, adv-ui.js, glyph-spells.js | Advanced props: what they do, their menus, and the spells a glyph can hold |
| core-rules.js, glossary.js | The Rules list and its text |
| academy-pack.js, packs.js | The Homebrew Academy's pack; how packs are stored and switched |

The two pages in src are written by hand and built into the two pages people open. Never edit the built ones.

**One format for everything.** Built-in content and uploaded content use the same format. If a pack can't say it, the program can't do it, and the other way around.

**A character's path**

1. The choices made in the builder are saved with the character.
2. The builder gathers everything granted by those choices, at the right level.
3. It adds up the always-on changes and turns each thing that can be used into an action with real numbers.
4. That goes to the resolver as one character file.
5. The resolver checks every field and drops what it doesn't know. **A new field has to be added to the checker too, or it vanishes without a word.**
6. The table plays from it. Hit Points, slots and uses change in the resolver, not the builder.

**Using anything, always in this order:** can it be used now, what it costs, who or what it targets, any choice, Reactions, the roll, the result, damage, effects, the clock, the log.

**The clock.** Everything timed counts in seconds: a round is 6, a Short Rest 1 hour, a Long Rest 8 hours. One clock moves it all.

**Playing together.** A session holds the creatures, the log, the questions waiting, the map, its picture and its settings, and each screen's pointer. Everybody's screen reads the same session. A change nobody else needs to see stays on that device.

**What is private.** Hidden things, rolls the DM hides and unidentified items are kept from other players' screens.

**Changing the program:** edit src, build, test what changed, look at the screen, update the documents and the list of what is new, in the same change.

## 3. The map

A map is a stack of layers. Each layer has one job, and a new thing belongs to exactly one.

| From the bottom | What it holds | How it is made |
| --- | --- | --- |
| Picture | An uploaded image | Map settings |
| Ground | What the floor is: stone, grass, sand | Painted by square |
| Water | A depth in feet for each square | Painted by square |
| Overlay | Leaves, rocks, rubble | Painted by square |
| Effects | Fire, ice, no air, Difficult Terrain | Painted by square |
| Walls | Walls, with doors and windows in them | Drawn along lines |
| Things | Props and structures | Placed |
| Areas | Spells and other effects with a shape | Placed when cast |
| Creatures | Tokens | Placed |
| Roofs | What covers a building | Painted by square |
| Light, fog and weather | What is lit, seen and falling | Worked out |

**Rules every layer follows**

- One square is 5 feet unless the map says otherwise. Every size is in feet, and pictures are drawn from the feet.
- **Everything has a bottom and a top.** Whatever asks "does this reach that" asks about height too.
- **Everything is made of something.** The material decides Armor Class, how hard it is to break, whether it burns, whether light passes and what it can hold up.
- Movement, sight, light, cover and blasts each ask the same five questions of whatever is in the way: is it solid, how much of it is open, how high does it go, does light pass, is it open or shut?

**What stops what (built, except as marked)**

| In the way | Movement | Sight | Light | Attacks |
| --- | --- | --- | --- | --- |
| Wall, up to its height | Stops | Stops | Stops | Stops |
| Glass wall | Stops | Passes | Passes | Stops |
| Closed door | Stops | Stops | Stops | Stops |
| Open door | Passes | Passes | Passes | Passes |
| Window, as it is now | Stops | Passes | Passes | Stops |
| Open window (agreed) | Climb over the sill | Passes | Passes | Passes |
| Arrow slit | Stops | Passes | Passes | Three-Quarters Cover |
| Heavy fog, thick leaves | Passes | Stops | Passes | Passes |

**Moving past walls.** The route a creature takes, how far it can reach and what a move costs all go around walls, closed doors, windows and solid things. A slanted step can't cross the corner of a wall. A creature a size too large for a gap squeezes through it. A creature that stops while squeezed stays on its own side of the walls. Above the top of a wall is open air. Incorporeal Movement passes through walls as Difficult Terrain, and an Amorphous creature goes through any gap at no extra cost. In a fight everyone is told when there is no way. Outside a fight, players are, and the DM can put a creature anywhere.

**Breaking things.** An attack picked on the sheet can be aimed at a door, a window or a prop on the map, unless its text says it needs a creature. While a target is being picked, what is under the pointer lights up. A door counts a little to each side of its line, but a creature is always picked first, and then a prop. There is no Attack choice in the right-click menu: there is one way to attack.

- A door is wood: Armor Class 15, 18 Hit Points (27 if wider than 5 feet). A window is glass: Armor Class 13, 4 Hit Points (5 if wider). A prop goes by its material and size.
- **A wall breaks 5 feet at a time.** Armor Class by its material, 27 Hit Points for each 5 feet (5 for glass and ice). Stone and metal have a Damage Threshold of 10: a single hit for less does nothing. The books say castle walls have one and use 10 as their example, so that is the number. A wall is only picked when nothing else is under the pointer. Broken, that section is a way through that costs 5 feet more, and the rest stands.
- Objects are immune to Poison and Psychic damage, fail every saving throw, and take no conditions, effects or Weapon Masteries.
- At 0 Hit Points it breaks. A door or window becomes a way through (a window costs 5 feet more, over its sill), what a prop held lies on the ground, and whoever stood on it falls. The DM can repair it from its menu.
- **Force it open** is in the right-click menu of anything locked: a Strength (Athletics) check against the break DC of what it is made of. It takes the action. A Crowbar gives Advantage, and a Portable Ram adds 4 against a door. No DM is needed.
- Picking a lock takes the action too.

**Moving things that are already placed.** Whatever is selected, copied, turned, mirrored, saved or put in Ready to Play keeps everything about it: a wall its height, look, lock, damage and whether it is hidden; an item its settings and what stands on it. A room whose walls are all selected takes its floor and roof along. Open ground stays where it is. A copy of something that holds things is its own thing.

**What a player's screen may show.** A secret door nobody has found is drawn as the wall it is in: the same look, the same height, the same shadow. A hidden item casts no shadow and gathers no snow. Nothing drawn may give away what hasn't been found.

**Moving to reach a target** is a move like any other: Opportunity Attacks, being Frightened, ice and the run-up before a jump all count.

**Hiding ends** when an enemy finds it, when it makes an attack roll, and when it casts a spell with a Verbal component. The attack itself still has its Advantage.

**A charge** is one straight line toward the target, this turn, with nothing else done in between. Turning aside, or going around something, starts it over.

**Distance** is the larger of across and up. **Areas** are solid shapes with a height. **Falling** is 1d6 for each 10 feet. The full numbered list of map rules is in the Content Pack instructions, and it is the one to follow.

**Floors.** Each floor above or below the first is a layer of its own on the same grid: its walls, items, painted ground, lights and spell areas (`map.up`). Floor two is every building's own second story, whatever its real height.

- There are two ways to make a floor (Lincoln, Dec 25 2026), and no button that adds one. **Walls:** the top of a building's walls is a floor by itself. Build shows it on the switcher as soon as the walls close, and it counts in the game once something is put on it. A room with a roof on has none. **Floor height** (Build, Scene, Ground): pick a height, then click or drag where that floor begins (`at`: square to feet). Below 0 is a basement, with solid earth around it.
- The switcher on the right side only goes between floors that exist. A floor with nothing left on it is gone.
- **Every floor stands on its own** (Lincoln, Dec 26 2026). Once a floor is there, its shape and height are kept with it (`own`: square to feet). Moving, removing, breaking or changing the height of the walls under it does nothing to it, and nobody on it falls. Walls that are added and close in new squares give it that much more floor. To take floor away, use Floor height with no number.
- What holds: the top of a building's walls, a room on that floor, ground painted there, and wherever a floor was begun by hand. Everywhere else is open air, with the floor below faded under it; in a basement it is earth, which walls it in.
- How high: a story is as tall as the walls around that spot, 10 feet unless set. The feet are added up from the ground at that spot. A height set by hand wins.
- Stairs and ladders are one thing through two floors. Put down on one, they show on the next one up, and move or go with it. A hatch drops to the floor below.
- Moving, or being pushed, to where nothing holds: a creature falls to the first floor down that has something to stand on, by the falling rule. One that flies is in the air over that floor. One that flies or climbs as high as a floor that is there is on it.
- **From floor to floor**, everything is asked of the whole building at once (`stackMap`, `pairOn`): every wall, item, roof and floor at its real height. Seeing, cover, range, reach, hiding, being noticed, auras and spell areas all use it. A floor stops a line, except past its edge, down a stairwell and through an open hatch or window. Light and fog are those of the floor each one is on. An area reaches another floor only where nothing solid is between it and the creature.
- Whoever is in sight on another floor shows faded on the map, with an arrow and its floor, and can be picked as a target.
- Weather reaches a square of any floor with no roof and no floor above it.
- Where something stands is its slot (`slotOf`): `a` or `b` for a map's first floor, `a2`, `a-1` and so on for the others. Everything that asks which map something is on asks that.
- **Light goes from floor to floor** the way sight does: down a stairwell, through an open hatch, past a balcony's edge (`crossLight`).
- **A building can have a name** (Structures, Building name). It shows on every floor the building has, with the floor under it.
- A slope on a floor is made with that floor's own ground heights, like any other.

**Elevation (settled with Lincoln, Dec 26 2026).** The ground has a height at every square. A tray of its own in Build, Scene.

- Raise or lower: one tool with a switch. By 5 feet unless changed.
- Flatten: the square in the middle of the brush shows a see-through blue, with its height next to it. Press, and that height is kept; the blue goes away, and everything dragged over becomes that height.
- Set to a height: a number, and what is painted becomes that height.
- Slope: 1 to 2 (ordinary ground), 1 to 1 (Difficult Terrain) or 2 to 1 (climbing). Drag from where it starts to where it ends: it starts at the height that is there, goes up or down, and is as wide as the brush.
- The brush works like every other one: square or round, and the mouse wheel sizes it.
- With any of these in hand, the square under the pointer says its height.
- Height colors: a see-through color by height, only while this tray is open, chosen in the tray's Settings. In Play, the tools down the left side have one too.
- Always, for everyone: a soft shadow along the low side of every change in height, because from straight above there is no other way to tell.
- With the height colors come numbers. How often a number shows can be set: every 5 feet unless changed, up to every 20 and down to every 1.25 (a quarter of a square).
- The ground can be any height, up or down. The colors always go from the lowest to the highest ground on the map, so they look the same however tall the map is; the numbers tell the feet.
- With the colors off, the ground itself still gets clearly lighter as it goes up, and a little darker as it goes down (raised ground shifts more than lowered ground does).
- A slope is drawn smooth, with a faint contour line for every 5 feet up: a slope has no edge for the soft shadow to show.
- Each floor has its own colors, from its lowest to its highest ground. A building does not count toward the ground's. A mound on a roof is that floor's ground.
- Four looks: both, colors, contour lines with numbers, off. In Build they are a choice in the tray's Settings; in Play one button goes through them. Off is only the soft shadow and the lighter and darker ground. In Build it starts on both, for players it starts off, and everyone sets their own. Players get the colors, lines and numbers only on ground they can see.
- How steep it is comes from the heights. Up to 1 foot up for every 2 across is ordinary ground. Above that, up to 1 for 1, is Difficult Terrain. Steeper is climbing.
- How low the ground can go: on the ground floor, inside a building or out, as far as anyone digs. On a floor above, no lower than that floor itself, because what is under it is the floor below. The one exception is earth: a building against a hillside can have a tunnel leading off its second floor into the hill. There that floor is under the ground, so it works like a basement: solid earth around it, and it can be dug down.
- Hill: a hill or pit with one click, a ridge or ravine with a drag, on top of the height that is there. Rounded, pointed (V shape) or flat on top (flat bottom), with its height and how wide it is; the mouse wheel sizes it. It says how steep its sides are.
- Smooth: a brush with a switch, gentler or steeper. Each square changes once for each press. It changes the heights, never the rocks and plants.
- Path: drag from one spot to another. It goes evenly from the height of the first to the height of the last, cutting through what is higher and filling in what is lower. A covered tunnel is not in it yet: a square of ground has only one height, so a tunnel needs a floor of its own.
- Water level: set a level, then drag a box, or press Whole map. Ground lower than the level is under water, as deep as it is lower; higher ground is dry.
- In the tray's Settings: a bar of shades. Its ends drag inward to leave out the darkest or lightest, and the number under each end is the height that shade is for; the ones between follow. It goes with the map, so everyone sees it that way. How often lines and numbers show is there too.
- **Water in a pit or ravine (Lincoln, Dec 26 2026).** The Hill tool has a Water box for these two: how deep it is at the bottom, 0 for dry, which is how it starts. The water is level, only where the digging went down, and never above the rim. Water of any depth is solid enough to see at once, and darker the deeper it is.
- **Bodies of water (Lincoln, Dec 27 2026).** Wet squares that touch are one body, and the map says what it takes it for, always, in Build:
  - It comes in at one edge of the map and leaves at another: a river. It fills a whole side, or reaches the edge of a Coast map: an ocean. Anything else: a lake, or a pond under 40 squares.
  - It asks (River?) with a check mark and an X. The check mark gives it its usual settings. The X leaves it still, plain water. A click on the water opens its settings.
  - **Rivers.** The flow follows the bends by itself, downhill, or from the top or left on level ground, and can be turned around. The current is 25 feet a round, which is the 3 miles an hour of a typical river. Whoever ends a turn swimming in it (water at least half as deep as it is tall) goes that far downstream, up to a wall, another creature or the edge of the map.
  - Where a narrow stretch meets a wide one (35 feet or more across), they are two bodies: a river that runs into a lake or the sea.
  - Boats with whoever is aboard, and loose props of wood, cloth or bone, drift with a river at the start of each round.
  - **Waterfalls** are wherever a river's surface drops 10 feet or more. The water goes twice as fast at the top, and speeds up over a distance as long as the fall is high (10 to 60 feet). Both can be set. Whoever goes over falls that far.
  - **Oceans** are salt water, which can't be drunk; any water can be switched to salt or fresh. Tides come twice a day by the map's clock: 3 feet up at 6 and 3 feet down at 12 on regular days, 2 feet with long days or long nights. Ground that rises holds the sea back. On a level shore the edge moves 10 feet for each foot of tide. Build shows the middle tide, or the high or low one if asked.
- **Hidden ground.** Quicksand always is. Ice, thin ice, lava (under its crust) and bad air can be, with a Find DC: players see the ground around it until one of them finds it, by Passive Perception or a Search. The DM sees it with a dashed edge. It acts the same whether it is found or not.
- **Windows.** An open or broken one is a way through, over its sill: 5 extra feet. Its width is how wide it was drawn, and a creature too large for it squeezes, like at a door.
- **Lava.** A terrain of its own with a depth, like water (5 feet unless set). Going into it or starting a turn in it: 10d10 Fire damage while the creature can wade, 18d10 when it goes over its head (2024 DMG, improvised damage), and it is Burning. Movement as in water that deep. Flying over it, or standing on a bridge or aboard a vehicle, does nothing. A planned route goes around it. It only looks as if it flows: it carries nothing along.
- **Carrying water (Lincoln, Jan 1 2027).** Whatever gear says it holds, it holds: a Waterskin 4 pints, a Flask 1, a Vial 4 ounces, a Jug or an Iron Pot 1 gallon. It is filled next to a river, lake, well or anything full of water. A Medium creature needs a gallon a day. What it drank and the good water it carries fill in the day's water by themselves, and Apply takes it out of its containers. Somebody who drank nothing and carries nothing is the DM's to say.
- **Contaminated water.** Each kind has one way to make it clean by hand. The gear beside it sets its numbers: whether anyone can tell, the DC to notice it, the DC to resist it, how long it lasts and its damage. They travel with the water into a flask.
  - Muddy: seen. DC 10 Constitution or Poisoned for 1 hour. Filter it through cloth, 10 minutes.
  - Foul: seen. DC 12 Constitution or Poisoned for 24 hours. Boil it for 10 minutes (Iron Pot and a fire), or Purify Food and Drink.
  - Poisoned: noticed with a DC 15 Wisdom (Survival) check. DC 15 Constitution, 3d6 Poison damage and Poisoned for 1 hour, half the damage on a success. Purify Food and Drink.
  - Cursed: noticed with DC 18. DC 15 Wisdom or Disadvantage on ability checks until the curse is lifted. Remove Curse.
  - Salt: can't be drunk. Boil it and catch the steam, 1 hour.
- **The room in a container** is counted when the DM turns on Track the space left for it. 30 pounds of gear is 1 cubic foot, as the book has it for a Backpack, a Sack and a Pouch. A Chest holds 12, a Barrel 4, a Basket 2, a Sack 1, and anything else its own space. A creature inside takes the least space it fits in.
- **Falling into water.** A creature that falls into water is asked first: with its Reaction it can make a DC 15 Strength (Athletics) or Dexterity (Acrobatics) check, and on a success it takes half the damage. It can keep the Reaction and take all of it.
- **An upper floor that runs into a hill** is underground there: earth closes it in, against the open side of the building too, and it can be dug.
- Ceilings are not painted. The ceiling is as high as the walls around that spot, on whatever floor is open: under a roof, under a floor, below the ground, and in any room of a map whose setting is indoors or underground. Anywhere else is open sky. A small label on the wall says it, one for each part with its own height, while the height colors or lines are on. A creature can't fly higher than its head allows, and one taller than the ceiling has to squeeze.

**Settings of a tray (settled with Lincoln, Dec 27 2026).** The first box in every tray is Settings: a gear, half as wide as the other boxes, in its own color (the teal of the sort switch and the search). It is as tall as the tray, so with more rows it stretches and leaves no blank spot, and it stays put when the boxes scroll. What is in it is about the whole tray, never about one item.

- Every tray: how many rows of boxes show. Props and Scene: how the boxes are sorted.
- Props, Structures, Nature: how items are drawn, and where the light comes from. Structures also has the height, material and style new walls start with; each wall can still be changed in its own menu. Nature also has how many rocks and plants are scattered over the whole map.
- Advanced props: lines from every trigger to what it sets off, or only from the one picked.
- Ground: the color under effects and hazards painted next, and the map's setting and ground.
- Lights: a line around how far each light reaches, and shading by square. Weather: whether it is drawn while building. It counts either way.
- Elevation: how the heights show, the bar of shades, and how often lines and numbers show.
- A setting for a whole tray goes here, and a new tray gets the box too. A setting for one item goes with the item. Picking any box in the tray closes the settings.

**What a spell's area does by itself (Dec 27 2026).** Besides Difficult Terrain, being obscured, and entering, starting or ending a turn in it, an area can: cost 4 feet for every foot; halve Speed; slow only the caster's enemies; slow only what moves toward the caster; slow flying creatures too, when it fills the air; move away from the caster at the start of each of the caster's turns; and hurt for every 5 feet travelled in it, however the creature moves except by teleporting. A new spell uses these instead of a note.

**Replace with (Lincoln, Dec 26 2026).** Under what a trigger changes, an item or a creature can be set to become another one: type its name and pick it. It happens on the spot where the thing is at that moment. A creature that takes another's place takes its place in Initiative too. A player's character is never replaced.

**Space on the screen (Lincoln, Jan 1 2027), for everything that is added:**

- Nothing keeps room for something that isn't showing. What folds up, closes or is switched off takes no space at all, and what is under or beside it fills the room.
- Buttons and boxes lie over the map. The map never moves over or shrinks to make room for them. It can be dragged far enough to bring its edge out from under a button, and no farther than that on a phone.
- A map opens in the corner of the screen, with no empty strip beside it. One that is narrower than a phone sits in the middle.
- On a phone, a group of buttons folds into one. Opening it lays the list over the map, and picking something closes it again.
- Buttons that undo each other sit side by side: up and down, more and less, back and forward.

**Numbers in the settings** (every tool): the mouse wheel over a number changes it by one step. The box that moves a creature up and down is left out, because it spends movement.

**Weather, rules only for now**

- Weather belongs to the party's travel and to the map at the same time. There is one set of switches.
- Each kind of weather says: what it does to seeing and hearing, what it does to movement, what it does to flames, what it does to whoever is outside, and how often.
- Outside means no roof above. Walls shelter from what blows sideways.
- What strikes does it at the start of a round. What wears you down does it by the hour.
- 2024 numbers are used where there are any. Where there are none the DM's number is used, and it starts at a suggested one.
- What it leaves behind (ice, snow, puddles, fire) is ground, and follows the ground's rules.
- Water more than 100 feet deep: each hour in it without a Swim Speed is a DC 10 Constitution save, or 1 Exhaustion level.

**Adding a tool to the map.** It looks, measures or marks: the toolbox on the left, with a key of its own. It makes something: the tray along the bottom. It changes the whole map: that map's Settings. Only the DM may use it: only the DM sees it.

### Spells tied to a place

Each is a setting on the spell, so a homebrew one works the same (the settings are in the Content Pack instructions).

- **Near the caster** (Holy Aura, Pass without Trace, Aura of Life): the effect stays, and does nothing while the creature is farther away than that.
- **Inside the area** (Web, Zone of Truth, Silence, Moonbeam, Hallow): leaving the area ends it.
- **Too far apart** (Warding Bond): past that distance it ends for both.
- **Kept out** (Magic Circle, Hallow, Antilife Shell, Tiny Hut, Wind Wall): the creatures it names can't move in. One already inside can leave.
- **No magic** (Antimagic Field): no spell or magic from inside, or on anyone inside. A **Globe of Invulnerability** stops spells of its level or lower from outside.
- **Only enemies, or only some kinds** (Guardian of Faith, Forbiddance), and **used up** after so much damage (Guardian of Faith, 60).
- **Running away** (Fear, Eyebite, Command, Dissonant Whispers): to the square it can reach that is farthest from the caster, around fire and harmful areas. On its own turn its player presses Run, or moves it by hand.
- **Eyes** (Lincoln, Dec 31 2026): a creature sees from its full height, so how tall it is is all a player has to know. It sees over what is lower. What is exactly as tall hides it.
- **The ball of light** shines from a height over the ground, 6 feet to begin with. It stops at what is at least that tall and shines over the rest. What is dark can't be seen from there at all. The shadows lie on the ground, under the props. Behind something lower the map is striped: the floor there is hidden, and whoever is tall enough shows over it. Set to height keeps the height of a character you control, Prone or crouching too, wherever the light goes, until the height is changed by hand.
- **Out of sight** (Fear's repeat save, Eyebite's end) means no line of sight: Total Cover, darkness or fog.
- **Moving an area** (Moonbeam 60 feet, Flaming Sphere, Conjure Animals and Conjure Celestial 30): drag it.
- **Walls:** a Blade Barrier between two creatures gives Three-Quarters Cover, and ordinary arrows and bolts can't cross a Wind Wall.
- **Sealed** (Resilient Sphere): nothing passes in or out.
- **A wall** is placed by its middle and runs across the way the caster looks; Turn the wall turns it 45 degrees at a time.
- **What a spell makes** (agreed list of 28, Dec 27 2026) lasts as long as its area is on the map, and what was there comes back: walls with their own Armor Class and Hit Points (Stone 15 and 180, or 90 when thin; Ice 12 and 30; Force can't be broken), other ground, higher or lower ground, water, an opening in a wall. Move Earth and the fissures of an Earthquake are for good.
- **Helpers** (Arcane Hand, Conjure Fey, Faithful Hound, Floating Disk, Mislead, Project Image, Unseen Servant) are tokens that belong to the caster and go with the spell. A Gate, a Teleportation Circle and a tree used for Transport via Plants are Portals.
- **Going where it is told:** Command's Approach goes straight to the caster, Compulsion as far as it can the way the caster picks. Telekinesis asks where to put the target, Levitate raises it 20 feet, and Blink asks where to come back.
- **Things in the area:** damage, a push, flames out, water frozen, Darkness undone.
- **When it ends in the air:** Levitate sets the creature down gently; Fly lets it fall. Coming back to a space that is taken puts it in the nearest free one.

### Hexagon maps

Both kinds of hexagons (pointed and flat tops) follow the same rules as squares, one hexagon for one square.

- A shape that moves (a trigger, an area, a path, a moving object, a platform, a group traveling together, a saved piece) moves as one piece and keeps its shape. Code uses `G.shift(from, to)` for this, never plain adding: every other row or column of hexagons sits half a cell over.
- A step in one of eight ways (light, portals, wind) uses `G.nextTo`. Straight up or straight across, where hexagons don't line up, goes from one to the next as close to the line as it can.
- The cells that share an edge are `G.sides`: four for a square, six for a hexagon. Rooms, roofs, snow and hail use it.
- Roofs are drawn in the shape of the cells they cover.

## 4. The builder and the character sheet

**The builder's tabs, in the order the choices are made:** Identity, Abilities, Skills & Saves, Features, Spellcasting, Journal, Inventory, Combat, Companions. A tab shows how many choices are left in it.

**Rules for the builder**

- Every choice from the rules is picked from a list. Nothing from the rules is typed.
- A list offers only what is allowed right now. What isn't allowed is grey and says why.
- Whatever grants a choice asks for it right there.
- Two things granting the same skill: the second becomes another pick.
- Going past the rules is always possible and always marked in red.
- Rests, Hit Points lost and spent uses belong to the resolver.

**How a number is worked out.** Every number on the sheet is built the same way, and its hover lists each part.

1. Start with the base. If several things give a base (armor, Unarmored Defense, Mage Armor), use the best one, never two.
2. Add the ability modifier the rule names.
3. Add the Proficiency Bonus once if proficient, twice with Expertise. Never more than that.
4. Add every bonus with a different name. Two with the same name don't add up; the larger counts.
5. Apply anything that says "at least" or "becomes".
6. Apply halving and doubling last. Round down.

**The sheet in the resolver.** Tabs: Main, Spells, Inventory, Journal, Companions.

| What it is | Where it shows |
| --- | --- |
| An attack | Main, one line |
| Something you use, not from an item | Main, under its action type |
| A spell | Spells |
| Anything an item does | Inventory, beside the item |
| A pool of uses | One count, with everything that spends it under it |
| Always on | In the number it changes, named in the hover |
| Lasting | Active, with its time left |
| Only words | Features and traits |
| A creature you control | Companions |

**A new property on the sheet** needs all four: where its number comes from, which place in the table above it shows, what the hover says, and what can change it.

## 5. Character options

**What each kind gives**

| Kind | Chosen | Gives |
| --- | --- | --- |
| Species | At level 1 | Size, Speed, height, traits, sometimes a lineage |
| Background | At level 1 | Three abilities to raise, an Origin Feat, two skills, a tool |
| Class | At each level | Hit Die, saves, armor and weapons, skills, features, spells |
| Subclass | Usually class level 3 | More features at that class's subclass levels |
| Origin Feat | From the background | Its own rules |
| General Feat | At Ability Score Improvement levels | Its own rules, often +1 to an ability |
| Fighting Style Feat | When a class grants one | Its own rules |
| Epic Boon | Level 19 | Its own rules; can raise a score to 30 |
| Spell | By class and level | Its record |

**How they work together**

- A class feature grows with levels in that class. Everything else grows with character level.
- Proficiency Bonus goes by total level.
- A second class gives only the smaller multiclass set of proficiencies.
- Spell slots from several classes are added on the shared table. Pact Magic stays apart. A class with its own table keeps its own.
- Extra Attack from two classes doesn't add up. Weapon Mastery does: each class gives its own number of weapons, each picked from what that class allows.
- Every character picks two standard languages, on top of Common.
- A class's tools come only from the class the character started with. Bard and Rogue give one when taken later.
- The spells a species gives use Intelligence, Wisdom or Charisma, picked with the lineage. Each can be cast once without a slot for each Long Rest, and with slots too.
- An Ability Score Improvement or Epic Boon can be any feat the character qualifies for, of any kind.
- Every feature reaches the rest of the program the same way: it names who gets it and at what level, and what it changes, makes or lets them use.

**Writing a feature.** Go by what the text says, never by its name.

| The text | Code it as |
| --- | --- |
| Gives points or dice that several things spend | A pool |
| Points to a list with a heading for each entry | One ability for each entry |
| One heading with several ways to use it | Versions |
| Names a damage type or skill each time | A choice when used |
| Picked once and kept | An option |
| Changes a number with no action | Always on |
| Takes an action, Bonus Action or Reaction | Something used |
| Turns into or brings a creature | A stat block |
| Leaves something behind | A created thing |
| None of these | Text only |

Then answer, from the text: who or what, how many, how far, what shape, what is rolled, what it does on each result, for how long, what ends it, what it costs, when it comes back, and what triggers it.

**What is optional about a feature.** Only what its text lets the player choose. The level, the numbers and the action it takes are never options.

**A feature isn't finished until using it does what it says.** Spending the use and showing the text is half done.

**The ways a feature can act.** It takes an action for you (Cunning Action's Dash), gives your action back (Action Surge), gives attacks that cost nothing (Flurry of Blows, Retaliation), moves you to a spot you can see (Cloud's Jaunt), gives spell slots back up to a total (Arcane Recovery), changes the last roll that failed or succeeded (Indomitable, Cutting Words), or keeps you up at 0 Hit Points (Relentless Endurance). A feature that waits for something, such as a failed save, can't be used before it happens, and says so. It changes the next spell (Metamagic, Overchannel), gives movement on top of the rest (Withdraw, Tactical Shift), or tells what is near (Divine Sense).

**What it does lasts exactly as long as the text says.** An effect that ends when its maker is Incapacitated does so by itself. Rage asks at the end of each turn, when nothing kept it going. A condition with a shorter time of its own keeps it, even when the spell lasts longer. A second save that comes later in a spell is asked for then, not at the casting.

**Auras and light follow the map.** Allies have a Paladin's aura while they stand in it, and lose it when they leave or the Paladin is Incapacitated. A feature that needs Dim Light or Darkness looks at the light where the creature stands.

**A question the program asks has to be seen.** Every kind of question is on the list of what shows on screen. The repeatable check fails if one isn't.

## 6. Items

**An item is what a character owns. A prop is what stands on a map.** The same barrel can be both: picked up, it becomes an item; put down, a prop.

**What every item says:** name, kind, rarity, cost, weight, its full text, whether it needs Attunement, and how many.

**What an item can do**

| The item | What it needs | Built |
| --- | --- | --- |
| Is worn or held | Its slot or hand, and what changes while it is | Yes |
| Gives a flat +1 to +3 | A bonus | Yes |
| Is always doing something | An always-on ability | Yes |
| Has charges | A pool, with when and how many come back | Yes |
| Casts a spell | The spell, its level, its cost | Yes |
| Is used up | A count, and what happens on use | Yes |
| Gives light | Bright and Dim Light in feet | Yes |
| Comes in several kinds | A pick when it is added | Yes |
| Is unknown | What it looks like, and what identifies it | Yes |
| Spoils or runs out | A time, and what it becomes | Yes |
| Can be thrown | A range, and landing on the map | Not landing (ITEM-3) |
| Holds other items | How much fits | Only map containers (ITEM-4) |
| Can be looted | A mark on it, and who may take it | No (ITEM-3) |
| Can be broken | Armor Class and Hit Points | Only on the map (ITEM-5) |

**What is optional about an item.** Its kind when it says "any", its name, its cost, its look, and whether it is known. Its power isn't optional: changing that makes it a different item.

**How many.** Each item has a count, with no limit, magic items too. Two of the same can be held, one in each hand. Using a thing that is used up takes one away, on the table and on the sheet.

**Worn things.** One pair of footwear, one pair of gloves, one pair of bracers, one cloak and one thing on the head work at a time: the one that is attuned, or else the one higher in the list. The Inventory says which one isn't worn. An item says where it is worn, so a homebrew one follows the same rule.

**Spell Scrolls.** The spell is in the name: "Spell Scroll (Bless)". Only somebody with the spell on their class's list can read it (a Thief of level 13 reads any). A spell of a higher level than they can cast takes a check with their spellcasting ability, DC 10 plus its level, and failing it loses the scroll. It needs no Material components, and its save DC and attack bonus go by the spell's level. A scroll a character made keeps its maker's numbers.

**Cursed items.** Attunement to one can't be ended until the curse is broken. Remove Curse and Greater Restoration free its owner; the item stays cursed. What the curse does is coded like any other standing ability.

**What is used up:** potions, oils, flasks, thrown gear, torches and candles, and any item whose text says it is destroyed, disappears or works once. A thing left on the map (Caltrops, Ball Bearings, a Hunting Trap) comes back when it is picked up. A lamp or lantern uses up a flask of Oil for 6 hours.

**Light shines all around, in a square, or in a Cone.** A Cone of light is a setting of any light: one the DM draws, one a creature carries, or one from an item, spell or feature. Whoever carries it points it on the map, and it keeps pointing that way as they move, until they point it again.

**Everyday gear is an item like any other.** Its action, save, damage and time are written the same way as a magic item's. A thrown flask or Net takes the place of one attack.

**Starting equipment.** A new character takes A, B or C from its class and from its background: the things, or the gold. Only the first class gives it. A pack becomes the things in it. A character that starts at a higher level may also get gold and magic items, which the DM decides.

**Order to write a magic item:** the item, what it always does, its charges, each spell, then everything else.

### Loot

A dead creature can be searched by a player's creature next to it. What its stat block lists as Gear, and what was given to it, lies on the ground there, once. Nothing goes on a sheet by itself: it is picked up like anything else. Coins are the DM's choice: a button rolls them by Challenge Rating (2024 DMG: 3d6 GP up to 4, 2d8 x 10 GP up to 10, 2d10 x 10 PP up to 16, 2d8 x 100 PP above).

### A cloud and its height

A spell's Heavily Obscured area blocks sight at the heights it fills. Whoever is under it or over it can see past it.

### Items that are vehicles

A rowboat, a cart and a covered wagon can be used as the vehicle of that name (right-click it). It keeps its look. The Rowboat has the book's numbers; the other two keep the item's Armor Class and Hit Points, and the DM says how many they hold, as the book doesn't. With nobody aboard it can be an item again.

### How an open thing looks

Everything that opens shows how it opens: a drawer pulled out, doors swung wide, a lid up on its hinge or pushed aside, curtains drawn, a tent's flaps folded back. A locked one shows a padlock. A new item that opens gets a line in `OPEN_HOW`.

### A gear beside an option

**An option that has settings of its own shows a gear right beside it (settled with Lincoln, Jan 1 2027).** The settings open under it, and open by themselves when the option is switched on. The gear folds them up again, and so does the line down their side. Nothing shows while the option is off. An option with one small setting doesn't need one. Use `Gear` for every new one: contaminated water, a river's current, Tides, Hidden, Locked, Trapped, Flickers, each kind of weather, and when a trigger is ready again.

- **Locked:** the DC to pick it, and a key by name. Whoever carries something by that name unlocks it with no check.
- **Trapped** (a door, or an item that opens): it goes off on the creature next to it when it opens or breaks, once or every time. Passive Perception or a Search finds it; Thieves' Tools disarm it.
- **Flickers** is looks only. **Ready again after** counts rounds; outside Initiative a trigger is ready at once.

### Gear that helps with a check

Read from the gear's own text: Advantage on some checks, or a bonus to them. The program can't know whether it applies (is this map of this place?), so it offers it as a button and never adds it by itself. The button is right after the skill it helps (Lincoln, Jan 1 2027), or at the ability when it helps every check of that ability, and only when the gear is carried. What helps with any check at all (a Magnifying Glass, a Costume) is below the skills. In a check the DM asks for, only what fits it shows. It goes into the next check it fits, and then it is off again. Two bonuses don't add up: the higher one counts.

### Bags on a sheet (`bags.js`)

- **How much:** what the bag's own text says: pounds, cubic feet, or a number of certain things (a Quiver, 20 Arrows). Gear takes 1 cubic foot for every 30 pounds. Nothing longer than the bag goes in (a pole, a ladder).
- **Weight:** a bag weighs what is in it too, unless its text says it always weighs the same.
- **What is inside isn't at hand:** it can't be used, held or thrown until it is taken out. It goes wherever the bag goes.
- **What it costs in a fight:** one thing in or out is the free object interaction. More takes the Utilize action. A Bag of Holding asks for the Utilize action to take something out, a Handy Haversack for that or a Bonus Action.
- **Too full:** an ordinary bag says there is no room. It can be done anyway and is flagged. An extradimensional one would tear: it says so first, and then it is destroyed with everything in it.
- **One extradimensional space inside another:** both are destroyed and a gate opens. It says so first, and names who is within 10 feet.
- **Destroying something a creature carries:** the DM does it on the item's card. What was in it falls out, or is lost if the space was extradimensional.
- **A Bag of Devouring** opens like a Bag of Holding. Only the DM has the button that makes it swallow.

## 7. Props

A prop is anything placed on a map that isn't a creature, a wall or ground.

### Every setting follows from the thing itself

| Question | Rule | Options offered |
| --- | --- | --- |
| How big? | Its real size, rounded to 2.5 feet across and deep; real height | Length, depth, height |
| What is it made of? | What most of it is made of | Only materials people really make it from |
| Fragile or resilient? | Resilient if solid or heavy; fragile if thin, light or delicate. The same kind of thing gets the same answer: every table, desk, bed, work table, bench for work, wardrobe, cabinet, and shelf for goods is resilient; chairs, stools, signs, stands and instruments are fragile. Two materials: section 7, Joined | Both |
| Armor Class, break DC | From the material | A typed number replaces it |
| Hit Points | From size, and fragile or resilient | A typed number replaces it |
| How open is it? | The share of its outline you can't see through | None, it is worked out |
| Does it give cover? | Only if it is solid enough to stop an attack. Soft plants, cloth and paper hide you but give none. Leaves on woody branches give Half Cover at most | None, it is worked out |
| Is it rooted? | Yes if it grows there or is built in | None |
| Can you stand on it? | It can hold the creature and has a flat top 2.5 feet or wider | None, never a setting |
| Is it in the way? | 3 feet or taller and filling most of its square: yes. Lower: Difficult Terrain. Flat: no | None |
| Does it have two states? (agreed, not built) | Any part of it is made to change between two ways: a lid, door or gate, but also a curtain, a tent flap, shackles, a lever, a flame. Broken is not one of them, since everything can be broken | Its two states by name: Closed and Open, Lit and Out, Up and Down |
| Does it lock? | It opens, and real ones have locks | Adds Locked, with a DC of 15 |
| Does it hold things? | It is hollow and opens, or it is a basket, sack or cart, or storing or showing things is what it is for: a shelf, rack, desk or stall | What is in it. With no lid or door, everyone can see what is on it |
| Is it a liquid? (agreed, not built) | The liquid itself can't be broken: no Armor Class, no Hit Points. What it is in can be. A barrel of water is a wooden barrel, and when it breaks the water spills onto the ground under it | How deep it is |
| How much does it weigh? (agreed, not built) | The 2024 weight if it is listed. Otherwise size and material, counting only the solid part, plus what is in it | A typed number replaces it |
| Does it burn? | Wood, cloth, paper, rope, leather and plants | None |
| Does it give light? | It has a flame or a glow | Lit and Out, if it has a flame |
| Stretch or repeat? | Parts you would really add repeat. One solid piece stretches | Scale details |
| Does it have styles? | Only if you could tell them apart with the colors gone | Crude, plain, fancy, royal |
| Colors? | One or two main parts | Twelve that suit the material |
| Where is it found? | Rooms for props, biomes for nature | None |
| Can it be hidden, gathered from, worn, turned, mirrored? | Every prop can | The same on every prop |
| Is it one thing or many? (proposed) | See "Things made of more than one piece" below | How many pieces, for a stack or pile |
| Does it hurt or catch a creature? (agreed, not built) | It is sharp, hot, sticky or poisonous | The 2024 damage, save or condition for that danger |
| Can it hold a creature? | It is made to (shackles, stocks), or it is a hollow thing that opens and closes and the creature's size fits inside | Its escape DC, by the 2024 rules |
| Does it have words? (agreed, not built) | Real ones are written on | The words |
| Does it hold water? (agreed, not built) | It is made to: a well, trough, fountain or barrel | Full or empty |
| Does it make a sound? (agreed, not built) | It is made to: a bell, gong or horn | How far away it is heard |
| Does it work as something else? (agreed, not built) | It is a tool, a vehicle or a weapon in the 2024 rules | None, it follows that rule |
| Does it do something when touched or triggered? | Then it is an Advanced prop | Its trigger and its result |

**How to know an item's Armor Class.** It is never asked. It comes from what the item is made of, by these steps:

1. If its own text gives an Armor Class, use that.
2. Otherwise, find what it is made of: the material of the part you would have to break. A wooden chest with iron bands is wood.
3. Look that material up below.
4. If it isn't listed, use the listed one it breaks most like.
5. If it is made of parts, each part has its own.
6. Size, shape and quality never change it. Size changes its Hit Points.

| Made of | Breaks the same way | Armor Class | Break DC |
| --- | --- | --- | --- |
| Cloth, rope | Leather, food, wax | 11 | 10 |
| Plant | Soft plants: flowers, crops, reeds, mushrooms. Trees and woody shrubs are wood | 11 | 10 |
| Pottery | Clay pots, vases, urns, flower pots. It breaks like glass | 13 | 10 |
| Paper | Parchment, dry leaves | 11 | 8 |
| Glass | Pottery, thin shell | 13 | 10 |
| Crystal, ice | Gems, packed snow | 13 | 12 |
| Wood | Trees, woody shrubs, wicker | 15 | 15 |
| Bone | Horn, antler, thick shell | 15 | 14 |
| Stone | Brick, coral, dried mud | 17 | 20 |
| Iron, steel | Bronze, copper, gold | 19 | 25 |
| Mithral | | 21 | 27 |
| Adamantine | | 23 | 30 |

The Armor Classes in the first column are the 2024 ones. The break DCs and "Breaks the same way" are ours.

**Worked example: "Add a fish barrel, open, full of fish."** It is a barrel, so it copies the barrel: 2.5 feet across, 3.5 tall and wood, so Armor Class 15. It is hollow, so it is fragile: 4 Hit Points at its size. It has a lid, so Closed and Open, and it starts Open because that was asked for. Barrels don't have locks, so no Locked. It is hollow, so it holds things, and it starts with fish in it. Wood burns. It has no flame, so no light. A row of them repeats. It belongs in Shop, Tavern and Coast. Nothing needed asking.

**What a change of state does (built Dec 27 2026).** Whoever or whatever changes it, a hand or a trigger:

- **What a creature fits in goes by size, not by a list or by what is in it already.** The least space, in feet: Tiny 2.5 by 1 by 1, Small 2.5 by 2.5 by 2.5, Medium 5 by 2 by 2, Large 10 by 5 by 5. So a crate or a barrel holds a Small creature, and a wardrobe, trunk, coffin or cage a Medium one; make the prop bigger and it holds more. Drawers and shelves hold nobody. A tent shelters whoever is in it and keeps nobody in. A thing whose size is known, such as a ladder, doesn't go in what it is longer than.
- Shackles, stocks, a torture rack, an iron maiden, a cage, a coffin or a sarcophagus closed with a creature in its space holds it. It gets out with an action and a check: Manacles' DCs for shackles (Dexterity (Sleight of Hand) DC 20, Strength (Athletics) DC 25), and the Break DC of what the thing is made of for the rest. Opening, breaking or removing it lets the creature go. A cage, coffin or sarcophagus only keeps it in; the others give it the Restrained condition.
- A bell or gong set to Ringing is heard 2d6 x 50 feet away, and is still again.
- A fountain, trough, bathtub, bucket or quenching tub that is emptied puts out fire in its squares and next to them, and creatures Burning there.

**What hurts to go into.** Going into it, or starting a turn there: a lit campfire or cooking fire is Burning; a giant web is a DC 12 Dexterity save or Restrained (escape DC 12); a spiked barricade is a DC 15 Dexterity save or 1d10 Piercing; a steam vent is a DC 12 Constitution save, 1d10 Fire, half on a success. The first is the 2024 rule; the others are ours, with the 2024 damage for a small danger.

**What grows can be gathered.** Crops, berry bushes and mushrooms give four for every 5-foot patch, with no setting up. The DM's own setting replaces it.

**Crafting needs the tools at hand:** in the crafter's pack, or on the map it is on (a workbench or tools of that trade; an anvil or forge for a smith).

**A thrown weapon** lands in the target's space, hit or miss, unless its text says it comes back. It can't be thrown again until it is picked up. In a fight, picking one thing up is the free object interaction.

### Siege weapons

A ballista, a catapult (the mangonel of the 2024 DMG) and a cannon are loaded, aimed and fired by whoever stands next to them, each with an action: two each to load and aim a catapult. They have the book's Armor Class, Hit Points, attack and range. Long range gives Disadvantage. A catapult goes over walls and can't hit anything closer than 60 feet; the others need a clear line. After a shot it has to be loaded and aimed again.

### Things with parts

When parts of a thing behave differently, it is made of parts, and each part answers the questions above for itself. The tree is the model.

| Part of a tree | From | Solid | Holds | Sight |
| --- | --- | --- | --- | --- |
| Trunk | Ground to the canopy | Yes | By its thickness; you hang on | Blocks like a pillar |
| Canopy | 10 feet up, or 15 on a tall tree | Half Cover | One size less; you stand | Heavily Obscured |
| Outer 5 feet | Same | No | Tiny only | Lightly Obscured |

Give a thing parts when at least one answer differs between them: a table (a top on legs), a market stall (counter, posts, cloth roof), a tower crane, a ship. Each part says where it is, how high it starts and ends, what it is made of, and how open it is. Whatever only looks different is not a part.

Chairs, armchairs, couches, thrones and pews are a seat and a back; beds a mattress and a headboard; desks two sides, a back panel and a top over the knee hole; a market stall a counter and an awning (`OBJ_PIECES`). So whoever sits on a throne has cover from behind and none from the front.

### Things made of more than one piece

Ask which of these four it is. The first that fits is the answer.

| It is | How you can tell | Rules |
| --- | --- | --- |
| **Joined** (agreed) | Its pieces are fixed together: a chest with iron bands, a barrel with iron hoops | When it is made of two materials and most of it is the weaker one, it has the weaker one's Armor Class and Break DC, and the stronger one's Hit Points. An iron-banded wooden chest: Armor Class 15 and Break DC 15 from the wood, and Resilient from the iron, so 10 Hit Points at Small size instead of 3. When most of it is the stronger one, like an iron door with a wooden handle, it goes by the stronger one alone. A few nails, a lock or a handle don't count as a second material |
| **Packed** | Its pieces sit in a case, roll or box: a tool kit, a game set | The case is what you hit, so its material counts. When the case breaks, the pieces fall out unharmed |
| **Stacked** | Whole things set neatly on each other: crates, hay bales, sacks, firewood, books | Each one has its own Armor Class and Hit Points, and an attack hits one. When a low one breaks, the ones on it fall. Together they block, hide and give cover like one solid thing that size. Anyone can take one, and the stack gets smaller |
| **Piled** | Loose, lying as they fell: coins, bones, rubble, leaves, a heap of weapons | It can't be broken, only scattered, so it has no Armor Class or Hit Points. It is Difficult Terrain. 3 feet or taller, it gives cover like anything else its height, if it is heavy enough to stop an attack. It holds any creature, since the ground is under it. Fire burns it if most of it burns. Anyone can take pieces, and the pile gets smaller |

The weight is all the pieces added up. A stack counts as nearly solid, and a pile as half solid, since the rest is air.

### Things that give light

| Item | Bright Light | Dim Light past it |
| --- | --- | --- |
| Candles, candelabra, skull with a candle | 5 feet | 5 feet |
| Torch stand, brazier, campfire, cooking fire, fireplace, forge | 20 feet | 20 feet |
| Lamp post | 15 feet | 30 feet |
| Lantern | 30 feet | 30 feet |
| Glowing mushrooms, glowcaps | None | 10 feet |

Candle, lamp, lantern and torch are the 2024 numbers. A fire counting as a torch, and what only glows giving Dim Light, are ours. What burns is Lit or Out. Broken, it gives none.

### How the pictures are made

- Everything is drawn by code from its real size in feet, never from a picture file. 20 units to a foot.
- One recipe draws all three views (straight down, three-quarter, oblique). Three-quarter shows the whole top and a quarter of the height. Oblique squashes the top to half and shows just over half the height.
- It has to work in every size, turned four ways, mirrored, in every material and broken.
- Light comes from the upper left.
- Pick one thing that says what it is, and make that part big.
- What was asked for ("make it look like this") sets its shape, its one telling part and its colors. Everything else comes from the table above.
- The full drawing guide is HOW-WE-WORK, section 14.

**Creature tokens** use a picture, or their first letters, in a circle the size of their space. Outline: blue yours, green ally, red hostile, yellow neutral, black defeated. A flyer is drawn higher with its shadow on its real square.

**Advanced props** (planned with Lincoln, Dec 25 and 26 2026; built Dec 26). An advanced prop is anything that does something when it is set off. There is one idea under all of them: **a trigger changes the state of something.**

- **The link.** Any two things on the map can be linked. One is the trigger, in the state that sets it off: a door unlocked, a chest opened, a torch lit, a square stepped on. The other is what changes. After linking, it asks one question: what does this look like once it has been triggered? The answer is a state that thing can already have, so nothing needs options of its own. The link also says how long the change takes: at once, or so much each round.
- **Setting what it looks like once triggered.** After the link is made, the whole map is dimmed (lightly: the map still shows through) except the thing being worked on. Drag it to where it will be, or change its settings, or both; a dashed outline shows where it normally stands. A banner across the top names the thing and its trigger, and says that the thing itself is not being changed, only how it will be once the trigger has gone off. It has Done and Cancel, and either one brings the map back. Example: a statue stands on a staircase, a lever is linked to it, and the statue is dragged one square over; when the lever is pulled, the statue moves and the stairs are there.
- **What a trigger can change:** where an item or a wall is (a sliding secret wall, walls closing in), the state of an item, painted ground and hazards (flood a room, set the floor burning, fill it with gas, freeze it), a creature appearing, a sound, or words on the screen.
- **Every item can be renamed**, so a list of links reads Lever 1, Lever 2, Lever 3.
- **Three-way visibility**, where other things have the eye with two: seen, hidden but can be found, and never seen. Can be found means Passive Perception as a creature goes by, or a check, as the DM chose; and a Search action always gives a real roll.

| Advanced prop | What it is |
| --- | --- |
| Trigger | An invisible area painted on the map. It is set off by something entering it (anyone, only players, only monsters, or certain creatures picked on the map: the portcullis drops only when the enemy retreats behind it), or by weight: when what is on it weighs more than so many pounds, or less. Weight counts creatures, what they carry, items and things on the ground, so a halfling may not set it off and two people will, and an idol can be swapped for a bag of sand |
| Creature trigger | Watches one or more creatures picked on the map. Set off when it drops to a number of Hit Points or a percent, drops to 0, dies, gains a condition, or loses one. With several creatures: any of them, or all of them. Once, or every time |
| Trigger with several conditions | A list of as many conditions as wanted, each showing the name of what it is linked to, folded or open, dragged into order. It goes off when all are met. A switch, In order, is off to begin with; on, they must be met in the order of the list |
| Timer | Goes off after so many rounds, every so many rounds, or on chosen numbers of a die rolled each round. It is on or off, by hand or by a trigger |
| Launcher | Aimed, and set to what it shoots: arrows, darts, a jet of fire, gas. An attack roll or a save, its damage, and how many shots it has |
| Falling block | Anything up high that drops. Whoever is under it makes a Dexterity save or takes damage. What lands stays as rubble, by the rule for piled things |
| Moving object | Any item (a boulder, a mine cart, a blade), or an area with no item (a wall of fire), and the path it takes. Two ways to set the path: draw it and give its feet each round or how many rounds the whole way takes; or click where it is at the end of each round. The feet between the points are shown. What is in its way takes the hit: a creature makes a save (damage, and if chosen Prone, or pushed along); an item, a door or a wall takes the damage by the rules for objects. If that breaks it, it keeps going; if not, it stops there and hits it again each round until it is through, and then goes on at the same pace, later, never skipping ahead. Fire sets what can burn alight. While it is selected its points show on the map: drag one to move it, click one and then ✕ to take it out |
| Rising water | The same water as in the Ground tray, with its depth changing over time: how deep, and how many feet each round. It asks for a trigger, and draining is another trigger. Plain water stays where it is |
| Portal | Two ends, on any floor or map. Click to place the first end, move the mouse to turn it, click to set which way it faces; then the same for the second. Each end has a switch, Enter here: both on is two ways, one on is one way, none is closed. It has a size, which decides who fits, and a front: it is entered only from there. Three switches for its look, in any mix: Mirror (the other side is seen in it), Fog, and Shimmer. Without the mirror it is a color, which can be changed. What is on the other side can be seen through a mirror, but no attack or spell goes through, since nothing says it does. Gate uses this, 5 to 20 feet across, with the mirror on |
| Moving platform | An area, with its ground, its walls and everything on it. Click each place it stops; where it starts is stop one. The stops are listed, can be renamed, and clicking one goes there on the map; their markers show only while it is being edited. Right-click, Use, and pick a stop, or a trigger sends it. It doesn't cross the map: it is gone from one place and there at the next. In Initiative it arrives at the top of a round, after the number of rounds set for each leg; outside it, at once. A switch, Stop at each one, is off to begin with. A stop with something in it is blocked, and it says so |
| Glyph | A symbol on the floor, a door or a chest, holding a spell. In Add a spell, next to placing the spell itself, a Glyph button is a quick way to the glyph in the Triggers tray, with that spell in it. It is set off like anything else, once, unless it is set to reset. Finding a Glyph of Warding is an Intelligence (Investigation) check against the spell's save DC. The glyph has its own color; the spell in it keeps its own look (design and color), changed in the same pop-up as any spell |
| Spawner | A marker players never see, a cave mouth or a door, with a list of waves: each a set of creatures and how many (four goblins and a goblin boss). Each time it is set off, creatures appear in the open squares nearest the marker. Three ways: the same group every time, the waves in order, or any wave at random. A cap is the most creatures it ever makes. In Initiative they roll and join from the next round; outside it, Initiative starts. With a timer, a new wave comes each round |
| Message | Words on everyone's screen, a sound, or both |

**Puzzles**, in the same tray:

| Puzzle | What it is |
| --- | --- |
| Beam of light | A beam that goes straight out from where it is, in one of eight directions, until something solid stops it. Glass lets it through, and an open door does. A trigger can switch it on or off |
| Mirror | A standing mirror that can be turned. It throws a beam off again, by the way it faces |
| Light catcher | Goes off when a beam reaches it |
| Turning item | Any item can be set to turn. In play, whoever is next to it turns it an eighth of a turn, and which way it faces is a state like any other, for a link or for several conditions |
| Push block | Any loose item can be pushed or pulled a square at a time, by the rule: up to twice what the creature can carry, and with more than it can carry its Speed is 5 feet. A push block is on rollers: anyone can push it |
| Combination dial | One to eight wheels of numbers, letters or symbols, and the right answer. Players next to it turn the wheels; the right answer sets it off |
| Keyed slot | Takes one certain item, by name, from the inventory of a creature next to it, and goes off when it is in |

**The tray has two parts (Lincoln, Dec 26 2026):** Triggers (trigger, creature trigger, several conditions, timer, glyph) and Traps and Puzzles (everything else, the spawner and the message too). The portal and the moving platform are in Structures: a structure can be simple or not, a prop is always simple. The Triggers tray starts with a box: drag a trigger into it and a copy of its settings, not of what it was linked to, stays in the tray with a star. Ready-made ones (pressure plate, tripwire, sight trigger) are the same trigger with its settings filled in, not kinds of their own. A trigger from the tray dropped on an item goes on that item.

**Ready to Play takes everything:** items, structures, advanced props, creatures, lights, spell areas, and hazards at the size and shape they were painted. Select several by dragging over them, or Shift or Ctrl and click to add or take away. They come out held by the same point they were picked up by.

**Inspect.** Every item, door and visible advanced prop can have words to read when it is inspected, set in Build. In play: right-click, Inspect; or hold I and click it. A second line can be hidden behind a check (Investigation, Perception and so on, against a DC): everyone reads the first line, and only who makes the check reads the second. Each creature has one try. In Initiative the check takes an action (Study, or Search), like any other.

**What a creature weighs** (the SRD gives no table, so these are ours): Tiny 5 lb., Small 40, Medium 165, Large 1,000, Huge 8,000, Gargantuan 60,000, and what it carries.

**An item's trigger button.** Click any item in Build and a small ⚡ button shows with its other buttons; a right-click has it too (Triggers…). It opens what is set on the item: its path, what changes it, what waits for it, or Use it as a trigger.

A pit is a hidden hatch. A drawbridge is an ordinary structure with two states. A sliding wall and a cage that drops are, too.

**Where it is in the code.** `adv.js` holds what they are (`clean`) and what they do (`run`); `adv-ui.js` holds their menus and drawings; `glyph-spells.js` is every spell a glyph can hold, written by the builder's own spell code. All three are loaded as they are, not built. A map keeps `adv` (the props), `links` (what sets off what, and how it will be), `pend` (changes on their way) and `say` (words on the screen). A linked item or wall gets a number of its own (`aid`; the tenth number of a wall). The DM's screen runs them: after every change it asks which door, lever or item is in a new state, who moved and over which squares, and whether a round went by. Outside Initiative everything happens at once. In Build nothing is set off, except with Set it off now.

**What sets off a trigger:** a creature on the ground, or up to 5 feet above it, moving over any of its squares, pushed or by itself. Repositioning by the DM does not. A creature goes through a portal only from its front, and only if its space is no wider than the portal; it comes out in the square in front of the other end. A creature that a spawner brings in rolls Initiative and acts from the next round.

**Not yet:** seeing the other side of a mirror is only a picture, not a line of sight; a platform moves in one step, not a little each round.

Nothing starts by itself when a map opens: something has to set it off, and Initiative starting, or a round being reached, can be that something.

**How a spell looks.** Seven designs do for most spells: Fog, Fire, Ice, Light, Runes, Thorns and Shadow, each in any color. Each fades out at the edge of its area, over a little less than half a square, and a thin line still shows which squares are in it. A design fills any space without looking like rows of the same picture. They come from the spells that say how they look (Fog Cloud, Wall of Fire, Ice Storm, Moonbeam, Magic Circle, Wall of Thorns, Circle of Death), and spells like them share them. A few suit none of the seven and have Shimmer, Waves, Cracked or Plain. A spell nobody could see (Alarm, Detect Magic, Wall of Force, an illusion) is only an outline. A new spell gets its look from its own words, then its damage. Whoever casts it can pick another design and color and keep it for that spell; Reset to default brings back the usual one.

### Content: sources, wording and sharing (settled Dec 26 2026)

Built Dec 26 2026, all but line 9, which is for after 6.0. In the code: `packs.js` (`setItemsOff`, `wordOf`, `setWord`, `abbrOf`, `sourceOf`, `owns`, `borrow`, `withoutBorrowed`, `takeVersion`), the Content Packs search in `src/builder.html` (`SrcBlock`, `AboutOption`, `SrcTag`), and the Monster Roster, Rules and shared content panels in `src/resolver.html`. A pack made before this has no source written in it: it counts as a book until an AI has looked at it.

1. **Rules, spells, monsters, subclasses, species, feats, items: by source.** Every list can be sorted by source: one heading for each book or pack (Grim Hollow, say), with one switch for all of it and a switch for each thing in it. Off: the heading folds shut, and what is in it is grey when opened. Typing the name of a source finds its heading.
2. **Finding by tag or by words.** A search finds what is about it (attack also finds Sneak Attack); words in quotes find only those words ("sneak attack").
3. **Wording can be changed by hand**, for any rule or feature. Pressing edit first says that this changes only the words, not what the program does, and takes I understand.
4. **Where a thing comes from** shows after its name: the short name of the source in small brackets, and the whole name on hover. SRD 5.2.1 content first.
5. **Descriptions in the Character Builder.** Every subclass, species and feat has its description there, folded until it is opened. SRD text only in the program; the rest comes from the person's own upload.
6. **What owning a book does.** I own this book is only for the three 2024 core books and only opens rules in our own words. A book's own wording comes only from the person's own upload.
7. **Sharing.** The DM can share anything at their table. A player can send their version of a feature to another player only if both have that source; the other can switch it on. A player can choose to always use the DM's version at that table. What is borrowed works only in that campaign. A character can be saved to a file; a feature changed on a character for good can not be changed back.
8. **What a source really is.** The AI that codes an upload looks at what it is (homebrew, or which book) and writes that down, and the program goes by that, not by the name the person gives it. A This is wrong button: the person says what is wrong and what it is, downloads the file for the AI, and the AI checks it again for itself and corrects it.
9. **The three core books.** The program has every building block their features need, and a way to look up each feature by name, book and page, with none of the text. The test: about half of what is in them, the most unlike each other, built several ways from the instructions, on more than one AI, and compared. It is a test only, nothing of it goes in the program. (After 6.0.)

## 8. Scenes

A scene is everything that makes a place: ground, nature, light and weather. The Scene tray sorts by type or by biome.

**Biomes:** Arctic, Coast, Desert, Forest, Grassland, Mountain, Swamp, Underdark, City, Underwater. **Rooms**, for props: Tavern, Home, Shop, Workshop, Temple, Wizard's study, Dungeon, Camp.

**What a biome says:** its usual ground, what covers it, what makes it Difficult Terrain, its plants and trees, its weather, its light, and which creatures live there.

**Adding ground**

| Question | Rule |
| --- | --- |
| Is it what you mainly stand on? | Ground: solid, covers what is under it |
| Does it lie on top with gaps? | Overlay: thick in the middle, thin at the edges |
| Does it do something to you? | Effect: see-through, with its rule in the hover |
| Is it liquid? | Water with a depth, or an effect if it hurts |
| Does it have an edge you step over? | It isn't ground, it is a prop with a height |
| Slow to walk on? | Difficult Terrain, drawn as pieces that suit the ground |
| Can it burn? | Yes if it is wood, dry grass or leaves |

**Light in a scene.** A map is sunny, bright, dim or dark. Each source has Bright Light and Dim Light in feet and a height. What puts a flame out: water, strong wind, heavy rain, or somebody doing it.

**Options in a scene:** which kind, how deep, how dense, which season. Always as few as the rule in section 1 allows.

## 9. Rules, switches and what happens with no DM

**Where a rule goes**

| It is | It goes in |
| --- | --- |
| In the 2024 rules | Rules, under its book, switched on |
| Optional in the books | Rules, under its book, switched off |
| Ours, where the 2024 rules are silent | Common House Rules, and its text says it isn't in the 2024 rules |
| From a pack | Rules, under that pack |
| How the program works, not a rule | How the program works |
| About one map | That map's Settings |

**Initiative, not combat.** The button is Roll Initiative, because turns are for anything that needs them: a fight, a chase, a race against a trap. There are no chase rules in the free rules, so a chase is Initiative with the normal Dash and Hide rules, and a table with its own chase rules uploads them. Initiative is a Dexterity check, so whatever changes one changes it: Poisoned, Exhaustion, and Advantage while Invisible. A group of identical creatures makes one roll; a rule switch (on, as the 2024 rules have it) lets a table roll for each.

**Two things at the same moment.** Whoever's turn it is picks the order (2024). The program picks for them, the way that leaves the creature better off: at the start of a turn healing comes first, unless it is at full Hit Points and the damage can't drop it, and then the damage does.

**A stat block's Shape-Shift** is read from its words: each form with its size and Speeds, and the way back. It is in one form at a time. An action marked (Bat or Vampire Form Only) can be used only in those forms.

**Running water** is a river (section 3, Bodies of water). A pond, a lake or the sea stands still.

**Ready for Initiative (settled with Lincoln, Dec 27 2026).** Before the DM presses Roll Initiative, anyone can load their creatures into the tracker: Add and Remove, then clicking creatures on the map, or Add all for everything they control. Each one loaded has an X. Once the DM has called for it, Roll all rolls for all of your own, and never for anyone else's.

- Whoever loaded some brings only those. Whoever loaded none brings all of theirs, so nobody is left out by forgetting.
- A creature that shares another's turn, or goes right after it, comes with the one it goes with, and can be taken out by itself. One with its own Initiative is loaded by itself. The list says which it is.
- Everyone else reads only that a person has creatures ready. The DM can click that line to see which. Their cards show to everyone when Initiative begins.
- A creature left out stays on the map, can be attacked, and gets no turn. It is under Not in Initiative, and adding it rolls for it and puts it in its place.

**Marching order.** The Travel window has a front, middle and back row. Anyone not put in one walks in the middle. When Initiative starts on the road, whoever isn't on the map yet is put behind the first of the party who is, away from the nearest enemy, row by row. Tokens already on the map stay where they are.

**Items found with a rolled number of charges.** The number is rolled once from the character and the item, so it is always the same and can't be rolled again.

**Heroic Inspiration** rerolls any one die, right after it is rolled: a d20 (Initiative and Death Saving Throws too), a die of damage or healing, or a Hit Point Die. Of several dice it takes the one with the most to gain. What the first roll did is taken back and done again with the new number, for everyone it touched. Whatever rolls dice keeps them on its Combat Log entry (`rr`), so anything new that rolls does the same. The DM can reject it, and everything goes back.

**An extra action, Bonus Action or Reaction** (Haste, Fleet Step) is spent by itself after the usual one, and only on what it may be used for.

**Where a button goes.** By what it changes, read in this order; the first that fits wins.

1. It shows or hides a whole page (Sheet, Map) for everyone: on the row of page tabs, right after the tabs. Go Live is one.
2. It is about the session (its code, inviting, leaving): the bar at the top.
3. It works on the map: on the map. What changes the map itself sits around the outside, and the more "right now" it is, the closer to the center.
4. It works on one creature or thing: in its own menu or window.

**How big a thing on screen is.** By how it gets there (Lincoln, Dec 25 2026).

1. Always on screen: as small as it can be and still be recognized. No line of text where a hover can explain it.
2. Opened on purpose (a pop-up, a menu, a window): it may be larger and spell things out, because whoever opened it asked for it.
3. On a phone there is no hover, so a long press shows what the hover would. A phone has its own, simpler design with fewer features, and not everything there needs explaining.

**A rule has a switch only when switching it does something.** The rest (Ally, Skill, Creature) are definitions that everything stands on. They are always on and are listed without a box.

**Before the DM goes live.** A new session starts waiting. Players join and upload their characters, and see no map and none of the DM's creatures. Go Live, beside the Sheet and Map tabs, shows them. Pressing it again takes the map down so the DM can go on building. While Initiative is running everything shows.

**When it gets a switch.** When two sensible tables would play it differently. More than two ways: a list in place of a switch. A switch that does nothing is a mistake (RULE-1).

**A stat block's traits are read from its words.** One reader (`traitsOf`) turns the 2024 wording into what it does, so a creature somebody writes plays the same as a built-in one. A trait it doesn't know shows as text.

**What a spell leaves behind knows its spell.** Every condition and effect from a spell carries the spell's name and the level it was cast at. Saves against it count as saves against a spell, and Dispel Magic goes by the level: up to 3, or the slot used, ends at once, and a higher one takes the caster's check, DC 10 plus the level. One put on by hand is matched by its name.

**No DM (agreed; only three questions do it so far).** The players hold the DM's switches, and every question has a suggested answer that happens by itself.

**How the suggested answer is found**

1. If the 2024 rules answer it, that is the answer.
2. If a switch covers it, the switch answers.
3. If the program can work it out from the map or the sheets, it does.
4. If the rules give a roll for it, roll it.
5. If none of these, the answer that lets play go on and changes the least.
6. If it is story or role play, there is no suggested answer. The players decide together.

A question shows its suggested answer to a DM as the first button, marked. If an answer can't be undone, the DM is always asked while one is at the table.

**Every question the DM gets now.** Waits means nothing happens until the DM is back. Playing alone with no session, the same questions come to you instead (RULE-4).

| Question | Suggested answer | DM away from a session, today |
| --- | --- | --- |
| Climbing a hard wall | The wall's own check | Built |
| Climbing with full hands | Free a hand first | Built |
| Haggling | One try, DC 15 or its Intelligence if higher | Built |
| Jumping over or onto something | Low obstacle, a quarter of the jump's length or less: clears it with a DC 10 Strength (Athletics) check. Higher than the jump: it can't | Waits |
| Falling | It falls the full distance | Waits |
| Pushed into a hazard | It takes effect | Waits |
| Tossing an item | Caught if within reach of a normal throw and a hand is free | Waits |
| Thin ice | Compare the weight on it with what it holds; if it can't be known, it holds | Waits |
| Influencing a creature | Hesitant: DC 15 or its Intelligence, whichever is higher | Waits |
| Moving time on for a Ritual or a task | Yes, by that long | Waits |
| Advantage on a save if you are fighting it | Yes, if it has been attacked or hurt by that side in this fight | The roller decides |
| Cover on a Dexterity save | Worked out on the map | Partly |
| Legendary Resistance | Not decided: too early (Lincoln, Dec 25). The worry is a creature wasting it on minor things | Waits. With a DM, it is offered on every failed save and the DM decides |
| A creature's Reaction | Used the first time its trigger happens | Waits |
| What a spell reveals | What the program knows from the map and the sheets; the rest is story | Waits |
| A player joining | Everyone at the table can accept | Waits |
| Whose turn a monster takes | It fights by its own instructions (agreed, RULE-6) | By hand |

## 10. Fix list

**How it works.** Each entry has a code that never changes. The code is also written in the program next to the spot, as FIX and the code, so searching for it finds the place. When one is fixed, its test is added and it is moved to the list of what is new.

**How to fix one:** find what it should be in this document; find the nearest thing that does it right; rebuild it that way; test it with the thing next to it; look at the screen; update the Content Pack instructions.

**The drop test (Lincoln, Dec 23 2026).** Take each feature, item, prop and spell as if it were new, and answer "Adding anything new" for it from the rules alone, without looking at how it is built now. Then compare. The same: leave it. Different: rebuild it to match. If the rules don't give one answer, or the rule itself looks wrong, don't guess and don't make an exception: give it a REVIEW code below, because the rule has to change first.

**Order:** wrong by the rules first, then does nothing, then missing, then tidy.

### Wrong by the rules

Every one found so far is fixed (Dec 24). What was left over from them is in the lists below.

### Does nothing, or only half

| Code | What is wrong | What it should be |
| --- | --- | --- |
| RULE-3 | 3 of the 17 DM questions answer themselves when the DM is away from a session | All of them, by section 9 |
| RULE-4 | The program doesn't know what playing without a DM is. On your own, your screen counts as the DM's, so it asks you everything and never uses a suggested answer. In a session, falling, resting, travel, weather, mounts, dropping what you hold and passing time run only on the DM's screen, so with the DM gone they stop | The opening screens (picture sent Dec 24): create or join a session, then upload a character or say you are the DM. With nobody the DM, load a map with its monsters on it and everyone plays. Falling, travel and mounts work by themselves. The players pass time and rest when they choose. The weather is what was set in Build before play, and Build is the only place to change it. Build is off in an adventure somebody else made, and on in a game the players built themselves. The suggested answers are used (agreed) |

### Missing

| Code | What is missing |
| --- | --- |
| SCENE-1 | Weather's remaining options |
| SIZE-1 | For later (Lincoln, Dec 27 2026): how big every item is, so a container could fill up. For now a thing goes in if it fits by its size, whatever is in there already |
| RULE-6 | How creatures fight with no DM: general modes, and a chosen handful with their own style, picked when the ready-made sessions are made. Whether one runs away when it is losing comes from what it is, its Intelligence among other things. Not before the fixes, floors, weather and advanced props are done and Lincoln says so |
| CONTENT-1 | Map items in Content Packs |

### Tidy: works, but not by the system

| Code | What is wrong | What it should be |
| --- | --- | --- |
| MAP-1 | Sight, light, cover, fire and storms each look for walls in their own way | One place answers the five questions in section 3, and all of them ask it |
| CHAR-3 | About 16 rules look for a name: Wild Shape, Hunter's Mark, Hex, Sleep, Animate Objects, some Reactions, which weapons a Barbarian or Rogue can master, Expertise, a class's tools, a Wizard's Memorize Spell, and the Epic Boons | They look for what the thing does, so a homebrew one works the same. Silence, Spider Climb, reactions to a fall and the light of spells do |
| UI-2 | Class tables are written twice, in the builder and in the rules file | Once |
| LIVE-1 | Whether somebody may change a thing in a session is checked by the program, not by the database | The database checks it too |

### Rule updates to review

These don't fit the rules as they are written. Each needs a rule changed or added, and Lincoln's yes, before the things it touches are rebuilt.

| Code | What doesn't fit | Suggested rule |
| --- | --- | --- |
| REVIEW-1 | Shelves, racks, desks and stalls hold things | Agreed. In section 7 |
| REVIEW-2 | Curtains, tent flaps, shackles and stocks open | Agreed. In section 7, as two states |
| REVIEW-3 | Liquids | Agreed. In section 7. A thing with a liquid in it can still be broken |
| REVIEW-4 | Weight | Agreed. In section 7 |
| REVIEW-5 | Things made of more than one piece | Agreed, all four (Dec 24). A new kind may be added, or one of these changed, if something doesn't fit, as long as everything else still works with it. In section 7 |
| REVIEW-6 | The new questions for props | Agreed. In section 7 |
| REVIEW-7 | Squeezing through a gap one size too small | Settled (Dec 24): it stays. The 2024 books leave it out, but it is in the older free rules (SRD 5.1), which are credited. Moving costs 1 extra foot per foot, and while part of its space is wall it has Disadvantage on attacks and Dexterity saves, and attacks against it have Advantage |

### What has been checked, and how

| Part | Checked |
| --- | --- |
| Every map item's menu | All 467, opened in Play and in Build, and each one's Armor Class, Hit Points and break DC, by `test_allprops` (Dec 24) |
| Every rule has a route | All 177 rules, every feature with a choice in it, and everything they name, by `src/check-rules.js`. Every menu of every class at level 20 opened and compared with the rules (Dec 24) |
| Prices and weights | Every weapon, armor, tool and piece of gear against the official tables, name by name (Dec 24). Fourteen were wrong and are fixed |
| Numbers | All 339 spells (level, school, classes, range, time, parts, length), all 330 creatures (Armor Class, Hit Points, Challenge Rating), every weapon, every class table and who can attune to each item, against a separate copy of the official rules (Dec 24) |
| Class and subclass features | Every one's rules text against its code: actions, dice, saves, DCs, conditions, damage, rests. What didn't match was looked at by hand |
| Species traits and feats | Every one's rules text against its code, by hand |
| Magic items | All 348, the same way as features |
| Spells | All 339: dice, saves, conditions and damage types. All 125 notes about the map gone through (Dec 27): what the map can do, it does |
| Stat blocks | Every action, run through the program, and what each does on a hit or a failed save compared with its text |
| Map items | All 469: size, material, colors, openness, states, holding, light |
| Drawings | Every map item drawn in all three views. None fails, and all fit their real size |
| Rules | Every switch, against the code |
| DM questions | Every one found in the code |
| Conditions, attack rolls, damage, Hit Points, dying, resting, passing time | Read line by line, and checked against the 2024 rules |
| Vehicles, mounts, NPCs, hiring, shops, haggling, travel, crafting, downtime, sessions, trackers, notes, stat block editor | Read line by line |
| Each prop's options | All 469 against the questions in section 7: opens, locks, holds things, gives light, same options across a family, material, weight |
| What the builder makes against what the table keeps | Every feature, item and spell (1,573 of them) and every standing ability, by machine: nothing it does is lost on the way (Dec 24) |
| Using features at the table | Characters made in the builder, taken to a fight, and their features and weapons used one by one (Dec 24) |
| How it is coded | The whole program searched by machine for rules tied to names, the same rule worked out in several places, and code that leads nowhere |
| Map movement, climbing, jumping, sight and what players remember | Read |
| The map: how it is drawn, its tools, trays, menus, Ready to Play, targeting, and the DM Controls | Read line by line (Dec 24). What was wrong is fixed |
| The pictures of the items | Every one of the 467 drawn in 35,898 ways by machine (each view, turn, state, material, worn, broken, small, big), by `test_art` (Dec 24) |
| The Character Builder's Identity, Abilities, Skills, Combat, Features, Spells, Inventory and Journal tabs, how its numbers are worked out, and the printed sheet | Read, and the score, level and feat limits tried in the running program |
| The combat page's sheet, all its tabs, and the Content Packs tab | Read |
| The boxes that open over the page, turns and Initiative, the questions on screen, the creature cards, the action panel, the log and the dice | Read line by line (Dec 24). What was wrong is fixed |
| Weather | Read line by line, and tried in the running program (Dec 25). What was wrong is fixed |
| Stat block traits | Every trait of all 330 creatures listed. The common ones were never coded, and now are. The mimic, the shield guardian, shape-shifters and vampires came last (Dec 27) |
