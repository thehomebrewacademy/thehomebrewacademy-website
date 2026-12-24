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
| Arrow slit, by the rules (MAP-4) | Stops | Passes | Passes | Three-Quarters Cover |
| Heavy fog, thick leaves | Passes | Stops | Passes | Passes |

**Distance** is the larger of across and up. **Areas** are solid shapes with a height. **Falling** is 1d6 for each 10 feet. The full numbered list of map rules is in the Content Pack instructions, and it is the one to follow.

**Elevation (agreed, being built).** Ground has a height in feet for each square. The surface on top of a building's walls is its next floor. Floors belong to the building and count from its own ground. Open ground is floor one unless heights are set there by hand.

**Weather, rules only for now**

- Weather belongs to the party's travel and to the map at the same time. There is one set of switches.
- Each kind of weather says: what it does to seeing and hearing, what it does to movement, what it does to flames, what it does to whoever is outside, and how often.
- Outside means no roof above. Walls shelter from what blows sideways.
- What strikes does it at the start of a round. What wears you down does it by the hour.
- 2024 numbers are used where there are any. Where there are none the DM's number is used, and it starts at a suggested one.
- What it leaves behind (ice, snow, puddles, fire) is ground, and follows the ground's rules.

**Adding a tool to the map.** It looks, measures or marks: the toolbox on the left, with a key of its own. It makes something: the tray along the bottom. It changes the whole map: that map's Settings. Only the DM may use it: only the DM sees it.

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
- Extra Attack from two classes doesn't add up.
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

**A feature isn't finished until using it does what it says.** Spending the use and showing the text is half done (CHAR-1).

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

**Order to write a magic item:** the item, what it always does, its charges, each spell, then everything else.

## 7. Props

A prop is anything placed on a map that isn't a creature, a wall or ground.

### Every setting follows from the thing itself

| Question | Rule | Options offered |
| --- | --- | --- |
| How big? | Its real size, rounded to 2.5 feet across and deep; real height | Length, depth, height |
| What is it made of? | What most of it is made of | Only materials people really make it from |
| Fragile or resilient? | Resilient if solid or heavy; fragile if hollow, thin or delicate | Both |
| Armor Class, break DC | From the material | A typed number replaces it |
| Hit Points | From size, and fragile or resilient | A typed number replaces it |
| How open is it? | The share of its outline you can't see through | None, it is worked out |
| Does it give cover? | Only if it is solid enough to stop an attack. Soft plants, cloth and paper hide you but give none. Leaves on woody branches give Half Cover at most | None, it is worked out |
| Is it rooted? | Yes if it grows there or is built in | None |
| Can you stand on it? | It can hold the creature and has a flat top 2.5 feet or wider | None, never a setting |
| Is it in the way? | 3 feet or taller and filling most of its square: yes. Lower: Difficult Terrain. Flat: no | None |
| Does it have two states? (agreed, not built) | Any part of it is made to change between two ways: a lid, door or gate, but also a curtain, a tent flap, shackles, a lever, a flame. Broken is not one of them, since everything can be broken | Its two states by name: Closed and Open, Lit and Out, Up and Down |
| Does it lock? | It opens, and real ones have locks | Adds Locked, with a DC of 15 |
| Does it hold things? (agreed, not built) | It is hollow and opens, or it is a basket, sack or cart, or storing or showing things is what it is for: a shelf, rack, desk or stall | What is in it. With no lid or door, everyone can see what is on it |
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
| Can it hold a creature? (agreed, not built) | It is made to: a cage, shackles, stocks | Its escape DC, by the 2024 rules |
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
| Cloth, rope | Leather, soft plants, food, wax | 11 | 10 |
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

### Things with parts

When parts of a thing behave differently, it is made of parts, and each part answers the questions above for itself. The tree is the model.

| Part of a tree | From | Solid | Holds | Sight |
| --- | --- | --- | --- | --- |
| Trunk | Ground to the canopy | Yes | By its thickness; you hang on | Blocks like a pillar |
| Canopy | 10 feet up, or 15 on a tall tree | Half Cover | One size less; you stand | Heavily Obscured |
| Outer 5 feet | Same | No | Tiny only | Lightly Obscured |

