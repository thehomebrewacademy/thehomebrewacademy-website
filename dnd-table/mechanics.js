// Copyright (c) 2025-2026 The Homebrew Academy. All rights reserved. See COPYRIGHT.md. SRD 5.2.1 content is CC BY 4.0.
// How each built-in class feature, subclass feature and species trait works, in the same format a Content Pack uses
// for its "abilities". The rules text itself lives in rules.js. Load this file after rules.js.
//
// An entry can change the sheet's numbers (statics), give something to activate (activation, roll, damage, onUse...),
// define a pool of uses (resource), or offer a choice (options). A value that changes with level can be written as a
// list of 20 values, one per level. See the Content Pack prompt for every field.
(function () {
  const R = window.HBA_RULES || { classes: {}, species: {} };
  const table = (cls, key) => ((R.classes[cls] || {}).table || {})[key] || [];
  const min = (n) => ({ amount: n, unit: "minutes" }), rounds = (n) => ({ amount: n, unit: "rounds" }), hours = (n) => ({ amount: n, unit: "hours" });
  const cls = (c, level, name, rest) => ({ name, grantedBy: { type: "class", name: c, level }, ...rest });
  const sub = (c, s, level, name, rest) => ({ name, grantedBy: { type: "subclass", name: s, class: c, level }, ...rest });
  const spc = (s, name, rest, level) => ({ name, grantedBy: { type: "species", name: s, level: level || 1 }, ...rest });
  const lin = (s, option, name, rest, level) => ({ name, grantedBy: { type: "lineage", species: s, name: option, level: level || 1 }, ...rest });
  const dice = (list, sides, plus) => list.map((n) => `${n}d${sides}${plus || ""}`);        // [2,2,3] -> ["2d6","2d6","3d6"]
  const byLevel = (pairs) => { const out = []; let v = 0; for (let l = 1; l <= 20; l++) { if (pairs[l] != null) v = pairs[l]; out.push(v); } return out; };
  const spellsAt = (map) => ({ spells: map }); // {3:[...], 5:[...]} always prepared from that level
  const M = [];
  // One Metamagic option: what it costs, and what it does to the next spell (or to the roll just made)
  const meta = (name, cost, does, text) => ({ name, activation: "free", target: "self", roll: "none", uses: { pool: "Sorcery Points", cost }, text, ...(does.changeRoll ? does : { ...(does.choices ? { choices: does.choices } : {}), onUse: { effects: [{ name, duration: rounds(1), nextSpell: does.nextSpell, note: does.note || "It goes on the next spell cast this turn that it can change." }] } }) });
  // Tools and languages to choose from. first: only for the class a character started with. extra: only for a class taken later.
  const INSTRUMENTS = ["Bagpipes", "Drum", "Dulcimer", "Flute", "Horn", "Lute", "Lyre", "Pan Flute", "Shawm", "Viol"];
  const ARTISAN = ["Alchemist's Supplies", "Brewer's Supplies", "Calligrapher's Supplies", "Carpenter's Tools", "Cartographer's Tools", "Cobbler's Tools", "Cook's Utensils", "Glassblower's Tools", "Jeweler's Tools", "Leatherworker's Tools", "Mason's Tools", "Painter's Supplies", "Potter's Tools", "Smith's Tools", "Tinker's Tools", "Weaver's Tools", "Woodcarver's Tools"];
  const GAMES = ["Dice Set", "Dragonchess Set", "Playing Card Set", "Three-Dragon Ante Set"];
  const pickTool = (label, count, list) => ({ options: { label, count, choices: list.map((t) => ({ name: t, statics: { proficiencies: { tools: [t] } } })) } });
  const STANDARD_LANGUAGES = ["Common Sign Language", "Draconic", "Dwarvish", "Elvish", "Giant", "Gnomish", "Goblin", "Halfling", "Orc"];
  // A species whose spells use Intelligence, Wisdom or Charisma: the player chooses which
  const speciesAbility = { label: "Spellcasting ability", choices: ["Intelligence", "Wisdom", "Charisma"].map((a) => ({ name: a, statics: { speciesSpellAbility: a } })) };
  const legacy = (s, option, statics, freeCast) => lin(s, option, `${option} ${s === "Tiefling" ? "legacy" : "lineage"}`, { statics: { ...statics, freeCast: freeCast || 1 }, options: speciesAbility });
  M.push(
    { name: "Languages", grantedBy: { type: "character" }, options: { label: "Language", count: 2, choices: STANDARD_LANGUAGES.map((l) => ({ name: l, statics: { languages: [l] } })) } },
    cls("Bard", 1, "Musical Instruments", { onlyFirstClass: true, ...pickTool("Tool proficiency", 3, INSTRUMENTS) }),
    cls("Bard", 1, "Musical Instrument", { onlyExtraClass: true, ...pickTool("Tool proficiency", 1, INSTRUMENTS) }),
    cls("Monk", 1, "Monk Tools", { onlyFirstClass: true, ...pickTool("Tool proficiency", 1, ARTISAN.concat(INSTRUMENTS)) }),
    cls("Druid", 1, "Druid Tools", { onlyFirstClass: true, statics: { proficiencies: { tools: ["Herbalism Kit"] } } }),
    cls("Rogue", 1, "Rogue Tools", { statics: { proficiencies: { tools: ["Thieves' Tools"] } } })
  );
  // Expertise. expertiseSkills: only one of these
  M.push(
    cls("Rogue", 1, "Expertise", { statics: { expertise: byLevel({ 1: 2, 6: 4 }) } }),
    cls("Bard", 2, "Expertise", { statics: { expertise: byLevel({ 1: 2, 9: 4 }) } }),
    cls("Ranger", 9, "Expertise", { statics: { expertise: 2 } }),
    cls("Wizard", 2, "Scholar", { statics: { expertise: 1, expertiseSkills: ["Arcana", "History", "Investigation", "Medicine", "Nature", "Religion"] } })
  );
  window.HBA_TOOL_KINDS = { "gaming set": GAMES, "musical instrument": INSTRUMENTS, "artisan's tools": ARTISAN }; // a background that gives "one kind of Gaming Set" lets the player choose

  /* ───────────── BARBARIAN ───────────── */
  const rageDmg = table("Barbarian", "rage_damage_bonus");
  const rage = (o) => ({ name: "Rage", duration: min(10), resistDamage: ["Bludgeoning", "Piercing", "Slashing"], damageBonus: rageDmg, damageBonusFor: "Strength", advantageOnSaves: "Strength", advantageOnChecks: "Strength", cannotCastSpells: true, breaksConcentration: true, ...o });
  M.push(
    cls("Barbarian", 1, "Rage", { notInHeavyArmor: true, resource: { name: "Rage", max: table("Barbarian", "rage_count"), recharge: "long", shortRegain: 1 },
      activation: "bonus", target: "self", roll: "none", uses: { pool: "Rage", cost: 1 },
      onUse: { effects: [rage({ endsWhenIncapacitated: true, endsUnlessUsed: true, note: "Each turn you attack an enemy, make one save, or take a Bonus Action to keep it going." })] },
      atLevel: { 15: { onUse: { effects: [rage({ endsWhenIncapacitated: "unconscious", note: "It lasts the whole 10 minutes, unless you are Unconscious or put on Heavy armor." })] } } } }),
    cls("Barbarian", 1, "Weapon Mastery", { statics: { weaponMasteries: table("Barbarian", "weapon_mastery"), masteryOf: "melee" } }),
    cls("Barbarian", 1, "Unarmored Defense", { statics: { acBase: { formula: "10+DEX+CON", shield: true } } }),
    cls("Barbarian", 2, "Danger Sense", { statics: { saveAdvantage: ["Dexterity"], unlessIncapacitated: true } }),
    cls("Barbarian", 2, "Reckless Attack", { activation: "free", target: "self", roll: "none",
      onUse: { effects: [{ name: "Reckless Attack", duration: rounds(1), attackAdvantage: "Strength", attacksAgainstHaveAdvantage: true }] } }),
    cls("Barbarian", 3, "Primal Knowledge", { statics: { skillPicks: { class: 1 } } }),
    cls("Barbarian", 5, "Extra Attack", { statics: { passives: { attacks: 2 } } }),
    cls("Barbarian", 5, "Fast Movement", { statics: { speed: { formula: 10, when: "noHeavy" } } }),
    cls("Barbarian", 7, "Feral Instinct", { statics: { passives: { initiativeAdvantage: true } } }),
    cls("Barbarian", 9, "Brutal Strike: Forceful Blow", { feature: "Brutal Strike", activation: "free", target: "creature", roll: "none", damage: [{ dice: byLevel({ 9: "1d10", 17: "2d10" }), type: "" }],
      text: "Use after a hit with a Strength-based attack on which you gave up Reckless Attack's Advantage. The target is pushed 15 feet straight away from you. You can then move up to half your Speed straight toward the target without provoking Opportunity Attacks." }),
    cls("Barbarian", 9, "Brutal Strike: Hamstring Blow", { feature: "Brutal Strike", activation: "free", target: "creature", roll: "none", damage: [{ dice: byLevel({ 9: "1d10", 17: "2d10" }), type: "" }],
      onUse: { effects: [{ name: "Hamstring Blow", duration: rounds(1), speed: -15 }] } }),
    cls("Barbarian", 13, "Brutal Strike: Staggering Blow", { feature: "Improved Brutal Strike", activation: "free", target: "creature", roll: "none", damage: [{ dice: byLevel({ 13: "1d10", 17: "2d10" }), type: "" }],
      onUse: { effects: [{ name: "Staggering Blow", duration: rounds(1), note: "Disadvantage on the next saving throw it makes, and it can't make Opportunity Attacks." }] } }),
    cls("Barbarian", 13, "Brutal Strike: Sundering Blow", { feature: "Improved Brutal Strike", activation: "free", target: "creature", roll: "none", damage: [{ dice: byLevel({ 13: "1d10", 17: "2d10" }), type: "" }],
      onUse: { effects: [{ name: "Sundering Blow", duration: rounds(1), note: "The next attack roll made by another creature against it gains a +5 bonus." }] } }),
    cls("Barbarian", 11, "Relentless Rage", { activation: "free", target: "self", roll: "none", atZeroHitPoints: { hitPoints: "2*LEVEL", dc: 10, dcStep: 5, ability: "Constitution", needsEffect: "Rage" } }),
    cls("Barbarian", 15, "Persistent Rage", { activation: "free", target: "self", roll: "none", regain: { pool: "Rage", amount: 9 }, uses: { max: 1, recharge: "long" } }),
    cls("Barbarian", 20, "Primal Champion", { statics: { scores: { Strength: 4, Constitution: 4 }, scoresMax: 25 } }),
    sub("Barbarian", "Path of the Berserker", 3, "Frenzy", { activation: "free", target: "creature", roll: "none", damage: [{ dice: rageDmg.map((n) => `${n}d6`), type: "" }] }),
    sub("Barbarian", "Path of the Berserker", 6, "Mindless Rage", { activation: "free", target: "self", roll: "none",
      onUse: { effects: [{ name: "Mindless Rage (Charmed)", duration: min(10), immuneTo: "Charmed" }, { name: "Mindless Rage (Frightened)", duration: min(10), immuneTo: "Frightened" }] } }),
    sub("Barbarian", "Path of the Berserker", 10, "Retaliation", { activation: "reaction", trigger: "damage", target: "self", roll: "none", freeAttacks: { count: 1, kind: "melee" } }),
    sub("Barbarian", "Path of the Berserker", 14, "Intimidating Presence", { activation: "bonus", target: "creature", targets: "any", roll: "save", save: { ability: "Wisdom", dc: "8+STR+PROF" },
      onFail: { conditions: [{ name: "Frightened", duration: min(1), repeatSave: { when: "end", turn: "target" } }] }, uses: { max: 1, recharge: "long" } })
  );

  /* ───────────── BARD ───────────── */
  const bardDie = table("Bard", "bardic_inspiration_die").map((n) => "d" + n);
  M.push(
    cls("Bard", 1, "Bardic Inspiration", { resource: { name: "Bardic Inspiration", max: "MAX(1,CHA)", recharge: byLevel({ 1: "long", 5: "short" }) },
      activation: "bonus", target: "creature", roll: "none", uses: { pool: "Bardic Inspiration", cost: 1 },
      onUse: { effects: [{ name: "Bardic Inspiration", duration: hours(1), inspirationDie: bardDie }] } }),
    cls("Bard", 2, "Jack of All Trades", { statics: { halfProficiency: true } }),
    cls("Bard", 7, "Countercharm", { activation: "reaction", target: "self", roll: "none", changeRoll: { how: "reroll", who: "any", rolls: ["save"], against: ["Charmed", "Frightened"], advantage: true } }),
    cls("Bard", 20, "Words of Creation", { statics: spellsAt({ 20: ["Power Word Heal", "Power Word Kill"] }) }),
    sub("Bard", "College of Lore", 3, "Bonus Proficiencies", { statics: { skillPicks: { any: 3 } } }),
    sub("Bard", "College of Lore", 3, "Cutting Words", { activation: "reaction", target: "self", roll: "none", uses: { pool: "Bardic Inspiration", cost: 1 }, changeRoll: { how: "subtract", who: "others", rolls: ["check", "attack"], dice: byLevel({ 1: "1d6", 5: "1d8", 10: "1d10", 15: "1d12" }) } }),
    sub("Bard", "College of Lore", 3, "Cutting Words: damage roll", { feature: "Cutting Words", activation: "reaction", target: "creature", roll: "none", uses: { pool: "Bardic Inspiration", cost: 1 }, onUse: { effects: [{ name: "Cutting Words", duration: rounds(1), reduceNextDamage: { dice: byLevel({ 1: "1d6", 5: "1d8", 10: "1d10", 15: "1d12" }) } }] },
      text: "Pick the creature that was hit, before the damage is rolled: the damage goes down by the Bardic Inspiration die." }),
    sub("Bard", "College of Lore", 14, "Peerless Skill", { activation: "free", target: "self", roll: "none", uses: { pool: "Bardic Inspiration", cost: 1 }, changeRoll: { how: "add", rolls: ["check", "attack"], dice: byLevel({ 1: "1d6", 5: "1d8", 10: "1d10", 15: "1d12" }), keepIfStillFails: true } })
  );

  /* ───────────── CLERIC ───────────── */
  const sparkDice = byLevel({ 2: "1d8+WIS", 7: "2d8+WIS", 13: "3d8+WIS", 18: "4d8+WIS" });
  M.push(
    cls("Cleric", 1, "Divine Order", { options: { label: "Divine Order", choices: [
      { name: "Protector", statics: { proficiencies: { armor: ["Heavy"], weapons: ["Martial"] } } },
      { name: "Thaumaturge", statics: { cantripBonus: 1, skillBonus: { skills: ["Arcana", "Religion"], formula: "MAX(1,WIS)" } } }] } }),
    cls("Cleric", 2, "Channel Divinity", { resource: { name: "Channel Divinity", max: table("Cleric", "channel_divinity_charges"), recharge: "long", shortRegain: 1 } }),
    cls("Cleric", 2, "Divine Spark (heal)", { feature: "Channel Divinity", activation: "action", target: "creature", roll: "none", heal: sparkDice, uses: { pool: "Channel Divinity", cost: 1 } }),
    cls("Cleric", 2, "Divine Spark (harm)", { feature: "Channel Divinity", activation: "action", target: "creature", roll: "save", save: { ability: "Constitution", dc: "SPELLDC" },
      damage: [{ dice: sparkDice, type: "Radiant" }], halfOnSave: true, uses: { pool: "Channel Divinity", cost: 1 } }),
    cls("Cleric", 2, "Turn Undead", { feature: "Channel Divinity", activation: "action", target: "creature", targets: "any", roll: "save", save: { ability: "Wisdom", dc: "SPELLDC" },
      onFail: { conditions: [{ name: "Frightened", duration: min(1) }, { name: "Incapacitated", duration: min(1) }],
        effects: [{ name: "Turn Undead", duration: min(1), endsOnDamage: true, endsWhenIncapacitated: true, note: "It moves as far from the Cleric as it can on its turns. Frightened and Incapacitated end with this: when it takes damage, or when the Cleric is Incapacitated or dies." }] }, uses: { pool: "Channel Divinity", cost: 1 },
      atLevel: { 5: { damage: [{ dice: "(MAX(1,WIS))d8", type: "Radiant" }] } } }),
    cls("Cleric", 7, "Blessed Strikes", { options: { label: "Blessed Strikes", choices: [
      { name: "Divine Strike", activation: "free", target: "creature", roll: "none", damage: [{ dice: byLevel({ 7: "1d8", 14: "2d8" }), type: "Radiant" }],
        text: "Once on each of your turns when you hit a creature with an attack roll using a weapon, you can cause the target to take an extra 1d8 Necrotic or Radiant damage (your choice). Use this after the hit." },
      { name: "Potent Spellcasting", statics: { cantripDamage: "WIS" } }] } }),
    cls("Cleric", 10, "Divine Intervention", { activation: "action", target: "self", roll: "none", uses: { max: 1, recharge: "long" } }),
    sub("Cleric", "Life Domain", 3, "Disciple of Life", { statics: { passives: { discipleOfLife: true } } }),
    sub("Cleric", "Life Domain", 3, "Life Domain Spells", { statics: spellsAt({ 3: ["Aid", "Bless", "Cure Wounds", "Lesser Restoration"], 5: ["Mass Healing Word", "Revivify"], 7: ["Aura of Life", "Death Ward"], 9: ["Greater Restoration", "Mass Cure Wounds"] }) }),
    sub("Cleric", "Life Domain", 3, "Preserve Life", { activation: "action", target: "creature", targets: "any", roll: "none", heal: "5", uses: { pool: "Channel Divinity", cost: 1 },
      text: "As a Magic action, you present your Holy Symbol and expend a use of your Channel Divinity to evoke healing energy that can restore a number of Hit Points equal to five times your Cleric level. Choose Bloodied creatures within 30 feet of yourself (which can include you), and divide those Hit Points among them. This feature can restore a creature to no more than half its Hit Point maximum. The app heals each chosen creature 5: use the HP buttons to divide the rest." }),
    sub("Cleric", "Life Domain", 6, "Blessed Healer", { statics: { passives: { blessedHealer: true } } }),
    sub("Cleric", "Life Domain", 17, "Supreme Healing", { statics: { passives: { supremeHealing: true } } })
  );

  /* ───────────── DRUID ───────────── */
  const land = (name, spells, resist) => ({ name, statics: { spells }, atLevel: { 10: { statics: { resist: [resist], conditionImmune: ["Poisoned"] } } } });
  M.push(
    cls("Druid", 1, "Druidic", { statics: spellsAt({ 1: ["Speak with Animals"] }) }),
    cls("Druid", 1, "Primal Order", { options: { label: "Primal Order", choices: [
      { name: "Magician", statics: { cantripBonus: 1, skillBonus: { skills: ["Arcana", "Nature"], formula: "MAX(1,WIS)" } } },
      { name: "Warden", statics: { proficiencies: { armor: ["Medium"], weapons: ["Martial"] } } }] } }),
    cls("Druid", 2, "Wild Shape", { resource: { name: "Wild Shape", max: table("Druid", "wild_shape_uses"), recharge: "long", shortRegain: 1 },
      activation: "bonus", target: "self", roll: "none", statBlock: "form", uses: { pool: "Wild Shape", cost: 1 } }),
    cls("Druid", 2, "Wild Companion", { activation: "action", target: "self", roll: "none", statBlock: "summon", uses: { pool: "Wild Shape", cost: 1 } }),
    cls("Druid", 7, "Elemental Fury", { options: { label: "Elemental Fury", choices: [
      { name: "Potent Spellcasting", statics: { cantripDamage: "WIS" } },
      { name: "Primal Strike", activation: "free", target: "creature", roll: "none", damage: [{ dice: byLevel({ 7: "1d8", 15: "2d8" }), type: "Elemental" }],
        text: "Once on each of your turns when you hit a creature with an attack roll using a weapon or a Beast form's attack in Wild Shape, you can cause the target to take an extra 1d8 Cold, Fire, Lightning, or Thunder damage (choose when you hit). Use this after the hit." }] } }),
    sub("Druid", "Circle of the Land", 3, "Circle of the Land Spells", { options: { label: "Land type", changeOn: "long", choices: [
      land("Arid", { 3: ["Blur", "Burning Hands", "Fire Bolt"], 5: ["Fireball"], 7: ["Blight"], 9: ["Wall of Stone"] }, "Fire"),
      land("Polar", { 3: ["Fog Cloud", "Hold Person", "Ray of Frost"], 5: ["Sleet Storm"], 7: ["Ice Storm"], 9: ["Cone of Cold"] }, "Cold"),
      land("Temperate", { 3: ["Misty Step", "Shocking Grasp", "Sleep"], 5: ["Lightning Bolt"], 7: ["Freedom of Movement"], 9: ["Tree Stride"] }, "Lightning"),
      land("Tropical", { 3: ["Acid Splash", "Ray of Sickness", "Web"], 5: ["Stinking Cloud"], 7: ["Polymorph"], 9: ["Insect Plague"] }, "Poison")] } }),
    sub("Druid", "Circle of the Land", 3, "Land's Aid", { activation: "action", target: "creature", targets: "any", roll: "save", save: { ability: "Constitution", dc: "SPELLDC" },
      damage: [{ dice: byLevel({ 3: "2d6", 10: "3d6", 14: "4d6" }), type: "Necrotic" }], halfOnSave: true, uses: { pool: "Wild Shape", cost: 1 } }),
    sub("Druid", "Circle of the Land", 6, "Natural Recovery", { activation: "free", target: "self", roll: "none", recoverSlots: { levels: "(LEVEL+1)/2", maxLevel: 5, afterShortRest: true }, uses: { max: 1, recharge: "long" } }),
    sub("Druid", "Circle of the Land", 14, "Nature's Sanctuary", { activation: "action", target: "creature", targets: "any", range: 120, roll: "none", uses: { pool: "Wild Shape", cost: 1 }, area: { shape: "cube", size: 15 },
      onUse: { effects: [{ name: "Nature's Sanctuary", duration: min(1), ac: 2, endsWhenIncapacitated: true, saveModifier: { ability: "Dexterity", amount: "2" }, note: "Half Cover while in the 15-foot Cube. Allies also have the Resistance of your Nature's Ward there. As a Bonus Action you can move the Cube up to 60 feet." }] } })
  );

  /* ───────────── FIGHTER ───────────── */
  M.push(
    cls("Fighter", 1, "Second Wind", { resource: { name: "Second Wind", max: table("Fighter", "second_wind_uses"), recharge: "long", shortRegain: 1 },
      activation: "bonus", target: "self", roll: "none", heal: "1d10+LEVEL", uses: { pool: "Second Wind", cost: 1 } }),
    cls("Fighter", 1, "Weapon Mastery", { statics: { weaponMasteries: table("Fighter", "weapon_mastery") } }),
    cls("Fighter", 2, "Action Surge", { activation: "free", target: "self", roll: "none", extraActionNow: true, uses: { max: byLevel({ 2: 1, 17: 2 }), recharge: "short" } }),
    cls("Fighter", 2, "Tactical Mind", { activation: "free", target: "self", roll: "none", uses: { pool: "Second Wind", cost: 1 }, changeRoll: { how: "add", rolls: ["check"], dice: "1d10", keepIfStillFails: true },
      text: "When you fail an ability check, you can expend a use of your Second Wind to push yourself toward success. Rather than regaining Hit Points, you roll 1d10 and add the number rolled to the ability check, potentially turning it into a success. If the check still fails, this use of Second Wind isn't expended." }),
    cls("Fighter", 5, "Extra Attack", { statics: { passives: { attacks: byLevel({ 5: 2, 11: 3, 20: 4 }) } } }),
    cls("Fighter", 9, "Indomitable", { activation: "free", target: "self", roll: "none", changeRoll: { how: "reroll", rolls: ["save"], bonus: "LEVEL" }, uses: { max: byLevel({ 9: 1, 13: 2, 17: 3 }), recharge: "long" } }),
    sub("Fighter", "Champion", 3, "Improved Critical", { statics: { passives: { criticalOn: byLevel({ 3: 19, 15: 18 }) } } }),
    sub("Fighter", "Champion", 3, "Remarkable Athlete", { statics: { passives: { initiativeAdvantage: true } } })
  );

  /* ───────────── MONK ───────────── */
  const maDie = table("Monk", "martial_arts_die");
  M.push(
    cls("Monk", 1, "Martial Arts", { statics: { unarmedDie: maDie, unarmedDexterity: true, monkWeapons: true } }),
    cls("Monk", 1, "Unarmored Defense", { statics: { acBase: { formula: "10+DEX+WIS", shield: false } } }),
    cls("Monk", 2, "Monk's Focus", { resource: { name: "Focus Points", max: table("Monk", "focus_points"), recharge: "short" } }),
    cls("Monk", 2, "Flurry of Blows", { feature: "Monk's Focus", activation: "bonus", target: "self", roll: "none", uses: { pool: "Focus Points", cost: 1 }, freeAttacks: { count: byLevel({ 1: 2, 10: 3 }), kind: "unarmed" },
      text: "You can expend 1 Focus Point to make two Unarmed Strikes as a Bonus Action (three from Monk level 10)." }),
    cls("Monk", 2, "Patient Defense", { feature: "Monk's Focus", activation: "bonus", target: "self", roll: "none", takeActions: ["Disengage"], text: "You can take the Disengage action as a Bonus Action." }),
    cls("Monk", 2, "Patient Defense: Disengage and Dodge", { feature: "Monk's Focus", activation: "bonus", target: "self", roll: "none", uses: { pool: "Focus Points", cost: 1 }, takeActions: ["Disengage", "Dodge"], atLevel: { 10: { onUse: { tempHP: "2d10" } }, 17: { onUse: { tempHP: "2d12" } } },
      text: "You can expend 1 Focus Point to take both the Disengage and the Dodge actions as a Bonus Action. From Monk level 10 (Heightened Focus), you also gain Temporary Hit Points equal to two rolls of your Martial Arts die." }),
    cls("Monk", 2, "Step of the Wind", { feature: "Monk's Focus", activation: "bonus", target: "self", roll: "none", takeActions: ["Dash"], text: "You can take the Dash action as a Bonus Action." }),
    cls("Monk", 10, "Step of the Wind: with a creature", { feature: "Heightened Focus", activation: "bonus", target: "creature", roll: "none", uses: { pool: "Focus Points", cost: 1 }, range: { kind: "feet", feet: 5 }, targetLimit: { maxSize: "Large", willing: true }, takeActions: ["Disengage", "Dash"], onUse: { effects: [{ name: "Step of the Wind", movesWithUser: true, note: "Moves along with the Monk until the end of the Monk's turn. That movement doesn't provoke Opportunity Attacks." }] }, text: "You expend 1 Focus Point to take both the Disengage and Dash actions as a Bonus Action, your jump distance is doubled for the turn, and a willing creature within 5 feet that is Large or smaller moves with you until the end of your turn. Its movement doesn't provoke Opportunity Attacks." }),
    cls("Monk", 2, "Step of the Wind: Disengage and Dash", { feature: "Monk's Focus", activation: "bonus", target: "self", roll: "none", uses: { pool: "Focus Points", cost: 1 }, takeActions: ["Disengage", "Dash"],
      text: "You can expend 1 Focus Point to take both the Disengage and Dash actions as a Bonus Action, and your jump distance is doubled for the turn." }),
    cls("Monk", 2, "Unarmored Movement", { statics: { speed: { formula: table("Monk", "unarmored_movement_bonus"), when: "noArmorNoShield" } } }),
    cls("Monk", 2, "Uncanny Metabolism", { activation: "free", target: "self", roll: "none", heal: maDie.map((d) => `1d${d}+LEVEL`), uses: { max: 1, recharge: "long" } }),
    cls("Monk", 3, "Deflect Attacks", { activation: "reaction", target: "self", roll: "none" }),
    cls("Monk", 4, "Slow Fall", { activation: "reaction", target: "self", roll: "none" }),
    cls("Monk", 5, "Extra Attack", { statics: { passives: { attacks: 2 } } }),
    cls("Monk", 5, "Stunning Strike", { activation: "free", target: "creature", roll: "save", save: { ability: "Constitution", dc: "8+PROF+WIS" },
      onFail: { conditions: [{ name: "Stunned", duration: rounds(1) }] },
      onSuccess: { effects: [{ name: "Stunning Strike", duration: rounds(1), speedMultiplier: 0.5, attacksAgainstHaveAdvantage: true }] }, uses: { pool: "Focus Points", cost: 1 } }),
    cls("Monk", 7, "Evasion", { statics: { passives: { evasion: true } } }),
    cls("Monk", 10, "Self-Restoration", { activation: "free", target: "self", roll: "none", removes: { conditions: ["Charmed", "Frightened", "Poisoned"], count: 1 } }),
    cls("Monk", 14, "Disciplined Survivor", { statics: { saveProficiency: "all" } }),
    cls("Monk", 18, "Superior Defense", { activation: "free", target: "self", roll: "none", uses: { pool: "Focus Points", cost: 3 },
      onUse: { effects: [{ name: "Superior Defense", duration: min(1), endsWhenIncapacitated: true, resistDamage: ["Acid", "Bludgeoning", "Cold", "Fire", "Lightning", "Necrotic", "Piercing", "Poison", "Psychic", "Radiant", "Slashing", "Thunder"] }] } }),
    cls("Monk", 20, "Body and Mind", { statics: { scores: { Dexterity: 4, Wisdom: 4 }, scoresMax: 25 } }),
    sub("Monk", "Warrior of the Open Hand", 3, "Open Hand Technique: Topple", { feature: "Open Hand Technique", activation: "free", target: "creature", roll: "save", save: { ability: "Dexterity", dc: "8+PROF+WIS" },
      onFail: { conditions: [{ name: "Prone" }] } }),
    sub("Monk", "Warrior of the Open Hand", 3, "Open Hand Technique: Push", { feature: "Open Hand Technique", activation: "free", target: "creature", roll: "save", save: { ability: "Strength", dc: "8+PROF+WIS" },
      text: "The target must succeed on a Strength saving throw or be pushed up to 15 feet away from you." }),
    sub("Monk", "Warrior of the Open Hand", 6, "Wholeness of Body", { activation: "bonus", target: "self", roll: "none", heal: maDie.map((d) => `1d${d}+WIS`), uses: { max: "MAX(1,WIS)", recharge: "long" } }),
    sub("Monk", "Warrior of the Open Hand", 17, "Quivering Palm", { activation: "action", target: "creature", roll: "save", save: { ability: "Constitution", dc: "8+PROF+WIS" },
      damage: [{ dice: "10d12", type: "Force" }], halfOnSave: true, uses: { pool: "Focus Points", cost: 4 } })
  );

  /* ───────────── PALADIN ───────────── */
  M.push(
    cls("Paladin", 1, "Lay On Hands", { resource: { name: "Lay On Hands", max: "LEVEL*5", recharge: "long" } }),
    cls("Paladin", 1, "Lay On Hands (5 Hit Points)", { feature: "Lay On Hands", activation: "bonus", target: "creature", roll: "none", heal: "5", uses: { pool: "Lay On Hands", cost: 5 } }),
    cls("Paladin", 1, "Lay On Hands (1 Hit Point)", { feature: "Lay On Hands", activation: "bonus", target: "creature", roll: "none", heal: "1", uses: { pool: "Lay On Hands", cost: 1 } }),
    cls("Paladin", 1, "Weapon Mastery", { statics: { weaponMasteries: 2, masteryOf: "proficient" } }),
    cls("Paladin", 2, "Paladin's Smite", { statics: spellsAt({ 2: ["Divine Smite"] }) }),
    cls("Paladin", 3, "Channel Divinity", { resource: { name: "Channel Divinity", max: table("Paladin", "channel_divinity_charges"), recharge: "long", shortRegain: 1 } }),
    cls("Paladin", 3, "Divine Sense", { feature: "Channel Divinity", activation: "bonus", target: "self", roll: "none", uses: { pool: "Channel Divinity", cost: 1 },
      text: "As a Bonus Action, you can open your awareness to detect Celestials, Fiends, and Undead. For the next 10 minutes or until you have the Incapacitated condition, you know the location of any creature of those types within 60 feet of yourself, and you know its creature type.",
      detect: { creatureTypes: ["Celestial", "Fiend", "Undead"], feet: 60 }, onUse: { effects: [{ name: "Divine Sense", duration: min(10), endsWhenIncapacitated: true, sense: "Celestials, Fiends and Undead within 60 feet" }] } }),
    cls("Paladin", 5, "Extra Attack", { statics: { passives: { attacks: 2 } } }),
    cls("Paladin", 5, "Faithful Steed", { statics: spellsAt({ 5: ["Find Steed"] }) }),
    cls("Paladin", 6, "Aura of Protection", { statics: { saveBonus: "MAX(1,CHA)", unlessIncapacitated: true, aura: { feet: 10, savingThrows: "MAX(1,CHA)", name: "Aura of Protection" } }, worksOnMap: true, activation: "free", target: "creature", targets: "any", roll: "none",
      onUse: { effects: [{ name: "Aura of Protection", savingThrows: "MAX(1,CHA)", note: "Only while within the Paladin's aura. Remove it when the creature leaves." }] } }),
    cls("Paladin", 9, "Abjure Foes", { activation: "action", target: "creature", targets: "MAX(1,CHA)", roll: "save", save: { ability: "Wisdom", dc: "SPELLDC" },
      onFail: { conditions: [{ name: "Frightened", duration: min(1) }] }, uses: { pool: "Channel Divinity", cost: 1 } }),
    cls("Paladin", 10, "Aura of Courage", { statics: { conditionImmune: ["Frightened"], aura: { immune: ["Frightened"] } } }),
    cls("Paladin", 11, "Radiant Strikes", { statics: { weaponDamage: { dice: "1d8", type: "Radiant", when: "melee" } } }),
    sub("Paladin", "Oath of Devotion", 3, "Oath of Devotion Spells", { statics: spellsAt({ 3: ["Protection from Evil and Good", "Shield of Faith"], 5: ["Aid", "Zone of Truth"], 9: ["Beacon of Hope", "Dispel Magic"], 13: ["Freedom of Movement", "Guardian of Faith"], 17: ["Commune", "Flame Strike"] }) }),
    sub("Paladin", "Oath of Devotion", 3, "Sacred Weapon", { activation: "free", target: "self", roll: "none", uses: { pool: "Channel Divinity", cost: 1 },
      onUse: { effects: [{ name: "Sacred Weapon", duration: min(10), attackRolls: "MAX(1,CHA)", note: "The bonus is for attacks with the one imbued Melee weapon. It can deal Radiant damage instead of its normal type." }] } }),
    sub("Paladin", "Oath of Devotion", 7, "Aura of Devotion", { statics: { conditionImmune: ["Charmed"], aura: { immune: ["Charmed"] } } }),
    sub("Paladin", "Oath of Devotion", 20, "Holy Nimbus", { activation: "bonus", target: "self", roll: "none", uses: { max: 1, recharge: "long" },
      onUse: { effects: [{ name: "Holy Nimbus", duration: min(10), note: "Advantage on saving throws forced by a Fiend or an Undead. An enemy that starts its turn in the aura takes Radiant damage equal to your Charisma modifier plus your Proficiency Bonus. The aura is filled with Bright Light that is sunlight." }] } })
  );

  /* ───────────── RANGER ───────────── */
  M.push(
    cls("Ranger", 1, "Favored Enemy", { statics: spellsAt({ 1: ["Hunter's Mark"] }), activation: "bonus", target: "creature", roll: "none", uses: { max: table("Ranger", "favored_enemies"), recharge: "long" },
      onUse: { effects: [{ name: "Hunter's Mark", duration: hours(1), concentration: true, extraDamageFromUser: { dice: byLevel({ 1: "1d6", 20: "1d10" }), type: "Force" } }] } }),
    cls("Ranger", 1, "Weapon Mastery", { statics: { weaponMasteries: 2, masteryOf: "proficient" } }),
    cls("Ranger", 2, "Deft Explorer", { statics: { expertise: 1 }, options: { label: "Language", count: 2, choices: ["Common Sign Language", "Draconic", "Dwarvish", "Elvish", "Giant", "Gnomish", "Goblin", "Halfling", "Orc", "Abyssal", "Celestial", "Deep Speech", "Druidic", "Infernal", "Primordial", "Sylvan", "Thieves' Cant", "Undercommon"].map((l) => ({ name: l, statics: { languages: [l] } })) } }),
    cls("Ranger", 5, "Extra Attack", { statics: { passives: { attacks: 2 } } }),
    cls("Ranger", 6, "Roving", { statics: { speed: { formula: 10, when: "noHeavy" } } }),
    cls("Ranger", 10, "Tireless", { statics: { passives: { restExhaustion: true } }, activation: "action", target: "self", roll: "none", onUse: { tempHP: "1d8+MAX(1,WIS)" }, uses: { max: "MAX(1,WIS)", recharge: "long" } }),
    cls("Ranger", 14, "Nature's Veil", { activation: "bonus", target: "self", roll: "none", onUse: { conditions: [{ name: "Invisible", duration: rounds(2) }] }, uses: { max: "MAX(1,WIS)", recharge: "long" } }),
    cls("Ranger", 18, "Feral Senses", { statics: { senses: ["Blindsight 30 ft."] } }),
    sub("Ranger", "Hunter", 3, "Hunter's Prey", { options: { label: "Hunter's Prey", changeOn: "short", choices: [
      { name: "Colossus Slayer", activation: "free", target: "creature", roll: "none", damage: [{ dice: "1d8", type: "" }],
        text: "When you hit a creature with a weapon, the weapon deals an extra 1d8 damage to the target if it's missing any of its Hit Points. You can deal this extra damage only once per turn. Use this after the hit." },
      { name: "Horde Breaker" }] } }),
    sub("Ranger", "Hunter", 7, "Defensive Tactics", { options: { label: "Defensive Tactics", changeOn: "short", choices: [{ name: "Escape the Horde" }, { name: "Multiattack Defense" }] } }),
    sub("Ranger", "Hunter", 15, "Superior Hunter's Defense", { activation: "reaction", target: "self", roll: "none" })
  );

  /* ───────────── ROGUE ───────────── */
  const cunningDc = "8+DEX+PROF";
  M.push(
    cls("Rogue", 1, "Sneak Attack", { statics: { passives: { sneakAttackDice: table("Rogue", "sneak_attack").map((x) => (x && x.dice_count) || 0) } } }),
    cls("Rogue", 1, "Weapon Mastery", { statics: { weaponMasteries: 2, masteryOf: "proficient" } }),
    cls("Rogue", 2, "Cunning Action", { activation: "bonus", target: "self", roll: "none", versions: ["Dash", "Disengage", "Hide"].map((n) => ({ name: n, takeActions: [n] })) }),
    cls("Rogue", 3, "Steady Aim", { activation: "bonus", target: "self", roll: "none", onUse: { effects: [{ name: "Steady Aim", duration: rounds(1), attackAdvantage: true, note: "For your next attack roll this turn only. Your Speed is 0 until the end of the turn." }] } }),
    cls("Rogue", 5, "Cunning Strike: Poison", { sneakCost: 1, feature: "Cunning Strike", activation: "free", target: "creature", roll: "save", save: { ability: "Constitution", dc: cunningDc },
      onFail: { conditions: [{ name: "Poisoned", duration: min(1), repeatSave: { when: "end", turn: "target" } }] },
      text: "Cost: 1d6 of your Sneak Attack. You add a toxin to your strike, forcing the target to make a Constitution saving throw. On a failed save, the target has the Poisoned condition for 1 minute. At the end of each of its turns, the Poisoned target repeats the save, ending the effect on itself on a success. To use this effect, you must have a Poisoner's Kit on your person." }),
    cls("Rogue", 5, "Cunning Strike: Trip", { sneakCost: 1, feature: "Cunning Strike", activation: "free", target: "creature", roll: "save", save: { ability: "Dexterity", dc: cunningDc }, onFail: { conditions: [{ name: "Prone" }] },
      text: "Cost: 1d6 of your Sneak Attack. If the target is Large or smaller, it must succeed on a Dexterity saving throw or have the Prone condition." }),
    cls("Rogue", 5, "Cunning Strike: Withdraw", { sneakCost: 1, feature: "Cunning Strike", activation: "free", target: "self", roll: "none", text: "Withdraw (Cost: 1d6). Immediately after the attack, you move up to half your Speed without provoking Opportunity Attacks.", freeMove: { feet: "half", noOpportunityAttacks: true } }),
    cls("Rogue", 11, "Improved Cunning Strike", { statics: { passives: { cunningStrikes: 2 } } }),
    cls("Rogue", 5, "Uncanny Dodge", { activation: "reaction", target: "self", roll: "none" }),
    cls("Rogue", 7, "Evasion", { statics: { passives: { evasion: true } } }),
    cls("Rogue", 14, "Devious Strikes: Knock Out", { sneakCost: 6, feature: "Devious Strikes", activation: "free", target: "creature", roll: "save", save: { ability: "Constitution", dc: cunningDc },
      onFail: { conditions: [{ name: "Unconscious", duration: min(1), repeatSave: { when: "end", turn: "target" } }] } }),
    cls("Rogue", 14, "Devious Strikes: Obscure", { sneakCost: 3, feature: "Devious Strikes", activation: "free", target: "creature", roll: "save", save: { ability: "Dexterity", dc: cunningDc },
      onFail: { conditions: [{ name: "Blinded", duration: rounds(1) }] } }),
    cls("Rogue", 14, "Devious Strikes: Daze", { sneakCost: 2, feature: "Devious Strikes", activation: "free", target: "creature", roll: "save", save: { ability: "Constitution", dc: cunningDc } }),
    cls("Rogue", 15, "Slippery Mind", { statics: { saveProficiency: ["Wisdom", "Charisma"] } }),
    cls("Rogue", 20, "Stroke of Luck", { activation: "free", target: "self", roll: "none", changeRoll: { how: "twenty" }, uses: { max: 1, recharge: "short" } }),
    sub("Rogue", "Thief", 3, "Fast Hands", { versions: [{ name: "Sleight of Hand", text: "Make a Dexterity (Sleight of Hand) check to pick a lock or disarm a trap with Thieves' Tools, or to pick a pocket." }, { name: "Utilize", text: "Take the Utilize action." }, { name: "Magic item", text: "Take the Magic action to use a magic item that requires that action." }], activation: "bonus", target: "self", roll: "none" })
  );

  /* ───────────── SORCERER ───────────── */
  M.push(
    cls("Sorcerer", 1, "Innate Sorcery", { activation: "bonus", target: "self", roll: "none", uses: { max: 2, recharge: "long" },
      onUse: { effects: [{ name: "Innate Sorcery", duration: min(1), spellSaveDC: 1, spellAttackAdvantage: true }] } }),
    cls("Sorcerer", 2, "Font of Magic", { resource: { name: "Sorcery Points", max: table("Sorcerer", "sorcery_points"), recharge: "long" } }),
    cls("Sorcerer", 2, "Metamagic", { options: { label: "Metamagic", count: byLevel({ 1: 2, 10: 4, 17: 6 }), choices: [
      meta("Careful Spell", 1, { nextSpell: { protect: "MAX(1,CHA)", metamagic: true }, note: "When you pick the targets of your next spell with a save, tick who is protected." }, "When you cast a spell that forces other creatures to make a saving throw, you can protect some of those creatures from the spell's full force. To do so, spend 1 Sorcery Point and choose a number of those creatures up to your Charisma modifier (minimum of one creature). A chosen creature automatically succeeds on its saving throw against the spell, and it takes no damage if it would normally take half damage on a successful save."),
      meta("Distant Spell", 1, { nextSpell: { doubleRange: true, metamagic: true } }, "When you cast a spell that has a range of at least 5 feet, you can spend 1 Sorcery Point to double the spell's range. Or when you cast a spell that has a range of Touch, you can spend 1 Sorcery Point to make the spell's range 30 feet."),
      meta("Empowered Spell", 1, { nextSpell: { rerollDice: "MAX(1,CHA)" }, note: "The lowest damage dice of your next spell are rolled again, only the ones below their average." }, "When you roll damage for a spell, you can spend 1 Sorcery Point to reroll a number of the damage dice up to your Charisma modifier (minimum of one), and you must use the new rolls. You can use Empowered Spell even if you've already used a different Metamagic option during the casting of the spell."),
      meta("Extended Spell", 1, { nextSpell: { doubleDuration: true, metamagic: true } }, "When you cast a spell that has a duration of 1 minute or longer, you can spend 1 Sorcery Point to double its duration to a maximum duration of 24 hours. If the affected spell requires Concentration, you have Advantage on any saving throw you make to maintain that Concentration."),
      meta("Heightened Spell", 2, { nextSpell: { saveDisadvantage: true, metamagic: true }, note: "The first creature you pick for your next spell with a save has the Disadvantage." }, "When you cast a spell that forces a creature to make a saving throw, you can spend 2 Sorcery Points to give one target of the spell Disadvantage on saves against the spell."),
      meta("Quickened Spell", 2, { nextSpell: { castingTime: "bonus", metamagic: true } }, "When you cast a spell that has a casting time of an action, you can spend 2 Sorcery Points to change the casting time to a Bonus Action for this casting. You can't modify a spell in this way if you've already cast a level 1+ spell on the current turn, nor can you cast a level 1+ spell on this turn after modifying a spell in this way."),
      meta("Seeking Spell", 1, { changeRoll: { how: "reroll", rolls: ["attack"] } }, "If you make an attack roll for a spell and miss, you can spend 1 Sorcery Point to reroll the d20, and you must use the new roll. You can use Seeking Spell even if you've already used a different Metamagic option during the casting of the spell."),
      meta("Subtle Spell", 1, { nextSpell: { noComponents: true, metamagic: true } }, "When you cast a spell, you can spend 1 Sorcery Point to cast it without any Verbal, Somatic, or Material components, except Material components that are consumed by the spell or that have a cost specified in the spell."),
      meta("Transmuted Spell", 1, { choices: [{ label: "Damage type", options: ["Acid", "Cold", "Fire", "Lightning", "Poison", "Thunder"] }], nextSpell: { damageType: "$1", metamagic: true } }, "When you cast a spell that deals a type of damage from the following list, you can spend 1 Sorcery Point to change that damage type to one of the other listed types: Acid, Cold, Fire, Lightning, Poison, Thunder."),
      meta("Twinned Spell", 1, { nextSpell: { extraTarget: true, metamagic: true } }, "When you cast a spell, such as Charm Person, that can be cast with a higher-level spell slot to target an additional creature, you can spend 1 Sorcery Point to increase the spell's effective level by 1.")
    ] } }),
    cls("Sorcerer", 5, "Sorcerous Restoration", { activation: "free", target: "self", roll: "none", regain: { pool: "Sorcery Points", amount: "LEVEL/2" }, uses: { max: 1, recharge: "long" } }),
    sub("Sorcerer", "Draconic Sorcery", 3, "Draconic Resilience", { statics: { hp: "LEVEL", acBase: { formula: "10+DEX+CHA", shield: true } } }),
    sub("Sorcerer", "Draconic Sorcery", 3, "Draconic Spells", { statics: spellsAt({ 3: ["Alter Self", "Chromatic Orb", "Command", "Dragon's Breath"], 5: ["Fear", "Fly"], 7: ["Arcane Eye", "Charm Monster"], 9: ["Legend Lore", "Summon Dragon"] }) }),
    sub("Sorcerer", "Draconic Sorcery", 6, "Elemental Affinity", { options: { label: "Damage type", choices: ["Acid", "Cold", "Fire", "Lightning", "Poison"].map((t) => ({ name: t, statics: { resist: [t] } })) } }),
    sub("Sorcerer", "Draconic Sorcery", 14, "Dragon Wings", { activation: "bonus", target: "self", roll: "none", uses: { max: 1, recharge: "long" }, onUse: { effects: [{ name: "Dragon Wings", duration: hours(1), movement: "Fly 60 ft." }] } }),
    sub("Sorcerer", "Draconic Sorcery", 18, "Dragon Companion", { statics: spellsAt({ 18: ["Summon Dragon"] }) })
  );

  /* ───────────── WARLOCK ───────────── */
  M.push(
    cls("Warlock", 2, "Magical Cunning", { activation: "free", target: "self", roll: "none", uses: { max: 1, recharge: "long" } }),
    cls("Warlock", 9, "Contact Patron", { statics: spellsAt({ 9: ["Contact Other Plane"] }) }),
    sub("Warlock", "Fiend Patron", 3, "Dark One's Blessing", { activation: "free", target: "self", roll: "none", onUse: { tempHP: "MAX(1,CHA+LEVEL)" } }),
    sub("Warlock", "Fiend Patron", 3, "Fiend Spells", { statics: spellsAt({ 3: ["Burning Hands", "Command", "Scorching Ray", "Suggestion"], 5: ["Fireball", "Stinking Cloud"], 7: ["Fire Shield", "Wall of Fire"], 9: ["Geas", "Insect Plague"] }) }),
    sub("Warlock", "Fiend Patron", 6, "Dark One's Own Luck", { activation: "free", target: "self", roll: "none", changeRoll: { how: "add", dice: "1d10", rolls: ["check", "save"] }, uses: { max: "MAX(1,CHA)", recharge: "long" } }),
    sub("Warlock", "Fiend Patron", 10, "Fiendish Resilience", { options: { label: "Damage type", changeOn: "short",
      choices: ["Acid", "Bludgeoning", "Cold", "Fire", "Lightning", "Necrotic", "Piercing", "Poison", "Psychic", "Radiant", "Slashing", "Thunder"].map((t) => ({ name: t, statics: { resist: [t] } })) } }),
    sub("Warlock", "Fiend Patron", 14, "Hurl Through Hell", { activation: "free", target: "creature", roll: "save", save: { ability: "Charisma", dc: "SPELLDC" }, damage: [{ dice: "8d10", type: "Psychic" }],
      onFail: { conditions: [{ name: "Incapacitated", duration: rounds(1) }] }, uses: { max: 1, recharge: "long" } })
  );

  /* ───────────── WIZARD ───────────── */
  M.push(
    cls("Wizard", 1, "Arcane Recovery", { activation: "free", target: "self", roll: "none", recoverSlots: { levels: "(LEVEL+1)/2", maxLevel: 5, afterShortRest: true }, uses: { max: 1, recharge: "long" } }),
    sub("Wizard", "Evoker", 3, "Potent Cantrip", { statics: { passives: { potentCantrip: true } } }),
    sub("Wizard", "Evoker", 10, "Empowered Evocation", { statics: { schoolDamage: { school: "Evocation", formula: "INT" } } }),
    sub("Wizard", "Evoker", 14, "Overchannel", { activation: "free", target: "self", roll: "none", onUse: { effects: [{ name: "Overchannel", duration: rounds(1), nextSpell: { maximumDamage: true, maxLevel: 5 }, note: "Your next damaging spell of level 1 to 5 this turn deals its most. Used again before a Long Rest, it deals Necrotic damage to you." }] } })
  );

  /* ───────────── SPECIES ───────────── */
  M.push(
    spc("Dwarf", "Dwarven Resilience", { statics: { resist: ["Poison"], conditionAdvantage: ["Poisoned"] } }),
    spc("Dwarf", "Dwarven Toughness", { statics: { hp: "LEVEL" } }),
    spc("Dwarf", "Stonecunning", { activation: "bonus", target: "self", roll: "none", uses: { max: "PROF", recharge: "long" }, onUse: { effects: [{ name: "Stonecunning", duration: min(10), sense: "Tremorsense 60 ft.", toggle: "Works only while on or touching stone" }] } }),
    spc("Elf", "Fey Ancestry", { statics: { conditionAdvantage: ["Charmed"] } }),
    legacy("Elf", "Drow", { senses: ["Darkvision 120 ft."], spells: { 1: ["Dancing Lights"], 3: ["Faerie Fire"], 5: ["Darkness"] } }),
    legacy("Elf", "High Elf", { ...spellsAt({ 3: ["Detect Magic"], 5: ["Misty Step"] }), spellPicks: [{ label: "High Elf cantrip", count: 1, level: 0, lists: ["Wizard"], start: "Prestidigitation", changeOn: "long" }] }),
    legacy("Elf", "Wood Elf", { speedBase: 35, spells: { 1: ["Druidcraft"], 3: ["Longstrider"], 5: ["Pass without Trace"] } }),
    spc("Gnome", "Gnomish Cunning", { statics: { saveAdvantage: ["Intelligence", "Wisdom", "Charisma"] } }),
    legacy("Gnome", "Forest Gnome", spellsAt({ 1: ["Minor Illusion", "Speak with Animals"] }), "PROF"),
    legacy("Gnome", "Rock Gnome", spellsAt({ 1: ["Mending", "Prestidigitation"] })),
    spc("Goliath", "Large Form", { activation: "bonus", target: "self", roll: "none", uses: { max: 1, recharge: "long" }, onUse: { effects: [{ name: "Large Form", duration: min(10), speed: 10, sizeChange: 1, advantageOnChecks: "Strength" }] } }, 5),
    lin("Goliath", "Cloud's Jaunt", "Cloud's Jaunt", { activation: "bonus", target: "self", roll: "none", teleport: 30, uses: { max: "PROF", recharge: "long" } }),
    lin("Goliath", "Fire's Burn", "Fire's Burn", { activation: "free", target: "creature", roll: "none", damage: [{ dice: "1d10", type: "Fire" }], uses: { max: "PROF", recharge: "long" } }),
    lin("Goliath", "Frost's Chill", "Frost's Chill", { activation: "free", target: "creature", roll: "none", damage: [{ dice: "1d6", type: "Cold" }], onUse: { effects: [{ name: "Frost's Chill", duration: rounds(1), speed: -10 }] }, uses: { max: "PROF", recharge: "long" } }),
    lin("Goliath", "Hill's Tumble", "Hill's Tumble", { activation: "free", target: "creature", roll: "none", targetLimit: { maxSize: "Large" }, onUse: { conditions: [{ name: "Prone" }] }, uses: { max: "PROF", recharge: "long" } }),
    lin("Goliath", "Stone's Endurance", "Stone's Endurance", { activation: "reaction", trigger: "hit", target: "self", roll: "none", onUse: { effects: [{ name: "Stone's Endurance", duration: rounds(1), reduceNextDamage: { dice: "1d12+CON" } }] }, uses: { max: "PROF", recharge: "long" } }),
    lin("Goliath", "Storm's Thunder", "Storm's Thunder", { activation: "reaction", target: "creature", roll: "none", damage: [{ dice: "1d8", type: "Thunder" }], uses: { max: "PROF", recharge: "long" } }),
    spc("Halfling", "Brave", { statics: { conditionAdvantage: ["Frightened"] } }),
    spc("Orc", "Adrenaline Rush", { activation: "bonus", target: "self", roll: "none", takeActions: ["Dash"], onUse: { tempHP: "PROF" }, uses: { max: "PROF", recharge: "short" } }),
    spc("Orc", "Relentless Endurance", { activation: "free", target: "self", roll: "none", atZeroHitPoints: { hitPoints: 1 }, uses: { max: 1, recharge: "long" } }),
    spc("Tiefling", "Otherworldly Presence", { statics: spellsAt({ 1: ["Thaumaturgy"] }) }),
    legacy("Tiefling", "Abyssal", { resist: ["Poison"], spells: { 1: ["Poison Spray"], 3: ["Ray of Sickness"], 5: ["Hold Person"] } }),
    legacy("Tiefling", "Chthonic", { resist: ["Necrotic"], spells: { 1: ["Chill Touch"], 3: ["False Life"], 5: ["Ray of Enfeeblement"] } }),
    legacy("Tiefling", "Infernal", { resist: ["Fire"], spells: { 1: ["Fire Bolt"], 3: ["Hellish Rebuke"], 5: ["Darkness"] } }),
    spc("Dragonborn", "Draconic Flight", { activation: "bonus", target: "self", roll: "none", uses: { max: 1, recharge: "long" }, onUse: { effects: [{ name: "Draconic Flight", duration: min(10), movement: "Fly (equal to your Speed)" }] } }, 5)
  );
  const dragon = ((R.species.Dragonborn || {}).lineage || {}).options || {};
  Object.keys(dragon).forEach((color) => {
    const type = dragon[color].damageType;
    M.push(
      lin("Dragonborn", color, `Damage Resistance: ${type}`, { statics: { resist: [type] } }),
      lin("Dragonborn", color, `Breath Weapon (${type})`, { activation: "action", target: "creature", targets: "any", roll: "save", save: { ability: "Dexterity", dc: "8+CON+PROF" },
        damage: [{ dice: byLevel({ 1: "1d10", 5: "2d10", 11: "3d10", 17: "4d10" }), type }], halfOnSave: true, uses: { max: "PROF", recharge: "long" }, range: { kind: "self", feet: 0 },
        versions: [{ name: "15-foot Cone", area: { shape: "cone", size: 15 } }, { name: "30-foot Line", area: { shape: "line", size: 30, width: 5 } }] })
    );
  });

  // ── What the class and subclass features above still needed (SRD 5.2.1): each one is written in the same format a Content Pack uses. ──
  const find = (who, name) => M.find((m) => m.name === name && (m.grantedBy.name === who || m.grantedBy.class === who));
  const set = (who, name, patch) => { const m = find(who, name); if (m) Object.assign(m, patch); };
  const md = (n, die) => `${n}d${die}`;
  const BPS = ["Bludgeoning", "Piercing", "Slashing"];
  // Reactions that change the damage of the attack that triggered them
  set("Rogue", "Uncanny Dodge", { trigger: "hit", onUse: { effects: [{ name: "Uncanny Dodge", duration: rounds(1), halveNextDamage: true, note: "The damage of the attack that hit you is halved." }] }, text: "When an attacker that you can see hits you with an attack roll, you can take a Reaction to halve the attack's damage against you (round down)." });
  set("Monk", "Deflect Attacks", { trigger: "hit", onUse: { effects: [{ name: "Deflect Attacks", duration: rounds(1), reduceNextDamage: { dice: "1d10+DEX+LEVEL", types: BPS }, note: "The damage of the attack that hit you is reduced. If it drops to 0, you can redirect it (Deflect Attacks: Redirect)." }] },
    atLevel: { 13: { onUse: { effects: [{ name: "Deflect Attacks", duration: rounds(1), reduceNextDamage: { dice: "1d10+DEX+LEVEL" }, note: "Deflect Energy: any damage type. If it drops to 0, you can redirect it (Deflect Attacks: Redirect)." }] } } } });
  M.push(cls("Monk", 3, "Deflect Attacks: Redirect", { activation: "free", target: "creature", roll: "save", save: { ability: "Dexterity", dc: "8+WIS+PROF" }, uses: { pool: "Focus Points", cost: 1 },
    damage: [{ dice: ["2d6+DEX", "2d6+DEX", "2d6+DEX", "2d6+DEX", "2d8+DEX", "2d8+DEX", "2d8+DEX", "2d8+DEX", "2d8+DEX", "2d8+DEX", "2d10+DEX", "2d10+DEX", "2d10+DEX", "2d10+DEX", "2d10+DEX", "2d10+DEX", "2d12+DEX", "2d12+DEX", "2d12+DEX", "2d12+DEX"], type: "" }],
    text: "If Deflect Attacks reduces the damage to 0, you can expend 1 Focus Point to redirect some of the attack's force: a creature you can see within 5 feet (melee) or 60 feet (ranged, not behind Total Cover) makes a Dexterity saving throw or takes two rolls of your Martial Arts die plus your Dexterity modifier, of the attack's damage type." }));
  set("Monk", "Slow Fall", { onUse: { effects: [{ name: "Slow Fall", duration: rounds(1), reduceNextDamage: { dice: "5*LEVEL" }, note: "The falling damage you take is reduced." }] }, text: "When you fall, you can take a Reaction to reduce any damage you take from the fall by an amount equal to five times your Monk level." });
  set("Hunter", "Superior Hunter's Defense", { trigger: "damage", onUse: { effects: [{ name: "Superior Hunter's Defense", duration: rounds(1), halveNextDamage: true, note: "Resistance to that damage, and to other damage of the same type, until the end of the current turn." }] } });
  // Barbarian
  M.push(cls("Barbarian", 7, "Instinctive Pounce", { statics: { passives: { remindAfter: [{ after: "Rage", text: "Instinctive Pounce: as part of that Bonus Action, you can move up to half your Speed.", freeMove: "half" }] } } }),
    cls("Barbarian", 18, "Indomitable Might", { statics: { passives: { scoreFloor: ["Strength"] } } }));
  // Bard
  M.push(cls("Bard", 5, "Font of Inspiration", { activation: "free", target: "self", roll: "none", spendSlot: "any", regain: { pool: "Bardic Inspiration", amount: 1 }, text: "You can expend a spell slot (no action required) to regain one expended use of Bardic Inspiration. The lowest slot you have left is spent." }),
    cls("Bard", 10, "Magical Secrets", { statics: { extraSpellLists: ["Cleric", "Druid", "Wizard"] } }),
    cls("Bard", 18, "Superior Inspiration", { statics: { passives: { regainOnInitiative: [{ pool: "Bardic Inspiration", to: 2 }] } } }),
    sub("Bard", "College of Lore", 6, "Magical Discoveries", { statics: { spellPicks: [{ label: "Magical Discoveries", count: 2, level: "slot", lists: ["Cleric", "Druid", "Wizard"] }] } }));
  // Cleric
  { const b = find("Cleric", "Blessed Strikes"); const ps = b && b.options.choices.find((c) => c.name === "Potent Spellcasting");
    if (ps) ps.atLevel = { 14: { activation: "free", target: "creature", roll: "none", onUse: { tempHP: "2*WIS" }, text: "Improved Blessed Strikes: when you cast a Cleric cantrip and deal damage to a creature with it, you can give yourself or another creature within 60 feet Temporary Hit Points equal to twice your Wisdom modifier. Use this after the damage." } }; }
  set("Cleric", "Divine Intervention", { onUse: { effects: [{ name: "Divine Intervention", duration: rounds(1), nextSpellFree: { maxLevel: 5, list: "Cleric", noReaction: true, sameAction: true }, note: "Cast any Cleric spell of level 5 or lower that doesn't require a Reaction, without a spell slot or Material components, as part of the same action. They are on the Spells tab until you cast one." }] },
    atLevel: { 20: { onUse: { effects: [{ name: "Divine Intervention", duration: rounds(1), nextSpellFree: { maxLevel: 5, list: "Cleric", noReaction: true, sameAction: true, also: ["Wish"], alsoWait: "2d4" }, note: "Greater Divine Intervention: you can choose Wish. If you do, you can't use Divine Intervention again until you finish 2d4 Long Rests. Those are rolled and counted." }] } } } });
  // Druid
  M.push(cls("Druid", 5, "Wild Resurgence: Slot for Wild Shape", { activation: "free", target: "self", roll: "none", spendSlot: "any", regain: { pool: "Wild Shape", amount: 1 }, text: "Once on each of your turns, if you have no uses of Wild Shape left, you can expend a spell slot (no action required) to give yourself one use." }),
    cls("Druid", 5, "Wild Resurgence: Wild Shape for a Slot", { activation: "free", target: "self", roll: "none", uses: { max: 1, recharge: "long" }, extraCost: { pool: "Wild Shape", cost: 1 }, regain: { slot: 1 }, text: "You can expend one use of Wild Shape (no action required) to give yourself a level 1 spell slot, once per Long Rest." }),
    cls("Druid", 20, "Archdruid", { statics: { passives: { regainOnInitiative: [{ pool: "Wild Shape", to: 1 }] } }, activation: "free", target: "self", roll: "none", uses: { max: 1, recharge: "long" },
      versions: [1, 2, 3, 4].map((n) => ({ name: `Nature Magician: ${n} Wild Shape for a Level ${2 * n} slot`, extraCost: { pool: "Wild Shape", cost: n }, regain: { slot: 2 * n } })),
      text: "Evergreen Wild Shape: when you roll Initiative with no uses of Wild Shape left, you regain one. Nature Magician: convert unexpended uses of Wild Shape into one spell slot, 2 spell levels per use, once per Long Rest. Longevity: you age one year for every ten." }));
  { const e = find("Druid", "Elemental Fury"); const ps = e && e.options.choices.find((c) => c.name === "Potent Spellcasting"); if (ps) ps.atLevel = { 15: { statics: { cantripDamage: "WIS", cantripRange: 300 } } }; }
  M.push(cls("Druid", 18, "Beast Spells", { statics: { passives: { castInForm: true } } }));
  // Fighter
  M.push(cls("Fighter", 5, "Tactical Shift", { statics: { passives: { remindAfter: [{ after: "Second Wind", text: "Tactical Shift: you can move up to half your Speed without provoking Opportunity Attacks.", freeMove: "half", noOpportunityAttacks: true }] } } }),
    cls("Fighter", 9, "Tactical Master", { statics: { passives: { tacticalMaster: true } } }),
    cls("Fighter", 13, "Studied Attacks", { statics: { passives: { studiedAttacks: true } } }),
    sub("Fighter", "Champion", 10, "Heroic Warrior", { statics: { passives: { heroicEachTurn: true } } }),
    sub("Fighter", "Champion", 18, "Survivor", { statics: { passives: { deathAdv: true, deathCritOn: 18, heroicRally: "5+CON" } } }));
  // Monk
  M.push(cls("Monk", 6, "Empowered Strikes", { statics: { unarmedForce: true } }),
    cls("Monk", 9, "Acrobatic Movement", { statics: { moves: ["Along vertical surfaces and across liquids on your turn (no armor or Shield)"] } }),
    cls("Monk", 15, "Perfect Focus", { statics: { passives: { regainOnInitiative: [{ pool: "Focus Points", to: 4 }] } } }),
    sub("Monk", "Warrior of the Open Hand", 11, "Fleet Step", { statics: { passives: { extraBonusAfter: ["Step of the Wind"], remindAfter: [{ after: "*bonus", text: "Fleet Step: you can also use Step of the Wind right after that Bonus Action." }] } } }));
  // Paladin
  M.push(cls("Paladin", 14, "Restoring Touch", { feature: "Lay On Hands", activation: "bonus", target: "creature", roll: "none", uses: { pool: "Lay On Hands", cost: 5 }, removes: { conditions: ["Blinded", "Charmed", "Deafened", "Frightened", "Paralyzed", "Stunned"], count: 1 },
      text: "When you use Lay On Hands on a creature, you can also remove one of these conditions from it, expending 5 Hit Points from the pool for each: Blinded, Charmed, Deafened, Frightened, Paralyzed or Stunned. Those points don't restore Hit Points." }),
    sub("Paladin", "Oath of Devotion", 15, "Smite of Protection", { statics: { passives: { remindAfter: [{ after: "Divine Smite", text: "Smite of Protection: you and your allies in your Aura of Protection have Half Cover until the start of your next turn (use Smite of Protection on them)." }] } },
      activation: "free", target: "creature", targets: "any", roll: "none", onUse: { effects: [{ name: "Half Cover (Smite of Protection)", duration: rounds(1), ac: 2, note: "+2 to Armor Class and Dexterity saving throws while in the Paladin's aura, until the start of the Paladin's next turn." }] } }));
  { const ap = find("Paladin", "Aura of Protection"); if (ap) ap.atLevel = { 18: { onUse: { effects: [{ name: "Aura of Protection", savingThrows: "MAX(1,CHA)", note: "Aura Expansion: a 30-foot Emanation. Only while within it; remove it when the creature leaves." }] } } }; }
  M.push(cls("Paladin", 18, "Aura Expansion", { statics: { aura: { feet: 30 } } }));
  // Ranger
  M.push(cls("Ranger", 20, "Foe Slayer", { statics: { spellMods: [{ spell: "Hunter's Mark", markDie: "1d10" }] } }),
    cls("Ranger", 13, "Relentless Hunter", { statics: { passives: { concProtect: ["Hunter's Mark"] } } }),
    cls("Ranger", 17, "Precise Hunter", { statics: { passives: { advVsMarked: "Hunter's Mark" } } }),
    sub("Ranger", "Hunter", 11, "Superior Hunter's Prey", { statics: { passives: { markSplash: { of: "Hunter's Mark", feet: 30, name: "Superior Hunter's Prey" } } } }),
    sub("Ranger", "Hunter", 3, "Hunter's Lore", { statics: { passives: { revealMarked: "Hunter's Mark" } } }));
  // Rogue
  M.push(cls("Rogue", 1, "Thieves' Cant", { statics: { languages: ["Thieves' Cant"] }, options: { label: "Language", count: 1, choices: ["Common Sign Language", "Draconic", "Dwarvish", "Elvish", "Giant", "Gnomish", "Goblin", "Halfling", "Orc", "Abyssal", "Celestial", "Deep Speech", "Druidic", "Infernal", "Primordial", "Sylvan", "Undercommon"].map((l) => ({ name: l, statics: { languages: [l] } })) } }), // 2024: Thieves' Cant and one other language of your choice
    cls("Rogue", 7, "Reliable Talent", { statics: { passives: { reliableTalent: 10 } } }),
    cls("Rogue", 18, "Elusive", { statics: { passives: { elusive: true } } }),
    sub("Rogue", "Thief", 3, "Second-Story Work", { statics: { moves: ["Climb Speed equal to your Speed"], passives: { jumpDex: true } } }),
    sub("Rogue", "Thief", 9, "Cunning Strike: Stealth Attack", { sneakCost: 1, keepsHide: true, feature: "Supreme Sneak", activation: "free", target: "self", roll: "none", text: "Cost: 1d6 of your Sneak Attack. If you have the Hide action's Invisible condition, this attack doesn't end that condition on you if you end the turn behind Three-Quarters Cover or Total Cover." }),
    sub("Rogue", "Thief", 13, "Use Magic Device", { statics: { itemSlots: { Attunement: 1 }, passives: { chargeSaver: 6, anyScroll: "Intelligence" } } }),
    sub("Rogue", "Thief", 17, "Thief's Reflexes", { statics: { passives: { thiefsReflexes: true } } }));
  // Sorcerer
  { const is = find("Sorcerer", "Innate Sorcery"); if (is) M.push(cls("Sorcerer", 7, "Innate Sorcery (2 Sorcery Points)", { feature: "Sorcery Incarnate", activation: "bonus", target: "self", roll: "none", uses: { pool: "Sorcery Points", cost: 2 }, onUse: is.onUse,
    text: "Sorcery Incarnate: if you have no uses of Innate Sorcery left, you can use it by spending 2 Sorcery Points. While it is active, you can use up to two Metamagic options on each spell you cast." })); }
  M.push(cls("Sorcerer", 20, "Arcane Apotheosis", { statics: { passives: { freeMetamagic: true } } }), cls("Sorcerer", 7, "Sorcery Incarnate", { statics: { passives: { twoMetamagics: true } } }));
  // Warlock
  set("Warlock", "Magical Cunning", { onUse: {}, regain: { pactSlots: "half" }, text: "You can perform an esoteric rite for 1 minute. At the end of it, you regain expended Pact Magic spell slots but no more than half your maximum (round up). Once per Long Rest.", atLevel: { 20: { regain: { pactSlots: "all" }, text: "Eldritch Master: when you use Magical Cunning, you regain all your expended Pact Magic spell slots." } } });
  M.push(cls("Warlock", 11, "Mystic Arcanum", { statics: { spellPicks: [{ label: "Mystic Arcanum (level 6)", count: 1, level: 6, lists: ["Warlock"], cast: "once" }] },
    atLevel: { 13: { statics: { spellPicks: [6, 7].map((l) => ({ label: `Mystic Arcanum (level ${l})`, count: 1, level: l, lists: ["Warlock"], cast: "once" })) } },
      15: { statics: { spellPicks: [6, 7, 8].map((l) => ({ label: `Mystic Arcanum (level ${l})`, count: 1, level: l, lists: ["Warlock"], cast: "once" })) } },
      17: { statics: { spellPicks: [6, 7, 8, 9].map((l) => ({ label: `Mystic Arcanum (level ${l})`, count: 1, level: l, lists: ["Warlock"], cast: "once" })) } } } }));
  const inv = (name, rest, prereq) => ({ name, ...(prereq ? { prereq } : {}), ...rest });
  const free = (spell, self, extra) => ({ statics: { spells: { 1: [spell] }, spellUses: [{ spell, cast: "atWill", ...(self ? { self: true } : {}), ...(extra || {}) }] } });
  M.push(cls("Warlock", 1, "Eldritch Invocations", { options: { label: "Invocation", count: [1, 3, 3, 3, 5, 5, 6, 6, 7, 7, 7, 8, 8, 8, 9, 9, 9, 10, 10, 10], choices: [
    inv("Agonizing Blast ($S)", { perSpell: { list: "Warlock", level: 0, damage: true }, statics: { spellMods: [{ spell: "$S", damage: "CHA", note: "Agonizing Blast adds your Charisma modifier to its damage." }] } }, { level: 2 }),
    inv("Armor of Shadows", free("Mage Armor", true)),
    inv("Ascendant Step", free("Levitate", true), { level: 5 }),
    inv("Devil's Sight", { statics: { senses: ["Devil's Sight 120 ft. (sees normally in Dim Light and magical or nonmagical Darkness)"] } }, { level: 2 }),
    inv("Devouring Blade", { statics: { passives: { pactAttacks: 3 } } }, { level: 12, has: ["Thirsting Blade"] }),
    inv("Eldritch Mind", { statics: { passives: { concAdvantage: true } } }),
    inv("Eldritch Smite", { activation: "free", target: "creature", roll: "none", spendSlot: "pact", damage: [{ dice: "(1+PACTLEVEL)d8", type: "Force" }], text: "Once per turn when you hit a creature with your pact weapon, you can expend a Pact Magic spell slot to deal an extra 1d8 Force damage plus another 1d8 per level of the slot, and you can give the target the Prone condition if it is Huge or smaller. Use this after the hit." }, { level: 5, has: ["Pact of the Blade"] }),
    inv("Eldritch Spear ($S)", { perSpell: { list: "Warlock", level: 0, damage: true, minRange: 10 }, statics: { spellMods: [{ spell: "$S", range: "30*LEVEL", note: "Eldritch Spear adds 30 feet per Warlock level to its range." }] } }, { level: 2 }),
    inv("Fiendish Vigor", free("False Life", true, { maxRoll: true, note: "Fiendish Vigor: the Temporary Hit Points are the highest number." }), { level: 2 }),
    inv("Gaze of Two Minds", { activation: "bonus", target: "creature", roll: "none", onUse: { effects: [{ name: "Gaze of Two Minds", duration: rounds(2), note: "The Warlock perceives through this creature's senses. Maintain it with a Bonus Action each turn." }] } }, { level: 5 }),
    inv("Gift of the Depths", { statics: { moves: ["Swim Speed equal to your Speed (and breathe underwater)"], spells: { 1: ["Water Breathing"] }, spellUses: [{ spell: "Water Breathing", cast: "once" }] } }, { level: 5 }),
    inv("Gift of the Protectors", { activation: "action", target: "creature", targets: "MAX(1,CHA)", roll: "none", onUse: { effects: [{ name: "Gift of the Protectors", dropTo1Instead: true, sharedWard: true, note: "Its name is on the page in the Book of Shadows. When any named creature is reduced to 0 Hit Points but not killed outright, it drops to 1 Hit Point instead; then no one benefits until the Warlock finishes a Long Rest." }] } }, { level: 9, has: ["Pact of the Tome"] }),
    inv("Investment of the Chain Master", { text: "Your familiar gains a Fly or Swim Speed of 40 feet; you can command it to take the Attack action as a Bonus Action; its Bludgeoning, Piercing or Slashing damage can be Necrotic or Radiant; it uses your spell save DC; and you can take a Reaction to give it Resistance to damage it takes.", activation: "bonus", target: "self", roll: "none" }, { level: 5, has: ["Pact of the Chain"] }),
    inv("Lessons of the First Ones", { grantsFeat: "Origin", repeatable: true }, { level: 2 }),
    inv("Lifedrinker", { activation: "free", target: "creature", roll: "none", damage: [{ dice: "1d6", type: "Necrotic" }], text: "Once per turn when you hit a creature with your pact weapon, you deal an extra 1d6 Necrotic, Psychic or Radiant damage, and you can expend a Hit Point Die to regain Hit Points equal to its roll plus your Constitution modifier (minimum 1). Use this after the hit." }, { level: 9, has: ["Pact of the Blade"] }),
    inv("Mask of Many Faces", free("Disguise Self"), { level: 2 }),
    inv("Master of Myriad Forms", free("Alter Self"), { level: 5 }),
    inv("Misty Visions", free("Silent Image"), { level: 2 }),
    inv("One with Shadows", free("Invisibility", true, { note: "One with Shadows: only while in Dim Light or Darkness." }), { level: 5 }),
    inv("Otherworldly Leap", free("Jump", true), { level: 2 }),
    inv("Pact of the Blade", { statics: { pactWeapon: true }, activation: "bonus", target: "self", roll: "none", text: "As a Bonus Action, you conjure a pact weapon (a Simple or Martial Melee weapon) or bond with a magic weapon you touch. You are proficient with it, it is a Spellcasting Focus, its attacks can use Charisma, and it can deal Necrotic, Psychic or Radiant damage. The weapon's (pact weapon) attack uses this." }),
    inv("Pact of the Chain", free("Find Familiar", false, { note: "Pact of the Chain: cast it as a Magic action. Special forms: Imp, Pseudodragon, Quasit, Skeleton, Sphinx of Wonder, Sprite or Venomous Snake." })),
    inv("Pact of the Tome", { statics: { spellPicks: [{ label: "Book of Shadows cantrips", count: 3, level: 0, lists: "any" }, { label: "Book of Shadows rituals", count: 2, level: 1, lists: "any", ritual: true }] } }),
    inv("Repelling Blast ($S)", { perSpell: { list: "Warlock", level: 0, damage: true, attack: true }, statics: { spellMods: [{ spell: "$S", note: "Repelling Blast: when it hits a Large or smaller creature, you can push the creature up to 10 feet straight away from you." }] } }, { level: 2 }),
    inv("Thirsting Blade", { statics: { passives: { pactAttacks: 2 } } }, { level: 5, has: ["Pact of the Blade"] }),
    inv("Visions of Distant Realms", free("Arcane Eye"), { level: 9 }),
    inv("Whispers of the Grave", free("Speak with Dead"), { level: 7 }),
    inv("Witch Sight", { statics: { senses: ["Truesight 30 ft."] } }, { level: 15 })
  ] } }));
  // Wizard
  M.push(cls("Wizard", 1, "Spellbook", { statics: { spellbook: { start: 6, perLevel: 2, lists: ["Wizard"] } } }),
    cls("Wizard", 1, "Ritual Adept", { statics: { ritualsFromBook: true }, text: "You can cast any spell as a Ritual if that spell has the Ritual tag and the spell is in your spellbook. You needn’t have the spell prepared, but you must read from the book to cast a spell in this way." }),
    cls("Wizard", 18, "Spell Mastery", { statics: { spellPicks: [{ label: "Spell Mastery (level 1)", count: 1, level: 1, lists: ["Wizard"], fromBook: true, castingTime: "Action", cast: "atWill" }, { label: "Spell Mastery (level 2)", count: 1, level: 2, lists: ["Wizard"], fromBook: true, castingTime: "Action", cast: "atWill" }] } }),
    cls("Wizard", 20, "Signature Spells", { statics: { spellPicks: [{ label: "Signature Spells", count: 2, level: 3, lists: ["Wizard"], fromBook: true, cast: "short" }] } }),
    sub("Wizard", "Evoker", 3, "Evocation Savant", { statics: { spellPicks: [{ label: "Evocation Savant (free in your spellbook, prepare them as usual)", count: 2, level: 2, upTo: true, lists: ["Wizard"], school: "Evocation", cast: "book" },
      { label: "Evocation Savant: one more for each new level of spell slots", count: [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 7, 7], level: "slot", lists: ["Wizard"], school: "Evocation", cast: "book" }] } }),
    sub("Wizard", "Evoker", 6, "Sculpt Spells", { statics: { passives: { sculptSpells: true } } }));
  // Species traits that still needed it
  M.push(spc("Halfling", "Luck", { statics: { passives: { luck: true } } }),
    spc("Goliath", "Powerful Build", { statics: { passives: { escapeAdv: ["Grappled"], carrySize: true } } }),
    spc("Halfling", "Halfling Nimbleness", { statics: { passives: { throughLarger: true } } }),
    spc("Halfling", "Naturally Stealthy", { statics: { passives: { hideBehindLarger: true } } }),
    spc("Human", "Resourceful", { statics: { passives: { heroicOnLongRest: true } } }),
    spc("Elf", "Trance", { statics: { passives: { longRestSecs: 14400, noSleep: true } } }));

  // Feats (SRD 5.2.1). A feat's Ability Score Increase and its choices (skills, Magic Initiate spells) are picked in the builder;
  // everything else it does is written here, in the same format a Content Pack uses.
  const feat = (f, name, rest) => ({ name, grantedBy: { type: "feat", name: f }, ...rest });
  const ALL_BUT = (no) => ["Acid", "Bludgeoning", "Cold", "Fire", "Force", "Lightning", "Necrotic", "Piercing", "Poison", "Psychic", "Radiant", "Slashing", "Thunder"].filter((t) => !no.includes(t));
  M.push(
    feat("Alert", "Alert", { statics: { initiative: "PROF", passives: { initiativeSwap: true } } }),
    feat("Savage Attacker", "Savage Attacker", { statics: { passives: { savageAttacker: true } } }),
    feat("Grappler", "Grappler", { statics: { passives: { grappledAdvantage: true, punchAndGrab: true, freeDrag: true } } }),
    feat("Archery", "Archery", { statics: { passives: { rangedWeaponAttack: 2 } } }),
    feat("Defense", "Defense", { statics: { acBonus: { formula: 1, when: "armor" } } }),
    feat("Great Weapon Fighting", "Great Weapon Fighting", { statics: { passives: { greatWeaponFighting: true } } }),
    feat("Two-Weapon Fighting", "Two-Weapon Fighting", { statics: { passives: { twoWeaponFighting: true } } }),
    feat("Boon of Combat Prowess", "Peerless Aim", { statics: { passives: { peerlessAim: true } } }),
    feat("Boon of Dimensional Travel", "Blink Steps", { statics: { passives: { blinkSteps: 30 } } }),
    feat("Boon of Fate", "Improve Fate", { statics: { passives: { improveFate: { dice: "2d4" } } } }),
    feat("Boon of Irresistible Offense", "Overcome Defenses", { statics: { passives: { overcomeDefenses: ["Bludgeoning", "Piercing", "Slashing"], overwhelmingStrike: true } } }),
    feat("Boon of Spell Recall", "Free Casting", { statics: { passives: { freeCasting: 4 } } }),
    feat("Boon of the Night Spirit", "Merge with Shadows", { needsDimLight: true, activation: "bonus", target: "self", roll: "none",
      onUse: { conditions: [{ name: "Invisible" }], effects: [{ name: "Merge with Shadows", endsAfterAnyAction: true, note: "Only while within Dim Light or Darkness. The Invisible condition ends immediately after you take an action, a Bonus Action, or a Reaction." }] } }),
    feat("Boon of the Night Spirit", "Shadowy Form", { statics: { passives: { resistInDim: ALL_BUT(["Psychic", "Radiant"]) } } }),
    feat("Boon of Truesight", "Truesight", { statics: { senses: ["Truesight 60 ft."] } })
  );

  // Rock Gnome: a clockwork device with one effect of Prestidigitation (three at a time, 8 hours each)
  M.push({ name: "Clockwork Device", grantedBy: { type: "lineage", species: "Gnome", name: "Rock Gnome", level: 1 }, activation: "action", minutes: 10, target: "self", roll: "none",
    text: "You spend 10 minutes casting Prestidigitation to create a Tiny clockwork device (AC 5, 1 HP). It produces the effect you choose whenever a creature takes a Bonus Action to activate it with a touch. You can have three at a time. Each falls apart after 8 hours, or when you dismantle it with a touch as a Utilize action.",
    versions: [["Sensory effect", "It makes one harmless sensory effect you chose, such as a shower of sparks, a puff of wind, faint musical notes or an odd odor."], ["Fire starter", "It lights a candle, a torch or a small campfire."], ["Fire snuffer", "It snuffs out a candle, a torch or a small campfire."], ["Cleaner", "It cleans an object no larger than 1 cubic foot."], ["Soiler", "It soils an object no larger than 1 cubic foot."], ["Minor sensation", "It chills, warms or flavors up to 1 cubic foot of nonliving material for 1 hour, whichever you chose."], ["Magic mark", "It makes a color, a small mark or a symbol appear on an object or a surface for 1 hour."], ["Minor creation", "It makes a nonmagical trinket or an illusory image that fits in your hand and lasts until the end of your next turn."]].map(([n, t]) => ({ name: n, creates: [{ name: "Clockwork device: " + n, family: "Clockwork device", most: 3, duration: { amount: 8, unit: "hours" }, note: "AC 5, 1 Hit Point. A Bonus Action and a touch set it off. " + t }] })) });

  window.HBA_MECHANICS = M;
})();
