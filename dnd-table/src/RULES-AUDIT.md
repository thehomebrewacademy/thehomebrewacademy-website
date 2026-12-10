# Rules audit: what the Proving Grounds does not play yet

First pass, Dec 10 2026. Checked the 155 entries of the SRD 5.2.1 Rules Glossary (glossary.js) against the code, plus the
Player's Handbook and Dungeon Master's Guide topics the glossary does not cover. Each item says what the rule is, what the
program does now, and what is missing. NOTES.md points here. When an item is built, move it to changelog.js and delete it here.

Status words: MISSING (nothing plays it), PARTIAL (some of it plays), DM (the rules leave it to the DM: a toggle or a note,
not automation), PHASE 2 (waits for objects, doors and traps).

## A. Combat, damage and dying

1. MISSING. Massive damage (instant death). When damage drops a character to 0 Hit Points and the damage left over equals or
   exceeds its Hit Point maximum, it dies. Now: it just goes to 0 and starts Death Saving Throws.
2. PARTIAL. Damage at 0 Hit Points. Any damage is one failed Death Saving Throw (done); a Critical Hit is two (not done: it
   counts one).
3. MISSING. Knocking Out a Creature. When a melee attack would drop a creature to 0 Hit Points, the attacker can leave it at 1
   Hit Point, Unconscious, starting a Short Rest; it wakes when healed or with first aid (DC 10 Wisdom (Medicine)).
4. PARTIAL. Exhaustion. Levels 1 to 5 and their penalties work (-2 per level to D20 Tests, -5 feet of Speed per level, one level
   off per Long Rest). Level 6 (death) is not offered.
5. MISSING. Opportunity Attacks on the map. A creature that leaves a hostile creature's reach without Disengage (and not by
   teleporting or being moved) should give that creature the chance to use its Reaction. Now only Disengage's note exists.
6. MISSING. Surprise. A surprised creature has Disadvantage on its Initiative roll. The DM should be able to mark who is
   surprised when combat starts.
7. PARTIAL. Prone. Attacks against it are chosen by melee (Advantage) or ranged (Disadvantage); the rule goes by distance:
   Advantage within 5 feet, Disadvantage farther away (so a 10-foot reach attack has Disadvantage). Standing up (half the
   Speed) and crawling (each foot costs 1 extra) do not cost movement on the map.
8. PARTIAL. Paralyzed and Unconscious: a hit is a Critical Hit if the attacker is within 5 feet. Now any melee hit counts
   (a 10-foot reach hit should not).
9. MISSING. Ranged attacks in close combat: Disadvantage when a hostile creature that can see you and is not Incapacitated is
   within 5 feet. (Long range Disadvantage is done.)
10. MISSING. Moving a grappled creature: the grappler's movement costs 1 extra foot per foot (unless the creature is Tiny or
    two or more sizes smaller), and the grappled creature moves with it.
11. PARTIAL. Moving through other creatures. An ally's space can be crossed (Difficult Terrain); a hostile creature's space only
    if it is two or more sizes larger or smaller. Check moveCost: it treats enemies as blocking.
12. MISSING. One spell with a spell slot per turn (2024). A creature can expend only one spell slot to cast a spell on each of
    its turns. Not checked; should grey out (with "do it anyway") like the other rules.
13. MISSING. Improvised weapons: 1d4, no proficiency (unless it is like a weapon you are proficient with), thrown 20/60.
14. CHECK. Heavy armor Strength requirement (Speed -10 below it) and armor that gives Disadvantage on Dexterity (Stealth):
    the equipment data says it; confirm the sheet and the Combat Resolver apply both.
15. MISSING. Mounted combat (PHB): mounting and dismounting cost, a controlled mount's Initiative and actions, falling off.
16. MISSING. Underwater combat (PHB): melee Disadvantage without a swim speed (except some weapons), ranged beyond normal range
    misses, Fire Resistance underwater.

## B. Movement and the map

17. MISSING. Climbing, swimming and crawling: each foot costs 1 extra without a Climb or Swim Speed. The map has no way to
    mark climbable or water areas yet (terrain kinds), so this rides with terrain.