Give a thing parts when at least one answer differs between them: a table (a top on legs), a market stall (counter, posts, cloth roof), a tower crane, a ship. Each part says where it is, how high it starts and ends, what it is made of, and how open it is. Whatever only looks different is not a part.

### Things made of more than one piece (proposed)

Ask which of these four it is. The first that fits is the answer.

| It is | How you can tell | Rules |
| --- | --- | --- |
| **Joined** | Its pieces are fixed together: a chest with iron bands, a door with a steel frame | The Armor Class is the material you have to break through. Bands, a frame or plates of something stronger make it Resilient, and its Break DC goes halfway up to the stronger material's. An iron-banded wooden chest: Armor Class 15, Break DC 20 instead of 15 |
| **Packed** | Its pieces sit in a case, roll or box: a tool kit, a game set | The case is what you hit, so its material counts. When the case breaks, the pieces fall out unharmed |
| **Stacked** | Whole things set neatly on each other: crates, hay bales, sacks, firewood, books | Each one has its own Armor Class and Hit Points, and an attack hits one. When a low one breaks, the ones on it fall. Together they block, hide and give cover like one solid thing that size. Anyone can take one, and the stack gets smaller |
| **Piled** | Loose, lying as they fell: coins, bones, rubble, leaves, a heap of weapons | It can't be broken, only scattered, so it has no Armor Class or Hit Points. It is Difficult Terrain. 3 feet or taller, it gives cover like anything else its height, if it is heavy enough to stop an attack. It holds any creature, since the ground is under it. Fire burns it if most of it burns. Anyone can take pieces, and the pile gets smaller |

The weight is all the pieces added up. A stack counts as nearly solid, and a pile as half solid, since the rest is air.

### How the pictures are made

- Everything is drawn by code from its real size in feet, never from a picture file. 20 units to a foot.
- One recipe draws all three views (straight down, three-quarter, oblique). Three-quarter shows the whole top and a quarter of the height. Oblique squashes the top to half and shows just over half the height.
- It has to work in every size, turned four ways, mirrored, in every material and broken.
- Light comes from the upper left.
- Pick one thing that says what it is, and make that part big.
- What was asked for ("make it look like this") sets its shape, its one telling part and its colors. Everything else comes from the table above.
- The full drawing guide is HOW-WE-WORK, section 14.

**Creature tokens** use a picture, or their first letters, in a circle the size of their space. Outline: blue yours, green ally, red hostile, yellow neutral, black defeated. A flyer is drawn higher with its shadow on its real square.

**Advanced props** are props that do something: levers, traps, portals, cranes. The tray is still empty. Each one is an ordinary prop plus four things: what sets it off, any check or save, what happens, and what resets it.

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

**When it gets a switch.** When two sensible tables would play it differently. More than two ways: a list in place of a switch. A switch that does nothing is a mistake (RULE-1).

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
| Legendary Resistance | Used on the first failed save that would stop it from acting | Waits |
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

