import json, re, subprocess
names = json.loads(subprocess.check_output(['node','-e',"global.window={}; require('./glossary.js'); console.log(JSON.stringify(window.HBA_GLOSSARY.map(e=>e.n)))"]))
def cat(n):
    if '[Condition]' in n or n in ('Condition',): return 'Conditions'
    if '[Action]' in n or n in ('Action','Bonus Action','Reaction'): return 'Actions'
    if '[Area of Effect]' in n or n=='Area of Effect': return 'Areas of Effect'
    if '[Hazard]' in n or n in ('Hazard','Breaking Objects','Damage Threshold'): return 'Hazards and Objects'
    if '[Attitude]' in n or n in ('Attitude',): return 'Social'
    if n in ('Blindsight','Bright Light','Darkness','Darkvision','Dim Light','Heavily Obscured','Lightly Obscured','Tremorsense','Truesight','Passive Perception','Telepathy'): return 'Senses and Light'
    if n in ('Burrow Speed','Climb Speed','Fly Speed','Swim Speed','Climbing','Crawling','Difficult Terrain','Flying','Hover','High Jump','Long Jump','Jumping','Swimming','Speed','Teleportation','Occupied Space','Unoccupied Space','Size'): return 'Movement and Space'
    if n in ('Damage','Damage Roll','Damage Types','Resistance','Vulnerability','Immunity','Healing','Hit Points','Hit Point Dice','Temporary Hit Points','Bloodied','Dead','Death Saving Throw','Stable','Knocking Out a Creature'): return 'Damage, Healing and Dying'
    if n in ('Attack Roll','Armor Class','Cover','Critical Hit','Initiative','Opportunity Attacks','Reach','Surprise','Unarmed Strike','Improvised Weapons','Weapon','Weapon Attack','Grappling','Ally','Enemy','Target'): return 'Combat'
    if n in ('Cantrip','Concentration','Ritual','Spell','Spell Attack','Spellcasting Focus','Magical Effect','Illusions','Curses','Shape-Shifting','Possession'): return 'Magic'
    if n in ('Ability Check','D20 Test','Advantage','Disadvantage','Difficulty Class','Saving Throw','Save','Proficiency','Expertise','Skill','Heroic Inspiration','Round Down','Simultaneous Effects','Ability Score and Modifier'): return 'Rolls and Tests'
    if n in ('Armor Training','Attunement','Carrying Capacity','Object'): return 'Equipment'
    if n in ('Long Rest','Short Rest','Per Day'): return 'Resting and Time'
    return 'The Game'
DMG = {'Burning [Hazard]','Dehydration [Hazard]','Falling [Hazard]','Malnutrition [Hazard]','Suffocation [Hazard]','Hazard','Breaking Objects','Damage Threshold','Object','Curses','Encounter','Experience Points','Challenge Rating','Monster','Stat Block','Nonplayer Character','Adventure','Campaign','Attitude','Friendly [Attitude]','Indifferent [Attitude]','Hostile [Attitude]','Influence [Action]','Possession','Illusions','Teleportation','Shape-Shifting'}
# what the program plays with a switch (the code checks ruleOn for these)
PLAYS = {'cover','difficult-terrain','exhaustion-condition','opportunity-attacks','surprise','death-saving-throw','knocking-out-a-creature','prone-condition','paralyzed-condition','unconscious-condition','improvised-weapons','long-rest','burning-hazard','suffocation-hazard','dehydration-hazard','malnutrition-hazard','falling-hazard','grappling','crawling','climbing','swimming','flying','lightly-obscured','concentration','heroic-inspiration',
  'instant-death','one-spell-with-a-spell-slot-per-turn','ranged-attacks-in-close-combat','long-range','moving-around-other-creatures','squeezing','mounted-combat','underwater-combat','dropping-prone-and-standing-up'}
def slug(n): return re.sub(r'[^a-z0-9]+','-',n.lower().replace('[','').replace(']','')).strip('-')
rules=[]
for n in names:
    rules.append({'id': slug(n), 'name': n, 'cat': cat(n), 'books': ['glossary','phb'] + (['dmg'] if n in DMG else []), 'gloss': n})
