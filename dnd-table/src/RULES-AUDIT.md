# Rules audit: what the Proving Grounds does not play or hold yet

Second pass, Dec 15 2026. The first pass (Dec 10) listed 34 items; most of its sections A to C were built since (see changelog.js).
This pass compared every name in the SRD 5.2.1 with the program's data, and the Dungeon Master's Guide's published table of
contents with the code. When an item is built, move it to changelog.js and delete it here.

Status words: MISSING (nothing plays it), PARTIAL (some of it plays), DM (left to the DM: a switch or a note), TEXT (in the Rules list, but nothing plays it).

## Complete against the SRD 5.2.1 (by name)

339 spells, 330 stat blocks, every magic item, 155 glossary entries, 232 class and subclass features, 17 feats, 4 backgrounds, 9 species,
14 poisons and 8 example traps. This checks that each is there, not that each plays correctly.

## Missing from the SRD's own Gameplay Toolbox

1. MISSING. The three example magical contagions (Cackle Fever, Sewer Plague, Sight Rot) and the rule for recovering from one.
2. MISSING. Fear and Mental Stress effects (save DCs, damage, prolonged effects).
3. MISSING. Combat encounter difficulty: the Experience Point budget by level and party size.
4. TEXT. Travel pace, and what it does to Perception and Stealth.
5. TEXT. Environmental effects: extreme cold and heat, frigid water, heavy precipitation, high altitude, slippery and thin ice, strong wind.
6. CHECK. The Animated Object, Giant Fly and Avatar of Death stat blocks come with their spell or items; confirm each arrives as a creature in play.

## Still open from the first pass

7. TEXT. Influence and NPC attitudes (Friendly, Indifferent, Hostile): not set per creature, so they change nothing.
8. PARTIAL. Ready: noted on the creature, with no button that fires it when the trigger happens.
9. PARTIAL. Jumping: distances are on the sheet; the map has no jump move.
10. PARTIAL. Squeezing: costs movement; its Disadvantage and Advantage are not applied.
11. DONE, for reference: armor's Strength requirement (Speed -10) and its Disadvantage on Stealth.

## Dungeon Master's Guide, not in the program

12. TEXT. Chases.
13. MISSING. Mobs, siege equipment, explosives, renown, marks of prestige, supernatural gifts, settlements.
14. MISSING. Bastions (its own chapter).
15. MISSING. Treasure: random magic items, gems and art objects, sentient items, artifacts' extra properties.
16. CHECK. Gritty Realism and Spell Points are labeled as Dungeon Master's Guide (2024) rules. The 2024 book's table of contents lists neither;
    they come from the 2014 book. They probably belong under Common House Rules.

## Creating an NPC

17. PARTIAL. Level changes only how high its spells go. Its Challenge Rating, Hit Points, Proficiency Bonus, attacks and ability scores stay the stat block's.
18. PARTIAL. The spell list is for hire only: the NPC can't cast it in combat (its stat block's own spells work).
19. WRONG. Its spell list reaches outside its class when the theme runs short: a Wizard can get Mass Cure Wounds or Holy Aura. npcSpells should use the class list before the theme alone.
20. MISSING. Who it is: appearance, personality, alignment, what it wants, a secret. Today there is one Notes box.
21. MISSING. Species changes nothing but the description (no Darkvision, Speed, size or traits).
22. WRONG. Bard under Adventurers uses the Entertainment Bard's entry (NPC_PROF keeps one entry per name), so it is added as Townsfolk.

## Books that are not the SRD

The Player's Handbook holds more than rules: 36 more subclasses, 1 species, 12 backgrounds, 58 feats and 52 spells. The program ships none of them
(legal policy, HOW-WE-WORK.md section 2). People who own a book add it with a Content Pack.