| Code | What is wrong | What it should be |
| --- | --- | --- |
| COND-1 | A Grappled creature attacks anyone normally | Disadvantage on attack rolls against anyone but the one grappling it |
| COND-2 | A Frightened creature has Disadvantage all the time, and can walk toward what it fears | Only while it can see the source, which the map knows; and it can't willingly move closer |
| COND-3 | Charmed is shown but does nothing | Agreed. For anything that would harm, whoever charmed it is gray and can't be picked. Everyone else can. The charmer's social checks with it get Advantage by themselves. An area that would catch the charmer gives a warning and still goes, because it targets a point. With the house rule Charmed and areas switched on (off to start), that area can't be placed there: a message says "Invalid: target is charming you", with nothing to click |
| COND-4 | An Incapacitated creature rolls Initiative normally | Disadvantage on the roll |
| DMG-1 | Damage is halved by Resistance first, and Uncanny Dodge and Deflect Attacks lower it after | What lowers or halves damage comes first, then Resistance, then Vulnerability |
| MAP-8 | Underwater, crossbows, nets and some thrown weapons shoot normally. That is the 2014 rule | Every ranged weapon attack has Disadvantage in normal range and misses past it |
| MOUNT-1 | A rider saves to stay on only when the mount falls Prone, and the program rolls it | Also when the rider is knocked Prone or the mount is moved against its will. The rider's player rolls |
| MAP-4 | Arrow slits give Total Cover | Three-Quarters Cover |
| CHAR-10 | Ability scores go past 20. A level 8 Fighter can have Strength 24 | 20 is the most, 30 for an Epic Boon or an item that says so. Past that takes Further Customization, in red |
| CHAR-11 | A background's +2 and +1 can both go to the same ability, for +3 | Each goes to a different one |
| CHAR-12 | Levels in two classes can add up to more than 20. Fighter 15 and Barbarian 12 is allowed, and keeps both sets of features | 20 in all |
| CHAR-13 | When multiclassing, feats look only at the first class: its level, its name and whether it casts. A Fighter 1 / Wizard 4 is told Grappler needs level 4 | They look at the whole character |
| REST-1 | A Hit Point Die in the Combat Resolver can give 0 Hit Points with a low Constitution | At least 1 for each die, as the Character Builder already does |
| ITEM-13 | Putting away a +1, +2 or +3 Shield takes off only 2 Armor Class | It takes off all the Shield gives |
| PROP-9 | Picking up a full container deletes what is in it, and its weight leaves that out | The things inside go with it and count toward its weight |
| PROP-10 | What was in a broken container can't be reached until the DM repairs it | It falls to the ground |
| PROP-11 | A player who right-clicks a locked container sees how many things are in it | It says only that it is locked |
| MAP-9 | Jumping over a wall says "A wall is in the way" however low the wall is | The wall's height is compared with the jump, as an item's height already is |
| DMG-2 | Hail, storms and sandstorms take Hit Points on their own path, so they skip Death Ward, and protection against losing Concentration | They use the same damage as everything else |
| PROP-1 | Only 11 map items can hold things. By the question in section 7, about 80 should: the crude, fancy and royal chests and wardrobes, Dresser, desks, shelves, racks, Coffin, Sarcophagus, Cage, Urn, Water trough and more. The list of containers is a list of names, and two names on it don't exist | Holding things follows from the question in section 7. A display case holds only what is set in it |
| PROP-2 | Campfires, torches, braziers, lamp posts, fireplaces and glowing mushrooms give no light. A light has to be placed on top of them | They give light by themselves, with Lit and Out |
| PROP-3 | Living plants count as solid wood: a flower bed has Armor Class 15, and plants give cover like a wall of the same height | A plant material for soft plants (agreed): Armor Class 11, and no cover. They only hide what is behind them, by how thick and tall they are. Trees and shrubs with woody stems stay wood, and only those give cover |
| CHAR-2 | Nature's Ward (Circle of the Land, level 10) and Foe Slayer (Ranger, level 20) change nothing | Nature's Ward: immune to Poisoned, and Resistance by the land chosen. Foe Slayer: Hunter's Mark deals a d10 |
| ITEM-7 | 49 item uses that come back at dawn come back on a Long Rest instead | They come back at dawn. The other 46 already do |
| CHAR-5 | Danger Sense and Aura of Protection keep working while Incapacitated | They stop until it ends, as Evasion already does |
| MON-1 | 40 stat block actions ask for a save and then do nothing on a failure: the metallic dragons' second breaths, a Ghost's Possession, a Gorgon's breath, webs and more | The condition or effect in their text is applied, with its time and repeat save |

### Does nothing, or only half