extra = [
 ('Instant Death', 'Damage, Healing and Dying', ['phb'], 'When damage reduces you to 0 Hit Points and damage remains, you die if the remainder equals or exceeds your Hit Point maximum.'),
 ('One Spell with a Spell Slot per Turn', 'Magic', ['phb'], 'On a turn, you can expend only one spell slot to cast a spell.'),
 ('Ranged Attacks in Close Combat', 'Combat', ['phb'], 'A ranged attack roll has Disadvantage if you are within 5 feet of an enemy who can see you and who does not have the Incapacitated condition.'),
 ('Long Range', 'Combat', ['phb'], 'A ranged attack beyond its normal range, out to its long range, has Disadvantage; beyond long range it cannot hit.'),
 ('Moving Around Other Creatures', 'Movement and Space', ['phb'], "You can move through an ally's space, a creature with the Incapacitated condition, or a creature two sizes larger or smaller than you; another creature's space is Difficult Terrain for you, and you can't end your move there willingly."),
 ('Squeezing', 'Movement and Space', ['phb'], 'A creature can squeeze through a space for a creature one size smaller: each foot costs 1 extra foot, and it has Disadvantage on attack rolls and Dexterity saving throws while attack rolls against it have Advantage.'),
 ('Dropping Prone and Standing Up', 'Movement and Space', ['phb'], 'You can drop Prone without using movement. Standing up costs movement equal to half your Speed.'),
 ('Mounted Combat', 'Combat', ['phb'], 'Mounting or dismounting costs movement equal to half your Speed; a controlled mount acts on your Initiative and can only Dash, Disengage or Dodge.'),
 ('Underwater Combat', 'Combat', ['phb'], 'Underwater, a melee weapon attack has Disadvantage without a Swim Speed unless the weapon deals Piercing damage; a ranged weapon attack beyond normal range misses, and within it has Disadvantage unless it is a crossbow, a net, or a thrown weapon like a javelin; creatures underwater have Resistance to Fire damage.'),
 ('Travel Pace', 'Exploration', ['phb', 'dmg'], 'Fast: 4 miles an hour, 30 a day, with Disadvantage on Wisdom (Perception or Survival) and Dexterity (Stealth) checks. Normal: 3 miles an hour, 24 a day, with Disadvantage on Dexterity (Stealth) checks. Slow: 2 miles an hour, 18 a day, with Advantage on Wisdom (Perception or Survival) checks.'),
 ('Environment: Extreme Cold', 'Hazards and Objects', ['dmg'], ''), ('Environment: Extreme Heat', 'Hazards and Objects', ['dmg'], ''), ('Environment: Frigid Water', 'Hazards and Objects', ['dmg'], ''),
 ('Environment: Heavy Precipitation', 'Hazards and Objects', ['dmg'], ''), ('Environment: High Altitude', 'Hazards and Objects', ['dmg'], ''), ('Environment: Slippery Ice', 'Hazards and Objects', ['dmg'], ''),
 ('Environment: Strong Wind', 'Hazards and Objects', ['dmg'], ''), ('Environment: Thin Ice', 'Hazards and Objects', ['dmg'], ''), ('Environment: Deep Water', 'Hazards and Objects', ['dmg'], ''),
 ('Traps', 'Hazards and Objects', ['dmg'], ''), ('Chases', 'Exploration', ['dmg'], ''), ('Poison', 'Hazards and Objects', ['dmg'], ''),
]
for n, c, b, t in extra: rules.append({'id': slug(n), 'name': n, 'cat': c, 'books': b, **({'text': t} if t else {})})
for r in rules: r['plays'] = r['id'] in PLAYS
missing = PLAYS - {r['id'] for r in rules}
print('rules', len(rules), 'plays', sum(r['plays'] for r in rules), 'unknown ids', missing)
out = "// The core rules, each with its own switch (DM Controls, Core Rules). books: where it appears (glossary: the SRD 5.2.1 Rules Glossary;\n// phb: the Player's Handbook; dmg: the Dungeon Master's Guide). A rule in several books is one switch. plays: switching it off\n// changes what the Combat Resolver does (the code asks ruleOn(id)); otherwise the switch marks it off for the table.\n// Book placement for the DMG is a first pass: check it in the rules audit. Generated from glossary.js plus the PHB and DMG rules below it.\nwindow.HBA_CORE_RULES = " + json.dumps(rules, indent=0).replace('\n','') + ";\n"
open('core-rules.js','w').write(out)