18. PARTIAL. Jumping. The sheet shows Long Jump and High Jump distances; the map has no jump move (over a gap or a creature).
19. MISSING. Squeezing into a space for a smaller creature: each foot costs 1 extra; Disadvantage on attacks and Dexterity
    saves; attacks against it have Advantage.
20. MISSING. Flying creatures fall when they have the Prone condition or a Speed of 0, unless they can hover.
21. MISSING. Falling (hazard): 1d6 Bludgeoning per 10 feet (20d6 at most), Prone on landing; into water, a Reaction check
    halves it. Needs elevation (Phase 1.5) to be automatic; a "falls N feet" action would do for now.
22. PHASE 2. Breaking objects (AC and Hit Points by material and size) and Damage Threshold.

## C. Hazards and survival

23. MISSING. Burning: 1d4 Fire at the start of each turn until an action puts it out. Spells and effects that set things on
    fire should be able to give it.
24. MISSING. Suffocation: a creature holds its breath for 1 + its Constitution modifier minutes (at least 30 seconds). Out of
    breath or choking, it gains 1 Exhaustion level at the end of each of its turns; when it can breathe again, it loses all the
    Exhaustion levels it gained from suffocating.
25. MISSING. Dehydration and Malnutrition: Exhaustion for days without enough water or food. Time passing (Pass Time) could
    ask about it; the time panel already counts days.
26. DM. Environmental effects from the DMG (extreme cold and heat, high altitude, frigid water, slippery or thin ice, strong
    wind, heavy precipitation). Candidates for the Weather tray: rain and snow as Lightly Obscured areas with Disadvantage on
    Perception, strong wind for ranged attacks and fog, cold and heat as timed saves.

## D. Rests and time

27. PARTIAL. Long Rest. Benefits are done. Not checked: you need at least 1 Hit Point to start one, and 16 hours must pass
    before the next. Interruptions are the DM's call (a note in Pass Time).
28. DONE, for reference: Short Rest with Hit Point Dice, Long Rest giving back all spent Hit Point Dice (2024).

## E. Social and exploration

29. PARTIAL. Influence and attitudes. The Influence action rolls and notes the DC (15 or the creature's Intelligence). NPC
    attitudes (Friendly, Indifferent, Hostile) are not tracked; a creature setting for it would let the DC and the outcome
    follow the rules.
30. DM. Travel pace (fast, normal, slow) and what it does to Perception and Stealth; marching order; chases. A pace switch in
    Pass Time is the easy part.
31. PARTIAL. Ready. The action is taken and noted; the trigger does not prompt anyone when it happens. A "readied" marker
    with a button to spend the Reaction when the DM says the trigger happened would cover it.

## F. Left to the DM or the content (notes, not automation)

32. DM. Simultaneous Effects (the creature whose turn it is chooses the order), Possession, Telepathy, Illusions (an
    Investigation check to see through), Curses: these work through the features and spells that cause them. Keep notes in
    the Rules Index; build only where a feature needs it.
33. DM. The DMG's optional rules: offer each as a toggle in Table rules once Lincoln picks which ones the table wants.
    House rules from Content Packs with a "toggle" need code for that toggle (today only fullSwap).
34. PHASE 2. Traps, doors and locks (Thieves' Tools), objects, hidden things found by Search or Passive Perception.

## Order to build (suggested)

1. The quick rules fixes in A: massive damage, crit at 0 Hit Points, Exhaustion 6, Prone by distance, auto-crit within 5 feet,
   ranged in close combat, one slot spell per turn, Surprise, improvised weapons, Long Rest limits. Small and self-contained.
2. Opportunity Attacks, then movement costs on the map (stand up, crawl, drag a grappled creature, squeeze, moving through
   creatures), then flying creatures falling.
3. Knocking Out, Burning, Suffocation, Dehydration and Malnutrition, Falling.
4. Mounted and underwater combat.
5. Weather and travel (with the DM's choices), NPC attitudes, Ready triggers.
6. Phase 2 items (objects, doors, traps) and elevation take falling, breaking and climbing the rest of the way.