| Code | What is wrong | What it should be |
| --- | --- | --- |
| CHAR-1 | 27 features spend their use and leave the rest to the player. Among them: Action Surge, Flurry of Blows, Cunning Action, Step of the Wind, Indomitable, Tactical Mind, Cutting Words, Stroke of Luck, Relentless Rage, Persistent Rage, Retaliation, Countercharm, Arcane Recovery, Natural Recovery, Metamagic, Stone's Endurance, Relentless Endurance, Cloud's Jaunt | Using it does what it says: gives the action, rolls again, gives slots back, lowers the damage |
| CHAR-8 | Parts of species traits are missing: Adrenaline Rush doesn't Dash, Halfling Nimbleness and Naturally Stealthy do nothing, Large Form's Advantage on Strength checks is only a note, Powerful Build doesn't raise what you can carry, Hill's Tumble doesn't check the target's size, and the Rock Gnome's device and the High Elf's cantrip swap aren't there | Each part is coded |
| PROP-27 | Fragile or resilient was picked one item at a time, so the same kind of thing differs. Tables are Resilient but all 20 work tables are Fragile. The same goes for beds, desks, wardrobes, workbenches and shelves next to their crude or craft versions, and a grindstone and a cairn are Fragile | It follows the question in section 7 |
| PROP-28 | About 80 growing or fixed things don't count as rooted: bushes, flowers, crops, reeds, kelp, standing stones, steam vents | Rooted if it grows there or is built in |
| PROP-29 | A creature can stand on things with no flat top: a tent, a banner, a crystal ball, a standing mirror, a skull with a candle, a scarecrow | Only on a flat top 2.5 feet or wider that can hold it |
| CHAR-9 | Shadowy Form and Merge with Shadows don't look at the light where the character stands | The map's light turns them on and off |
| PROP-12 | Things can be taken out of a container that is closed | Taking something opens it first |
| PROP-13 | A prop that is picked up and set down becomes a line of text on the ground | It is the same prop again, with its color and material |
| PROP-14 | A prop's Armor Class, Hit Points and break DC are shown, but only the DM can break one, with a button | It can be attacked, or forced with a Strength check |
| PROP-26 | Materials and weights are wrong on many props: a puddle is made of ice, shackles and playing cards of wood, bolts of cloth of wood, a horn of wood, clay pots of stone when pottery breaks like glass. A cage weighs 3,675 lb. and a summoning circle 4,800 | The material follows section 7. Weight counts only the solid part |
| ITEM-10 | Adventuring gear is only text: Acid, Alchemist's Fire, Holy Water, Oil, Net, Caltrops, Ball Bearings, Hunting Trap, Manacles, Chain, Healer's Kit, Antitoxin, Basic Poison, Grappling Hook, Climber's Kit and more | Each has its action, save, damage and uses, and goes on the map if it covers a space |
| ITEM-11 | A torch, lamp or lantern on the sheet gives no light. A light is added on the map by hand | It is lit, glows from whoever holds it, and burns for its time |
| ITEM-1 | 16 magic items have no rules coded, besides the Spell Scrolls. Among them: Ring of Regeneration, Ring of Free Action, Ring of Feather Falling, Ring of Spell Storing, Periapt of Wound Closure, Mithral Armor, Shield of Missile Attraction, Ioun Stones of Mastery, Reserve and Sustenance, and the bags that hold things | Coded by the order in section 6 |
| CHAR-6 | Parts of finished features are missing: Tireless lowering Exhaustion on a Short Rest, Heightened Focus for Flurry of Blows and Step of the Wind, Superior Hunter's Prey, and Fast Wrestler from Grappler | Each part is coded |
| CHAR-7 | Aura of Protection is put on allies and taken off by hand | It follows the Paladin on the map: in the area, you have it |
| ITEM-8 | Items with a rolled number of charges (Luck Blade, Nine Lives Stealer, Necklace of Fireballs, Bag of Beans, the Helm of Brilliance's gems) start with the most they could have | The number is rolled when the item is added |
| ITEM-9 | Parts of finished items are missing: Dragon Scale Mail's Advantage on saves, the Rings of Elemental Command against Elementals, the wrong holder's damage from the two Talismans, the drawbacks of the Robe of Eyes and Ring of X-ray Vision, the Energy Bow's Force damage | Each part is coded |
| NPC-2 | The stat block editor lets you type any creature type, and doesn't work out the Proficiency Bonus from the CR | Type is picked from the 2024 list. The Proficiency Bonus follows the CR until it is changed by hand |
| ITEM-2 | 21 item abilities are only a reminder, such as Ring of Evasion, Luck Blade, Pearl of Power, Scarab of Protection | They change the roll, the slot or the save themselves |
| SPELL-1 | 9 spells say they shed light and put none on the map: Conjure Celestial, Fire Shield, Flame Blade, Flaming Sphere, Prismatic Wall, Shining Smite, Starry Wisp, Sunbeam, Symbol | Their light is coded like the Light spell's |
| SPELL-2 | 130 spells carry a note for a part that needed a map. Many were written before there was one | Go through each: play what the map can do now, keep the note only for what it can't |
| RULE-1 | 143 of the 177 core rules have a switch that changes nothing. Most are definitions (Ally, Creature, Skill) | Definitions lose their switch. Real rules get wired |
| RULE-3 | 3 of the 17 DM questions answer themselves when the DM is away from a session | All of them, by section 9 |
| RULE-4 | The program doesn't know what playing without a DM is. On your own, your screen counts as the DM's, so it asks you everything and never uses a suggested answer. In a session, falling, resting, travel, weather, mounts, dropping what you hold and passing time run only on the DM's screen, so with the DM gone they stop | A "No DM" choice when a table starts. Falling, travel and mounts work by themselves. The players pass time and rest when they choose. The weather is what was set in Build before play, and Build is the only place to change it. Build is off in an adventure somebody else made, and on in a game the players built themselves. The suggested answers are used (agreed) |
| RULE-5 | A few saves roll by themselves: against Sanctuary, on a falling mount, and for too little food | The creature's player gets the roll, as with every other save |
| NPC-1 | An untrained hireling is given the skilled wage | 2 Gold Pieces a day if skilled, 2 Silver Pieces if not, from its trade |
| WEAPON-1 | Push, Cleave and Nick only show a reminder | Push moves the target on the map. Cleave and Nick offer the extra attack |

### Missing

| Code | What is missing |
| --- | --- |
| MAP-2 | Windows that open, close, lock, are picked and are hidden like doors, with a sill to climb and a width that decides who fits |
| MAP-3 | Breaking doors, windows and walls with an object's Armor Class, Hit Points and break DC, and what a smashed wall leaves |
| MAP-5 | Height in the ruler, the area shapes tool and fog from a spell high in the air |
| MAP-6 | Ground height and floors: sight, light, cover, falling, stairs as slopes, the floor switcher, the drawing |
| MAP-7 | Hiding for painted ground and hazards |
| PROP-15 | The rowboat, cart and covered wagon props working as the vehicles of the same name |
| PROP-16 | Loading, aiming and firing the ballista, catapult and cannon |
| PROP-17 | Shackles, stocks, a cage or an iron maiden holding a creature, with a way to escape |
| PROP-18 | Props that do something to a creature that goes into them: giant web, spiked barricade, campfire, forge, steam vent |
| PROP-19 | Words on notice boards, signs, books, gravestones and papers |
| PROP-20 | Water in wells, fountains, troughs and barrels, which can put out a fire |
| PROP-22 | Open and closed for about 28 more props: desks, cabinets, coffins, cages, stoves, curtains, tents. Locks for about 13 of them |
| PROP-23 | Trees with fruit, berry bushes and crops ready to gather from, without the DM setting each one up |
| PROP-24 | Workbenches, forges and tools on the map counting as the tools for crafting |
| PROP-25 | Bells and gongs that ring, and how far away they are heard |
| ITEM-12 | How many of an item you have. You can't own two daggers, or three Potions of Healing |
| PROP-4 | Advanced props: levers, traps, portals, cranes, trapdoors that drop |
| PROP-5 | Props made of parts, beyond the tree. No prop yet uses "solid on one side" |
| ITEM-3 | Loot; thrown items that land; what picking something up costs in a fight |
| ITEM-4 | Containers on the sheet that hold other items and count their weight |
| ITEM-5 | Breaking an item somebody carries |
| SCENE-1 | Waterfalls; weather's remaining options; lava, cliffs and rivers that flow |
| RULE-6 | Instructions for how each creature fights, so it takes its own turns with no DM (agreed; Lincoln will set how they fight) |
| CONTENT-1 | Map items in Content Packs |
| CONTENT-2 | Items from Content Packs in shops, crafting, the DM's Add items box and what can be gathered. Those lists only read the built-in items |

### Tidy: works, but not by the system

| Code | What is wrong | What it should be |
| --- | --- | --- |
| CODE-1 | A saving throw has three paths: against an effect, a repeated save, and one that is asked for. They don't all include the same things. Legendary Resistance works only on the first | One path for every save, and the three ask it |
| CODE-2 | Damage has four paths: dealing damage, changing Hit Points, and two at the start of a round | One path |
| CODE-3 | How much movement is left is worked out in about 17 places | Once, and everything asks it |
| CODE-4 | About 20 rolls are made on their own and not by the shared dice, so Exhaustion, Halfling Luck and effects miss some of them | All use the shared dice |
| CODE-5 | Four settings of an effect are read and then never used, and 18 pieces of code are never used at all | Used, or removed |
| MAP-1 | Sight, light, cover, fire and storms each look for walls in their own way | One place answers the five questions in section 3, and all of them ask it |
| CHAR-3 | About 20 rules look for a name: Silence, Feather Fall, Spider Climb, Wild Shape, Hunter's Mark, Hex, Sleep, Animate Objects, ten Reactions, the spells that shed light, which weapons a Barbarian or Rogue can master, Expertise, a class's tools, a Wizard's Memorize Spell, and the Epic Boons | They look for what the thing does, so a homebrew one works the same |
| CHAR-4 | One setting used by Monk weapons isn't in the Content Pack instructions | Written down, so a homebrew class can use it |
| PROP-6 | 278 of 469 map items have no openness written, so they count as solid blocks. That suits a boulder, not a desk with legs or a tent | Every item has a number |
| PROP-7 | 266 map items have no search words for who would use them | Every item is tagged, or marked as needing none |
| PROP-8 | 86 map items have no list of their parts and colors | Every item has one, or takes it from its family |
| UI-4 | The printed sheet stops at 12 attacks and 20 other actions without saying so | It prints them all |
| UI-1 | 165 places use the browser's own gray pop-up boxes: 26 to type in, 96 yes or no, 43 warnings | The program's own question boxes, with real choices |
| UI-2 | Class tables are written twice, in the builder and in the rules file | Once |
| UI-3 | About 240 buttons have no test name | Each has one, so it can be tested |
| SCENE-2 | There are two weathers: the one that does things, and a line of text on the Trackers page that does nothing | One. The Trackers page shows and changes the real one |
| ITEM-6 | What counts as metal for lightning is found by words such as chain or sword in a name | Every item has a material, and that is what is asked |
| LIVE-1 | Whether somebody may change a thing in a session is checked by the program, not by the database | The database checks it too |

### Rule updates to review

These don't fit the rules as they are written. Each needs a rule changed or added, and Lincoln's yes, before the things it touches are rebuilt.

| Code | What doesn't fit | Suggested rule |
| --- | --- | --- |
| REVIEW-1 | Shelves, racks, desks and stalls hold things | Agreed. In section 7 |
| REVIEW-2 | Curtains, tent flaps, shackles and stocks open | Agreed. In section 7, as two states |
| REVIEW-3 | Liquids | Agreed. In section 7. A thing with a liquid in it can still be broken |
| REVIEW-4 | Weight | Agreed. In section 7 |
| REVIEW-5 | Things made of more than one piece | Proposed. In section 7: joined, packed, stacked or piled |
| REVIEW-6 | The new questions for props | Agreed. In section 7 |

### What has been checked, and how

| Part | Checked |
| --- | --- |
| Class and subclass features | Every one's rules text against its code: actions, dice, saves, DCs, conditions, damage, rests. What didn't match was looked at by hand |
| Species traits and feats | Every one's rules text against its code, by hand |
| Magic items | All 348, the same way as features |
| Spells | All 339: dice, saves, conditions and damage types. Nothing wrong beyond SPELL-1 and SPELL-2 |
| Stat blocks | Every action, run through the program |
| Map items | All 469: size, material, colors, openness, states, holding, light |
| Drawings | Every map item drawn in all three views. None fails, and all fit their real size |
| Rules | Every switch, against the code |
| DM questions | Every one found in the code |
| Conditions, attack rolls, damage, Hit Points, dying, resting, passing time | Read line by line, and checked against the 2024 rules |
| Vehicles, mounts, NPCs, hiring, shops, haggling, travel, crafting, downtime, sessions, trackers, notes, stat block editor | Read line by line |
| Each prop's options | All 469 against the questions in section 7: opens, locks, holds things, gives light, same options across a family, material, weight |
| How it is coded | The whole program searched by machine for rules tied to names, the same rule worked out in several places, and code that leads nowhere |
| Map movement, climbing, jumping, sight and what players remember | Read |
| The Character Builder's Identity, Abilities, Skills, Combat, Features, Spells, Inventory and Journal tabs, how its numbers are worked out, and the printed sheet | Read, and the score, level and feat limits tried in the running program |
| The combat page's sheet, Main tab | Read |
| Everything else in the code | Searched by machine for rules tied to names, browser pop-ups, old terms and unnamed buttons. Not read line by line |

Still to read closely: the map's drawing and trays, the combat page's other sheet tabs, menus and DM windows, and the Content Packs tab.
