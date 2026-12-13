// Copyright (c) 2025-2026 The Homebrew Academy. All rights reserved. See COPYRIGHT.md. SRD 5.2.1 content is CC BY 4.0.
// The Homebrew Academy's own content, built in: it shows in the Character Builder as the batch "The Homebrew Academy"
// and can be switched off with Enable / Disable Content like any other batch.
// It is one pack: everything The Homebrew Academy makes goes in it (the Mentalist included).
window.HBA_ACADEMY_PACKS = [{
 "format": "homebrew-academy-content",
 "version": 1,
 "name": "The Homebrew Academy",
 "author": "The Homebrew Academy",
 "batch": "The Homebrew Academy",
 "builtin": true,
 "rules": [
  {
   "name": "All Spells Require Concentration",
   "category": "Spellcasting",
   "toggle": "castConc",
   "text": "Casting any spell takes your Concentration, so you can't cast a spell while you are concentrating on another one. (By the 2024 rules, only a spell with Concentration in its duration needs it, and casting one ends the spell you were concentrating on.)"
  },
  {
   "name": "Crafting: Pay for Materials Day by Day",
   "category": "Downtime",
   "toggle": "craftDaily",
   "defOff": true,
   "text": "You don't have to pay for all of a crafting project's raw materials when you start. The cost is split over its days of work, and each day of work pays its share. A helper's days use materials too, so with help you pay faster: the crafter can ask the helper to pay for their own days, and if the helper won't, the crafter is asked to pay or go without the help. (By the 2024 rules, the raw materials are paid in full when the work starts.)"
  },
  {
   "name": "Steering a Vehicle Takes Your Action",
   "category": "Vehicles",
   "toggle": "steerAction",
   "defOff": true,
   "text": "Moving a vehicle on your turn takes your Action. (Without this rule it works like riding a controlled mount: steering costs nothing, the vehicle moves at its own speed on the driver's turn, and the driver still has their Action.)"
  },
  {
   "name": "Vehicle Stations: When Creatures Change Station",
   "category": "Vehicles",
   "toggle": "stationTiming",
   "text": "When a creature aboard a vehicle can move from one station to another (the helm, a ballista, the rigging) in combat. Out of combat they can move whenever they like.",
   "options": [
    {"id": "own", "name": "On their own turn", "text": "Each creature changes station on its own turn."},
    {"id": "helm", "name": "On the helmsman's turn", "text": "Everyone aboard changes station when the creature at the helm takes its turn."},
    {"id": "any", "name": "Any time", "text": "Creatures change station whenever they like, even on someone else's turn."},
    {"id": "vehicle", "name": "On the vehicle's own turn", "text": "The vehicle has its own place in the Initiative order, and everyone aboard changes station on that turn."}
   ]
  },
  {
   "name": "Full Swap",
   "category": "Equipment and Hands",
   "toggle": "fullSwap",
   "text": "Swapping what is in your hand for another Medium or smaller item you can grasp is one full swap: putting the first away and taking the second counts as a single draw or stow, so it needs only the free one that comes with an attack, or your one object interaction. Each attack gives one free weapon swap, and it does not carry over to the next attack. (The 2024 rules count putting one weapon away and drawing another as two separate steps.)"
  }
 ],
 "subclasses": {
  "Ranger": {
   "Horizon Walker": {
    "3": [
     "Horizon Walker Spells",
     "Planar Rift",
     "Planar Warden"
    ],
    "7": [
     "Planar Strike"
    ],
    "11": [
     "Paired Rift"
    ],
    "15": [
     "Planar Exile"
    ]
   }
  },
  "Warlock": {
   "The Undying": {
    "3": [
     "Undying Spells",
     "Undying Transformation",
     "Phylactery of the Undying"
    ],
    "6": [
     "Deathly Servitude"
    ],
    "10": [
     "Phylactery Bond"
    ],
    "14": [
     "Deathless Apotheosis"
    ]
   }
  }
 },
 "abilities": [
  {
   "name": "Horizon Walker Spells",
   "grantedBy": {
    "type": "subclass",
    "name": "Horizon Walker",
    "level": 3
   },
   "statics": {
    "spells": {
     "3": [
      "Protection from Evil and Good"
     ],
     "5": [
      "Misty Step"
     ],
     "9": [
      "Haste"
     ],
     "13": [
      "Banishment"
     ],
     "17": [
      "Teleportation Circle"
     ]
    }
   },
   "text": "When you reach a Ranger level specified in the Horizon Walker Spells table, you thereafter always have the listed spells prepared."
  },
  {
   "name": "Planar Rift",
   "grantedBy": {
    "type": "subclass",
    "name": "Horizon Walker",
    "level": 3
   },
   "activation": "free",
   "target": "creature",
   "roll": "none",
   "damage": [
    {
     "dice": "1d6",
     "type": "Force"
    }
   ],
   "atLevel": {
    "11": {
     "damage": [
      {
       "dice": "2d6",
       "type": "Force"
      }
     ]
    },
    "17": {
     "damage": [
      {
       "dice": "3d6",
       "type": "Force"
      }
     ]
    }
   },
   "text": "Whenever you cast Hunter’s Mark or use it to mark a new target, you can also tear open a Rift: a shimmering 5-foot-radius Sphere in an unoccupied space within 10 feet of the marked creature. The Rift doesn’t occupy its space and lasts for 1 minute, or until you open another one. You can have only one Rift open at a time.\nWhile your Rift is open, once on each of your turns you can force a creature of your choice within 10 feet of the Rift to take 1d6 Force damage. This damage increases to 2d6 when you reach Ranger level 11 and 3d6 when you reach Ranger level 17."
  },
  {
   "name": "Otherworldly Sense",
   "feature": "Planar Warden",
   "grantedBy": {
    "type": "subclass",
    "name": "Horizon Walker",
    "level": 3
   },
   "activation": "action",
   "target": "self",
   "roll": "none",
   "uses": {
    "max": "MAX(1,WIS)",
    "recharge": "short"
   },
   "onUse": {
    "effects": [
     {
      "name": "Otherworldly Sense",
      "duration": {
       "amount": 1,
       "unit": "rounds"
      },
      "note": "You know the location of any Aberration, Celestial, Elemental, Fey, or Fiend within 60 feet, and the direction of the nearest planar portal within 1 mile."
     }
    ]
   },
   "text": "Planar Warden. Otherworldly Sense. As a Magic action, you open your awareness to the planes. Until the end of your next turn, you know the location of any Aberration, Celestial, Elemental, Fey, or Fiend within 60 feet of yourself, and you know the direction of the nearest planar portal within 1 mile of yourself.\nYou can take this magic action a number of times equal to your Wisdom modifier (minimum of once) and regain all expended uses when you finish a short or long rest."
  },
  {
   "name": "Planar Anchor",
   "feature": "Planar Warden",
   "grantedBy": {
    "type": "subclass",
    "name": "Horizon Walker",
    "level": 3
   },
   "text": "Planar Warden. Planar Anchor. While your Rift is open, creatures of your choice within 10 feet of it can’t teleport or leave their current plane of existence, unless they do so through your Rifts."
  },
  {
   "name": "Planar Strike",
   "grantedBy": {
    "type": "subclass",
    "name": "Horizon Walker",
    "level": 7
   },
   "text": "When you hit a creature with an attack roll using a weapon, you can make the attack a Planar Strike. A Planar Strike deals Force damage instead of its normal damage type, and you can activate the Push or Slow mastery property with it in addition to a different mastery property you’re using with that weapon.\nEach time you use this feature, you can teleport up to 10 feet to an unoccupied space you can see."
  },
  {
   "name": "Paired Rift",
   "grantedBy": {
    "type": "subclass",
    "name": "Horizon Walker",
    "level": 11
   },
   "activation": "reaction",
   "target": "creature",
   "roll": "save",
   "save": {
    "ability": "Charisma",
    "dc": "SPELLDC"
   },
   "trigger": "when a Large or smaller creature you can see enters a space within 10 feet of one of your Rifts or starts its turn there",
   "text": "You can now have two Rifts open at a time; creating a third closes the oldest.\nAlternatively, you can take the Magic action to open a Rift in an unoccupied space you can see within 30 feet of yourself. You can take this Magic action a number of times equal to your Wisdom modifier (minimum of once), and you regain all expended uses when you finish a Long Rest.\nWhile your two Rifts are within 60 feet of each other, you can send creatures through them. When a Large or smaller creature you can see enters a space within 10 feet of one of your Rifts or starts its turn there, you can take a Reaction to teleport it to an unoccupied space within your other Rift. An unwilling creature can make a Charisma saving throw against your spell save DC, and it isn’t teleported on a successful save."
  },
  {
   "name": "Open a Rift",
   "grantedBy": {
    "type": "subclass",
    "name": "Horizon Walker",
    "level": 11
   },
   "activation": "action",
   "target": "self",
   "roll": "none",
   "uses": {
    "max": "MAX(1,WIS)",
    "recharge": "long"
   },
   "text": "Paired Rift. You can take the Magic action to open a Rift in an unoccupied space you can see within 30 feet of yourself. You can take this Magic action a number of times equal to your Wisdom modifier (minimum of once), and you regain all expended uses when you finish a Long Rest."
  },
  {
   "name": "Planar Exile",
   "grantedBy": {
    "type": "subclass",
    "name": "Horizon Walker",
    "level": 15
   },
   "text": "When the target of your Hunter’s Mark fails the Charisma saving throw against your Paired Rift, you can banish it instead of teleporting it. Until the start of your next turn, the creature vanishes from the world. When it returns, it appears in an unoccupied space of your choice within 5 feet of one of your Rifts and takes Force damage equal to your Planar Rift damage.\nOnce you banish a creature in this way, you can’t banish that creature again until the end of your next turn."
  },
  {
   "name": "Undying Spells",
   "grantedBy": {
    "type": "subclass",
    "name": "The Undying",
    "level": 3
   },
   "statics": {
    "spells": {
     "3": [
      "Inflict Wounds",
      "Ray of Sickness",
      "Blindness/Deafness",
      "Gentle Repose"
     ],
     "5": [
      "Summon Undead",
      "Speak with Dead"
     ],
     "7": [
      "Blight",
      "Death Ward"
     ],
     "9": [
      "Antilife Shell",
      "Cloudkill"
     ]
    }
   },
   "text": "The magic of your patron ensures you always have certain spells ready; when you reach a Warlock level specified in the Undying Spells table, you thereafter always have the listed spells prepared."
  },
  {
   "name": "Undying Transformation",
   "grantedBy": {
    "type": "subclass",
    "name": "The Undying",
    "level": 3
   },
   "activation": "bonus",
   "target": "self",
   "roll": "none",
   "uses": {
    "max": 1,
    "recharge": "short"
   },
   "onUse": {
    "effects": [
     {
      "name": "Undying Transformation",
      "duration": {
       "amount": 1,
       "unit": "minutes"
      },
      "weaponDamage": {
       "dice": "1d8",
       "type": "Necrotic"
      },
      "note": "Once per turn when you hit a creature with an attack, the attack deals an extra 1d8 Necrotic damage, and you regain Hit Points equal to half the result of that roll (rounded down)."
     }
    ]
   },
   "text": "As a Bonus Action, you can enter a state of Undying Transformation, which lasts for 1 minute or until you end it (no action required). While transformed, once per turn when you hit a creature with an attack, the attack deals an extra 1d8 Necrotic damage, and you regain Hit Points equal to half the result of that roll (rounded down). Once you use this feature, you cannot do so again until you finish a short or long rest. You also regain your use of this Undying Transformation when you use your Magical Cunning feature."
  },
  {
   "name": "Phylactery of the Undying",
   "grantedBy": {
    "type": "subclass",
    "name": "The Undying",
    "level": 3
   },
   "text": "Your patron gifts you the knowledge to craft a phylactery, a vessel that will one day serve as the anchor to your immortality. You choose a Small or Tiny object of personal significance to bind with your soul. If it is destroyed, you can spend 1 hour to recreate it in a new object of your choice. While your phylactery exists on the same plane as you, you gain the following benefits:\nDeathless Sustenance. You no longer need to eat or drink.\nCold Embrace. You can change the damage type of any attack or spell you cast to Cold damage."
  },
  {
   "name": "Deathly Servitude",
   "grantedBy": {
    "type": "subclass",
    "name": "The Undying",
    "level": 6
   },
   "activation": "reaction",
   "target": "self",
   "roll": "none",
   "trigger": "while your Undying Transformation is active, when you kill a creature that is not an Undead or Construct, or when such a creature dies within 30 feet of you",
   "text": "While your Undying Transformation is active, when you kill a creature that is not an Undead or Construct, or when such a creature dies within 30 feet of you, you can use your Reaction to cast Summon Undead without requiring a Material component or Concentration. The spell’s level equals your Proficiency Bonus. Once you cast Summon Undead this way, you can’t do so again until you activate a new Undying Transformation. You can have only one undead summoned this way at a time; summoning another causes the previous one to crumble to ash."
  },
  {
   "name": "Phylactery Bond",
   "grantedBy": {
    "type": "subclass",
    "name": "The Undying",
    "level": 10
   },
   "statics": {
    "resist": [
     "Necrotic",
     "Poison"
    ],
    "conditionImmune": [
     "Poisoned"
    ]
   },
   "text": "While your phylactery exists on the same plane as you, you gain the following benefits:\nDeathless Resilience. You no longer need to sleep, and you can finish a Long Rest in 4 hours. You have Resistance to Necrotic and Poison damage and Immunity to the Poisoned condition.\nSoul Tether. Once per day, you can use a Magic action to perceive through your phylactery as though it were the sensor created by the Scrying spell, with no components required. This effect lasts up to 1 minute. Additionally, once per day, you can use a Magic action to teleport to an unoccupied space within 5 feet of your phylactery."
  },
  {
   "name": "Soul Tether: Perceive",
   "grantedBy": {
    "type": "subclass",
    "name": "The Undying",
    "level": 10
   },
   "activation": "action",
   "target": "self",
   "roll": "none",
   "uses": {
    "max": 1,
    "recharge": "dawn"
   },
   "onUse": {
    "effects": [
     {
      "name": "Soul Tether",
      "duration": {
       "amount": 1,
       "unit": "minutes"
      },
      "note": "You perceive through your phylactery as though it were the sensor created by the Scrying spell."
     }
    ]
   },
   "text": "Soul Tether. Once per day, you can use a Magic action to perceive through your phylactery as though it were the sensor created by the Scrying spell, with no components required. This effect lasts up to 1 minute."
  },
  {
   "name": "Soul Tether: Return",
   "grantedBy": {
    "type": "subclass",
    "name": "The Undying",
    "level": 10
   },
   "activation": "action",
   "target": "self",
   "roll": "none",
   "uses": {
    "max": 1,
    "recharge": "dawn"
   },
   "text": "Soul Tether. Once per day, you can use a Magic action to teleport to an unoccupied space within 5 feet of your phylactery."
  },
  {
   "name": "Deathless Apotheosis",
   "grantedBy": {
    "type": "subclass",
    "name": "The Undying",
    "level": 14
   },
   "text": "While you are in your Undying Transformation, you have Immunity to Necrotic damage."
  },
  {
   "name": "Lichic Revival",
   "grantedBy": {
    "type": "subclass",
    "name": "The Undying",
    "level": 14
   },
   "activation": "free",
   "target": "creature",
   "targets": "any",
   "roll": "save",
   "save": {
    "ability": "Charisma",
    "dc": "SPELLDC"
   },
   "damage": [
    {
     "dice": "3d10",
     "type": "Cold"
    }
   ],
   "damageOnSuccessToo": true,
   "uses": {
    "max": 1,
    "recharge": "long"
   },
   "onFail": {
    "conditions": [
     {
      "name": "Incapacitated",
      "duration": {
       "amount": 1,
       "unit": "rounds"
      }
     }
    ]
   },
   "text": "Lichic Revival. When you are reduced to 0 Hit Points, you can unleash a burst of deathly energy. Each creature of your choice within 60 feet of you that isn’t behind Total Cover takes 3d10 Cold damage and must make a Charisma saving throw against your spell save DC. On a failed save, the creature is incapacitated until the start of its next turn.\nFurthermore, if you die outright, you begin to coalesce around your phylactery, if it exists on the same plane where you died. If you are not revived by any means within 24 hours, you reappear in an unoccupied space of your choice within 120 feet of your phylactery as if you had finished a Long Rest. Once you use this feature, you can’t use it again until you finish a Long Rest."
  },
  {
   "name": "Acuity",
   "grantedBy": {
    "type": "class",
    "name": "Mentalist"
   },
   "resource": {
    "name": "Acuity",
    "max": [
     4,
     6,
     8,
     12,
     14,
     16,
     20,
     24,
     28,
     32,
     36,
     40,
     44,
     48,
     52,
     56,
     58,
     60,
     65,
     68
    ],
    "recharge": "long"
   },
   "text": "You have a pool of psychic power called Acuity. The Acuity column of the Mentalist Features table shows how much Acuity you have. You regain all expended Acuity when you finish a Long Rest.",
   "feature": "Psicasting"
  },
  {
   "name": "Psicasting",
   "grantedBy": {
    "type": "class",
    "name": "Mentalist"
   },
   "summary": "Cast with Acuity: a slot costs 2/3/5/6/8/10/12 Acuity for Levels 1-7. One spell of Level 6+ per Short or Long Rest. Focus: a Mental Focus.",
   "text": "As a Mentalist, you draw on psychic and clairvoyant power to cast spells. See the Player's Handbook for the general rules of spellcasting.\nSpellcasting Ability. Intelligence or Charisma is your spellcasting ability for your Mentalist spells (your choice, made when you gain this feature). Your spell save DC and spell attack modifier use this ability, following the standard spellcasting rules.\nSpellcasting Focus. Your spellcasting focus for your Mentalist spells is a personal keepsake called a Mental Focus, a small object tied to a vivid memory or strong emotion, which grounds and channels your psychic power. It can be held or worn while you cast. Choose a Mental Focus, or roll a d12 on the table below to determine what it is and work with your DM to briefly describe why it matters to you.\nMental Focus (d12): 1. A faded photograph, the only picture you have of your father. 2. A small wooden bird, carved by your best friend the night before they left for war. 3. A stained recipe card, your mother's biscuit recipe, written in her hand. 4. A chipped tooth pulled from a mountain lion you once fought bare-handed. 5. A pressed flower from a grave you've never told anyone about. 6. A single loaded die from a game you lost everything on. 7. A tarnished ring that no longer fits the finger it was made for. 8. A child's drawing, folded so many times the creases have worn through. 9. A shard of glass from a window you broke the night everything changed. 10. A worn leather glove, the mate to one you buried with someone. 11. A locket with no picture inside; you've just never had the heart to fill it. 12. A small, unfinished wooden carving of someone you never got to say goodbye to.\nCantrips. You know 2 Mentalist cantrips of your choice, as shown in the Cantrips Known column of the Mentalist Features table.\nChanging Your Cantrips. Whenever you gain a Mentalist level, you can replace one of your cantrips with another Mentalist cantrip of your choice.\nAcuity. You have a pool of psychic power called Acuity. The Acuity column of the Mentalist Features table shows how much Acuity you have. You regain all expended Acuity when you finish a Long Rest.\nCreating Spell Slots. To cast a Mentalist spell of level 1 or higher, you expend Acuity to create a spell slot of the level at which you want to cast the spell (no action required). The Spell Slot Creation table shows the Acuity cost of each slot level. You then immediately expend that slot to cast the spell. You can't create a spell slot of a level higher than your Max Spell Level.\nSpell Slot Creation: Level 1, 2 Acuity. Level 2, 3 Acuity. Level 3, 5 Acuity. Level 4, 6 Acuity. Level 5, 8 Acuity. Level 6, 10 Acuity. Level 7, 12 Acuity.\nLevel 6+ Spells. You can cast one spell of level 6 or higher using Acuity. Once you do, you can't do so again until you finish a Short or Long Rest. Casting a lower-level spell with a spell slot of level 6 or higher doesn't count toward this limit.\nAny feature, spell, or magic item that requires a spellcasting or Pact Magic feature works with Psicasting as well.\nSpell List. You can choose your spells from the Illusion, Enchantment, and Divination schools of magic.\nPrepared Spells of Level 1 and Higher. You prepare a number of Mentalist spells of level 1 or higher equal to the Prepared Spells column of the Mentalist Features table.\nChanging Your Prepared Spells. Whenever you finish a Long Rest, you can replace one Mentalist spell you have prepared with another Mentalist spell of your choice, up to your current Max Spell Level.\nPsicasting and Other Effects. Whenever a spell, magic item, or other feature refers to spell slots, it applies to your Acuity instead, using the Spell Slot Creation table to convert between them. For example, a Pearl of Power lets you \"regain one expended spell slot of level 3 or lower,\" so for you it restores up to 5 Acuity, the cost of a level 3 spell slot. Such effects can't restore your ability to create a spell slot of level 6 or higher."
  },
  {
   "name": "Thoughtcast",
   "grantedBy": {
    "type": "class",
    "name": "Mentalist"
   },
   "statics": {
    "spells": {
     "1": [
      "Message"
     ]
    }
   },
   "summary": "Expertise in one skill you are proficient in (Insight recommended). Message is always prepared and can be cast as a Bonus Action.",
   "text": "Your mind is finely tuned to the unspoken, letting you glimpse another's intentions before they're ever spoken aloud.\nChoose one of your skill proficiencies. You gain Expertise in that skill. Insight is recommended if you have proficiency in it.\nAdditionally, you always have the Message cantrip prepared. When you cast Message, you can cast it as a Bonus Action instead of an Action."
  },
  {
   "name": "Presents of Mind",
   "grantedBy": {
    "type": "class",
    "name": "Mentalist",
    "level": 2
   },
   "options": {
    "label": "Mental gift",
    "choices": [
     {
      "name": "Thrallwright",
      "statics": {
       "spellPicks": [
        {
         "label": "Presents of Mind (Enchantment, level 1+)",
         "count": 1,
         "level": "slot",
         "lists": "any",
         "school": "Enchantment"
        }
       ]
      }
     },
     {
      "name": "Glamourist",
      "statics": {
       "spellPicks": [
        {
         "label": "Presents of Mind (Illusion, level 1+)",
         "count": 1,
         "level": "slot",
         "lists": "any",
         "school": "Illusion"
        }
       ]
      }
     },
     {
      "name": "Augur",
      "statics": {
       "spellPicks": [
        {
         "label": "Presents of Mind (Divination, level 1+)",
         "count": 1,
         "level": "slot",
         "lists": "any",
         "school": "Divination"
        }
       ]
      }
     }
    ]
   },
   "summary": "Pick a gift: Thrallwright (Enchantment), Glamourist (Illusion) or Augur (Divination). One level 1+ spell of that school is always prepared; swap it on a Short Rest, once per Long Rest.",
   "text": "You choose a mental gift that represents your primary specialty: Thrallwright (Enchantment), Glamourist (Illusion), or Augur (Divination).\nYou also gain one level 1+ spell of your chosen gift's school. The spell must be of a level you can cast, as shown in the Max Spell Level column of the Mentalist Features table. You always have that spell prepared.\nWhen you finish a Short Rest, you can replace that spell with another level 1+ spell of your chosen gift's school that meets the same requirements. Once you replace the spell this way, you can't do so again until you finish a Long Rest."
  },
  {
   "name": "Adept Aegis",
   "grantedBy": {
    "type": "class",
    "name": "Mentalist",
    "level": 2
   },
   "activation": "action",
   "target": "creature",
   "roll": "none",
   "summary": "Magic action: spend Acuity up to twice your Mentalist level; you or a creature you can see gains Temp HP equal to SPELLMOD x Acuity spent.",
   "text": "As a Magic action, you can expend a number of Acuity up to twice your Mentalist level to grant yourself or a creature you can see Temporary Hit Points equal to your spellcasting ability modifier times the amount of Acuity expended."
  },
  {
   "name": "Mentalist Calling",
   "grantedBy": {
    "type": "class",
    "name": "Mentalist",
    "level": 3
   },
   "text": "You gain a Mentalist Calling of your choice. A Calling is a specialization that grants you features at certain Mentalist levels. For the rest of your career, you gain each of your Calling's features that are of your Mentalist level or lower."
  },
  {
   "name": "Reflexive Fate",
   "grantedBy": {
    "type": "class",
    "name": "Mentalist",
    "level": 5
   },
   "statics": {
    "spellPicks": [
     {
      "label": "Reflexive Fate (level 1, cast with an action)",
      "count": 1,
      "level": 1,
      "lists": [
       "Mentalist"
      ],
      "castingTime": "Action",
      "cast": "once"
     }
    ]
   },
   "atLevel": {
    "18": {
     "statics": {
      "spellPicks": [
       {
        "label": "Reflexive Fate (up to level 3, cast with an action)",
        "count": 1,
        "level": 3,
        "upTo": true,
        "lists": [
         "Mentalist"
        ],
        "castingTime": "Action",
        "cast": "once"
       }
      ]
     }
    }
   },
   "summary": "One level 1 Mentalist spell (an action to cast) is always prepared and can be cast once without Acuity; the use comes back when you roll Initiative.",
   "text": "Choose a level 1 spell from the Mentalist spell list that has a casting time of an action. You always have this spell prepared, and you can cast it once without expending Acuity. You regain the use of this feature when you roll Initiative. To cast this spell again after that, or at a higher level, you must expend Acuity as normal.\nWhenever you gain a level in this class, you can replace the spell you chose with another level 1 spell from the Mentalist spell list."
  },
  {
   "name": "Genius Loqui",
   "grantedBy": {
    "type": "class",
    "name": "Mentalist",
    "level": 5
   },
   "summary": "Resonance: a level 2+ spell of your gift's school cast with Acuity gives back 1 Acuity (2 if level 5+). Reticence: +1 Acuity to cast it with no V, S or non-costly M.",
   "text": "Your mastery of your chosen gift grows, granting you the following benefits.\nResonance. Whenever you expend Acuity to cast a level 2+ spell of your chosen gift's school, you regain 1 Acuity, or 2 Acuity if the spell is level 5 or higher.\nReticence. When you cast a spell of your chosen gift's school, you can spend 1 additional Acuity to cast it without Verbal, Somatic, or non-costly Material components."
  },
  {
   "name": "A Change of Mind",
   "grantedBy": {
    "type": "class",
    "name": "Mentalist",
    "level": 7
   },
   "activation": "reaction",
   "target": "creature",
   "roll": "none",
   "uses": {
    "max": 1,
    "recharge": "long"
   },
   "trigger": "when a creature you can see succeeds or fails on an ability check, attack roll, or saving throw",
   "summary": "Reaction: a creature you can see rerolls an ability check, attack roll or save it just made and uses the new roll. Once per Long Rest, or spend 4 Acuity to use it again.",
   "text": "Your mind brushes against the threads of probability, giving fate a gentle nudge. As a Reaction when a creature you can see succeeds or fails on an ability check, attack roll, or saving throw, you can force that creature to reroll it, using the new roll. Once you use this feature, you can't use it again until you finish a Long Rest, unless you expend 4 Acuity to restore your use of it (no action required)."
  },
  {
   "name": "Thoughtdraw",
   "grantedBy": {
    "type": "class",
    "name": "Mentalist",
    "level": 9
   },
   "statics": {
    "skillPicks": {
     "class": 1
    },
    "initiative": "MAX(1,SPELLMOD)"
   },
   "summary": "Proficiency in one Mentalist skill and Expertise in another you are proficient in. Add your spellcasting modifier to Initiative (minimum 1).",
   "text": "Your mind is finely tuned to the currents of another's thoughts, letting you anticipate action before it comes. You gain proficiency in one Mentalist skill of your choice. Additionally, choose one Mentalist skill in which you have proficiency but lack Expertise. You gain Expertise in that skill.\nAdditionally, you add your spellcasting ability modifier (Intelligence or Charisma) to your Initiative rolls (minimum of 1)."
  },
  {
   "name": "Conditioned Reflects",
   "grantedBy": {
    "type": "class",
    "name": "Mentalist",
    "level": 10
   },
   "options": {
    "label": "Saving throw proficiency",
    "choices": [
     {
      "name": "Intelligence",
      "statics": {
       "saveProficiency": [
        "Intelligence"
       ]
      }
     },
     {
      "name": "Charisma",
      "statics": {
       "saveProficiency": [
        "Charisma"
       ]
      }
     }
    ]
   },
   "summary": "Proficiency in an Intelligence or Charisma save. Reaction when a creature tries to Charm or Frighten you: it makes a WIS save against your DC or suffers that condition against you.",
   "text": "Your mind has weathered countless intrusions, each one leaving it sharper and more resilient. What was once a vulnerability has become a fortress others break themselves against.\nYou gain proficiency in a saving throw with which you lack proficiency, chosen from Intelligence or Charisma. Additionally, when a creature you can see attempts to give you the Charmed or Frightened condition, you can take a Reaction to force that creature to make a Wisdom saving throw against your spell save DC. On a failed save, the creature suffers that condition against you until the end of its next turn. If the attempt gives you the Charmed or Frightened condition, that condition ends on you immediately."
  },
  {
   "name": "Conditioned Reflects: Turn It Back",
   "grantedBy": {
    "type": "class",
    "name": "Mentalist",
    "level": 10
   },
   "feature": "Conditioned Reflects",
   "activation": "reaction",
   "target": "creature",
   "roll": "save",
   "save": {
    "ability": "Wisdom",
    "dc": "SPELLDC"
   },
   "trigger": "when a creature you can see attempts to give you the Charmed or Frightened condition",
   "choices": [
    {
     "label": "Condition",
     "options": [
      "Charmed",
      "Frightened"
     ]
    }
   ],
   "onFail": {
    "conditions": [
     {
      "name": "$1",
      "duration": {
       "amount": 1,
       "unit": "rounds"
      }
     }
    ]
   },
   "text": "When a creature you can see attempts to give you the Charmed or Frightened condition, you can take a Reaction to force that creature to make a Wisdom saving throw against your spell save DC. On a failed save, the creature suffers that condition against you until the end of its next turn. If the attempt gives you the Charmed or Frightened condition, that condition ends on you immediately."
  },
  {
   "name": "Mind Over Matter",
   "grantedBy": {
    "type": "class",
    "name": "Mentalist",
    "level": 13
   },
   "statics": {
    "spells": {
     "13": [
      "Telekinesis"
     ]
    },
    "spellUses": [
     {
      "spell": "Telekinesis",
      "cast": "once",
      "note": "Without Concentration; on later turns you can exert your will on the target with a Bonus Action or a Magic action."
     }
    ]
   },
   "summary": "Telekinesis is always prepared. Once per Long Rest, cast it with no Acuity and no Concentration, and control it with a Bonus Action or Magic action.",
   "text": "Your mind can now reach out and take hold of the world itself, no less deftly than it takes hold of another's thoughts. Telekinesis counts as a Mentalist spell for you, and you always have it prepared.\nAdditionally, once per Long Rest, you can cast it without expending Acuity and without requiring Concentration. When you cast it in this way, you can exert your will on the spell's target on your later turns with a Bonus Action or a Magic action."
  },
  {
   "name": "Paradigm Gift",
   "grantedBy": {
    "type": "class",
    "name": "Mentalist",
    "level": 14
   },
   "options": {
    "label": "Paradigm Gift (match your mental gift)",
    "choices": [
     {
      "name": "Thrallwright",
      "prereq": {
       "has": [
        "Thrallwright"
       ]
      },
      "text": "When you cast an Enchantment spell, you can take a Bonus Action to choose one creature it targets before that creature makes its saving throw against the spell. The creature must subtract 1d4 from that saving throw."
     },
     {
      "name": "Glamourist",
      "prereq": {
       "has": [
        "Glamourist"
       ]
      },
      "text": "You can cast Illusion spells that normally have a casting time of an action with a Bonus Action instead."
     },
     {
      "name": "Augur",
      "prereq": {
       "has": [
        "Augur"
       ]
      },
      "statics": {
       "senses": [
        "Blindsight 30 ft."
       ]
      },
      "text": "You have Blindsight with a range of 30 feet. Additionally, whenever you cast a Divination spell using Acuity, you gain Heroic Inspiration. If you already have Heroic Inspiration, you can instead choose a creature within 60 feet of you that lacks it, and that creature gains Heroic Inspiration."
     }
    ]
   },
   "text": "Your mastery of your chosen gift deepens, granting you an additional benefit based on that gift.\nThrallwright. When you cast an Enchantment spell, you can take a Bonus Action to choose one creature it targets before that creature makes its saving throw against the spell. The creature must subtract 1d4 from that saving throw.\nGlamourist. You can cast Illusion spells that normally have a casting time of an action with a Bonus Action instead.\nAugur. You have Blindsight with a range of 30 feet. Additionally, whenever you cast a Divination spell using Acuity, you gain Heroic Inspiration. If you already have Heroic Inspiration, you can instead choose a creature within 60 feet of you that lacks it, and that creature gains Heroic Inspiration."
  },
  {
   "name": "Farcaster's Bond",
   "grantedBy": {
    "type": "class",
    "name": "Mentalist",
    "level": 15
   },
   "text": "Distance was always an illusion your mind refused to respect.\nTelepathy counts as a Mentalist spell for you, and you always have it prepared. You can cast it at will, without expending Acuity or a spell slot."
  },
  {
   "name": "Fate Accompli",
   "grantedBy": {
    "type": "class",
    "name": "Mentalist",
    "level": 18
   },
   "statics": {
    "spellPicks": [
     {
      "label": "Fate Accompli (level 1 at will, cast with an action)",
      "count": 1,
      "level": 1,
      "lists": [
       "Mentalist"
      ],
      "castingTime": "Action",
      "cast": "atWill"
     }
    ]
   },
   "summary": "Reflexive Fate can now be a spell up to level 3. One level 1 Mentalist spell (an action to cast) can be cast at will without Acuity.",
   "text": "You can now choose a spell of up to level 3 for Reflexive Fate, rather than level 1.\nAdditionally, choose a level 1 spell from the Mentalist spell list that has a casting time of an action. You can cast this spell at will, without expending Acuity or a spell slot. Whenever you gain a level in this class, you can replace this spell with another level 1 spell from the Mentalist spell list."
  },
  {
   "name": "Unshackled Intellect",
   "grantedBy": {
    "type": "class",
    "name": "Mentalist",
    "level": 20
   },
   "statics": {
    "spellPicks": [
     {
      "label": "Unshackled Intellect (level 9 Divination, Enchantment or Illusion)",
      "count": 1,
      "level": 9,
      "lists": [
       "Mentalist"
      ],
      "cast": "once"
     }
    ]
   },
   "text": "There is no longer a line between what your mind can imagine and what it can command.\nChoose one level 9 spell from the Divination, Enchantment, or Illusion school.\nYou can cast that spell once without expending Acuity or a spell slot. You regain the use of this feature when you finish a Long Rest."
  },
  {
   "name": "Adaptive Repertoire",
   "grantedBy": {
    "type": "subclass",
    "name": "Cipher",
    "level": 3
   },
   "statics": {
    "spellPicks": [
     {
      "label": "Adaptive Repertoire (level 1, any list)",
      "count": 1,
      "level": 1,
      "lists": "any"
     }
    ]
   },
   "atLevel": {
    "6": {
     "statics": {
      "spellPicks": [
       {
        "label": "Adaptive Repertoire (up to level 2, any list)",
        "count": 1,
        "level": 2,
        "upTo": true,
        "lists": "any"
       }
      ]
     }
    },
    "11": {
     "statics": {
      "spellPicks": [
       {
        "label": "Adaptive Repertoire (up to level 3, any list)",
        "count": 1,
        "level": 3,
        "upTo": true,
        "lists": "any"
       }
      ]
     }
    },
    "17": {
     "statics": {
      "spellPicks": [
       {
        "label": "Adaptive Repertoire (up to level 4, any list)",
        "count": 1,
        "level": 4,
        "upTo": true,
        "lists": "any"
       }
      ]
     }
    }
   },
   "text": "The right tool for the job is only useful if you have it on hand, so you've learned to keep swapping yours out.\nYou learn one level 1 spell of your choice from any class's spell list. When you finish a Long Rest, you can replace that spell with a different spell, chosen the same way.\nWhen you reach Mentalist level 6, the spell can be up to level 2. This increases to up to level 3 at Mentalist level 11 and up to level 4 at Mentalist level 17."
  },
  {
   "name": "Reading the Room",
   "grantedBy": {
    "type": "subclass",
    "name": "Cipher",
    "level": 3
   },
   "statics": {
    "skillPicks": {
     "any": 2
    },
    "expertise": 1
   },
   "summary": "Proficiency in Insight or Investigation, plus proficiency and Expertise in Arcana, History, Nature or Religion (change it with 1 hour of study on a rest).",
   "text": "No detail slips past you, the flicker of a glance, the pause before a lie, the tell that gives everything away.\nYou gain proficiency in your choice of the Insight or Investigation skill. If you already have proficiency in both, you instead gain proficiency in another Mentalist skill of your choice. Additionally, choose Arcana, History, Nature, or Religion. You gain proficiency and Expertise in the chosen skill. You can change your choice by spending 1 hour studying, which you can do during a Short or Long Rest."
  },
  {
   "name": "Know Your Enemy",
   "grantedBy": {
    "type": "subclass",
    "name": "Cipher",
    "level": 3
   },
   "activation": "bonus",
   "target": "creature",
   "roll": "none",
   "askDM": "The creature's highest and lowest saving throws, its damage vulnerabilities and immunities (and resistances from Mentalist level 6), its attitude toward you and one thing it currently wants, if the Study check (DC 10 + its Proficiency Bonus) succeeds",
   "summary": "Bonus Action: Study a creature (DC 10 + its PB). Learn its best and worst saves, vulnerabilities, immunities, attitude and one want. Once per Short Rest, impose Disadvantage.",
   "text": "You've learned to take the measure of a threat before it takes the measure of you.\nAs a Bonus Action, you can take the Study action to examine one creature you can see. The DC equals 10 plus the creature's Proficiency Bonus. On a success, you learn which of that creature's saving throws is its highest and which is its lowest, along with a list of its damage vulnerabilities and immunities, in addition to anything else you learn as a result of that check. You also learn its attitude toward you (Friendly, Indifferent, or Hostile) and one thing it currently wants. When you succeed on this check, you can also impose Disadvantage on the creature's next ability check or on its next saving throw against a Mentalist spell you cast (your choice) before the end of your next turn. Once you impose this Disadvantage, you can't do so again until you finish a Short or Long Rest."
  },
  {
   "name": "Know Your Enemy: Disadvantage",
   "grantedBy": {
    "type": "subclass",
    "name": "Cipher",
    "level": 3
   },
   "feature": "Know Your Enemy",
   "activation": "free",
   "target": "creature",
   "roll": "none",
   "uses": {
    "max": 1,
    "recharge": "short"
   },
   "onUse": {
    "effects": [
     {
      "name": "Know Your Enemy",
      "duration": {
       "amount": 1,
       "unit": "rounds"
      },
      "note": "Disadvantage on its next ability check or on its next saving throw against a Mentalist spell you cast (your choice) before the end of your next turn."
     }
    ]
   },
   "text": "When you succeed on this check, you can also impose Disadvantage on the creature's next ability check or on its next saving throw against a Mentalist spell you cast (your choice) before the end of your next turn. Once you impose this Disadvantage, you can't do so again until you finish a Short or Long Rest."
  },
  {
   "name": "Relay Intel",
   "grantedBy": {
    "type": "subclass",
    "name": "Cipher",
    "level": 6
   },
   "activation": "reaction",
   "target": "creature",
   "roll": "none",
   "trigger": "when a creature you've studied that you can see makes an attack roll against any creature",
   "onUse": {
    "effects": [
     {
      "name": "Relay Intel",
      "duration": {
       "amount": 1,
       "unit": "rounds"
      },
      "attackDisadvantage": true,
      "note": "Disadvantage on this attack roll."
     }
    ]
   },
   "text": "The moment you've taken a target's measure, you never let it forget you're watching.\nWhen you study a creature (as described in Know Your Enemy), you also learn its damage resistances.\nAdditionally, when a creature you've studied that you can see makes an attack roll against any creature, you can use your Reaction to impose Disadvantage on that attack roll."
  },
  {
   "name": "Called Shot",
   "grantedBy": {
    "type": "subclass",
    "name": "Cipher",
    "level": 11
   },
   "activation": "bonus",
   "target": "creature",
   "roll": "none",
   "summary": "Bonus Action: an ally who can see or hear you uses its Reaction to attack a creature you've studied. Same creature once per Long Rest, or spend 3 Acuity.",
   "text": "You've learned to spot the opening before your allies do, and to call it out fast enough for them to act on it.\nAs a Bonus Action, target one creature you've studied that you can see. One ally of your choice who can see or hear you can immediately use their Reaction to make one attack against that creature if it's within their reach or range. Once you target a creature with this feature, you can't target that same creature with this feature again until you finish a Long Rest, unless you expend 3 Acuity to do so."
  },
  {
   "name": "Marked for Death",
   "grantedBy": {
    "type": "subclass",
    "name": "Cipher",
    "level": 17
   },
   "uses": {
    "max": 1,
    "recharge": "long"
   },
   "activation": "free",
   "target": "self",
   "roll": "none",
   "summary": "Called Shot allies can also move up to their Speed without provoking. Once per Long Rest, Called Shot lets up to SPELLMOD allies (min 1) move and attack.",
   "text": "Once you've called the shot, there's no hesitation.\nWhen you use Called Shot, the ally can also move up to their Speed as part of the same Reaction, either before or after the attack, without provoking Opportunity Attacks.\nAdditionally, when you use Called Shot, you can choose a number of allies up to your spellcasting ability modifier (minimum of one) instead of one. Each of them can use their Reaction to move and attack as described above. Once you use this benefit, you can't use it again until you finish a Long Rest."
  },
  {
   "name": "Empath Spells",
   "grantedBy": {
    "type": "subclass",
    "name": "Empath",
    "level": 3
   },
   "statics": {
    "spells": {
     "3": [
      "Bless",
      "Cure Wounds",
      "Protection from Evil and Good"
     ],
     "4": [
      "Lesser Restoration",
      "Warding Bond"
     ],
     "7": [
      "Beacon of Hope",
      "Soul Anchor"
     ],
     "10": [
      "Aura of Life",
      "Death Ward"
     ],
     "13": [
      "Greater Restoration",
      "Raise Dead"
     ],
     "16": [
      "Globe of Invulnerability"
     ],
     "19": [
      "Resurrection"
     ]
    }
   },
   "text": "When you reach a Mentalist level specified in the Empath Spells table, you thereafter always have the listed spells prepared."
  },
  {
   "name": "Borrowed Aptitude",
   "grantedBy": {
    "type": "subclass",
    "name": "Empath",
    "level": 3
   },
   "statics": {
    "skillPicks": {
     "any": 1
    }
   },
   "summary": "Medicine proficiency. When you heal another creature, gain PB to checks with one of its skills (or double PB for a shared one) until a Long Rest.",
   "text": "You gain proficiency in the Medicine skill. If you already have proficiency in it, you instead gain proficiency in a different Mentalist skill of your choice.\nWhenever you restore hit points to a creature other than yourself, you can choose one skill in which that creature is proficient. Until you finish a Long Rest, you gain a bonus to ability checks using that skill equal to your proficiency bonus. Alternatively, you can choose a skill in which you and the creature both have proficiency, and your proficiency bonus is doubled for ability checks using that skill until you finish a Long Rest. You can only benefit from one use of this feature at a time; using it again replaces any bonus from a previous use."
  },
  {
   "name": "Bond of Solace",
   "grantedBy": {
    "type": "subclass",
    "name": "Empath",
    "level": 3
   },
   "summary": "Empath Spells can be cast as a Bonus Action. Cure Wounds cast with Acuity: spend a Hit Die to heal as one slot level higher, plus the Hit Die roll.",
   "text": "You can cast any of the spells on the Empath Spells table as a Bonus Action instead of an Action.\nWhenever you cast Cure Wounds using Acuity, you can expend one Hit Die to give a piece of yourself to the spell's target. Doing so, treat the spell as though cast using a spell slot one level higher for the purpose of its healing dice, then roll the expended Hit Die and add the result to the hit points regained."
  },
  {
   "name": "Kindred Recovery",
   "grantedBy": {
    "type": "subclass",
    "name": "Empath",
    "level": 6
   },
   "summary": "Adept Aegis on another creature also gives you half as many Temp HP. Creatures you can see within 120 ft add your SPELLMOD to Hit Dice healing on a Short Rest.",
   "text": "Whenever you use Adept Aegis to grant temporary hit points to a creature other than yourself, you also gain temporary hit points equal to half that amount.\nWhen a creature within 120 feet of you that you can see uses Hit Dice to regain hit points during a Short Rest, you can add your spellcasting ability modifier to the hit points regained. Each creature can benefit from this feature only once per Short Rest."
  },
  {
   "name": "Tempered Mind",
   "grantedBy": {
    "type": "subclass",
    "name": "Empath",
    "level": 11
   },
   "text": "What tempers your own mind, you lend to another in their moment of need.\nWhenever you restore hit points to a creature other than yourself, that creature has immunity to the Charmed and Frightened conditions and immunity to Psychic damage until the end of your next turn."
  },
  {
   "name": "Empathic Reprieve",
   "grantedBy": {
    "type": "subclass",
    "name": "Empath",
    "level": 17
   },
   "activation": "reaction",
   "target": "creature",
   "roll": "none",
   "uses": {
    "max": 1,
    "recharge": "long"
   },
   "trigger": "when a creature within 60 feet of you that you can see would be reduced to 0 hit points",
   "onUse": {
    "tempHP": "LEVEL*5",
    "effects": [
     {
      "name": "Empathic Reprieve",
      "duration": {
       "amount": 1,
       "unit": "rounds"
      },
      "note": "Drops to 1 hit point instead of 0. The Temporary Hit Points last until the start of its next turn."
     }
    ]
   },
   "text": "As a Reaction, when a creature within 60 feet of you that you can see would be reduced to 0 hit points, you lend them the will to endure. That creature drops to 1 hit point instead, and it gains temporary hit points equal to five times your Mentalist level, until the start of that creature's next turn. Once you use this feature, you can't do so again until you finish a Long Rest."
  },
  {
   "name": "Forcewarden Spells",
   "grantedBy": {
    "type": "subclass",
    "name": "Forcewarden",
    "level": 3
   },
   "statics": {
    "spells": {
     "3": [
      "Shield"
     ],
     "4": [
      "Warding Bond"
     ],
     "7": [
      "Wind Wall"
     ],
     "10": [
      "Resilient Sphere"
     ],
     "13": [
      "Wall of Force"
     ]
    }
   },
   "text": "When you reach a Mentalist level specified in the Forcewarden Spells table, you thereafter always have the listed spells prepared."
  },
  {
   "name": "Telekinetic Strike",
   "grantedBy": {
    "type": "subclass",
    "name": "Forcewarden",
    "level": 3
   },
   "activation": "bonus",
   "target": "creature",
   "roll": "attack",
   "attack": {
    "bonus": "PROF+SPELLMOD",
    "ranged": true
   },
   "range": {
    "kind": "feet",
    "feet": 15
   },
   "damage": [
    {
     "dice": "1d6",
     "type": "Force"
    }
   ],
   "atLevel": {
    "6": {
     "damage": [
      {
       "dice": "1d8",
       "type": "Force"
      }
     ]
    },
    "11": {
     "damage": [
      {
       "dice": "1d10",
       "type": "Force"
      }
     ]
    },
    "17": {
     "damage": [
      {
       "dice": "1d12",
       "type": "Force"
      }
     ]
    }
   },
   "onHit": {
    "effects": [
     {
      "name": "Telekinetic Strike",
      "duration": {
       "amount": 1,
       "unit": "rounds"
      },
      "note": "Pushed or pulled up to 10 feet in any direction."
     }
    ]
   },
   "summary": "Bonus Action attack (SPELLMOD) at a creature within 15 ft: 1d6 Force (1d8 at 6, 1d10 at 11, 1d12 at 17) and push or pull it 10 ft.",
   "text": "As a Bonus Action, you can hurl a bolt of telekinetic force at a creature within 15 feet. This attack uses your spellcasting ability modifier instead of Strength or Dexterity. On a hit, the target takes 1d6 Force damage, and you push or pull it up to 10 feet in any direction.\nThis damage increases when you reach certain levels in this class: level 6 (1d8), level 11 (1d10), and level 17 (1d12).\nMental Barrage. On a hit, you can also deal an extra 1d8 Psychic damage, which the target can take only once per turn. If you do, the target has Disadvantage on attack rolls against any creature other than you until the start of your next turn. This damage increases to 1d12 when you reach level 11 in this class."
  },
  {
   "name": "Mental Barrage",
   "grantedBy": {
    "type": "subclass",
    "name": "Forcewarden",
    "level": 3
   },
   "feature": "Telekinetic Strike",
   "activation": "free",
   "target": "creature",
   "roll": "none",
   "damage": [
    {
     "dice": "1d8",
     "type": "Psychic"
    }
   ],
   "atLevel": {
    "11": {
     "damage": [
      {
       "dice": "1d12",
       "type": "Psychic"
      }
     ]
    }
   },
   "onUse": {
    "effects": [
     {
      "name": "Mental Barrage",
      "duration": {
       "amount": 1,
       "unit": "rounds"
      },
      "note": "Disadvantage on attack rolls against any creature other than the Forcewarden until the start of its next turn."
     }
    ]
   },
   "text": "On a hit, you can also deal an extra 1d8 Psychic damage, which the target can take only once per turn. If you do, the target has Disadvantage on attack rolls against any creature other than you until the start of your next turn. This damage increases to 1d12 when you reach level 11 in this class."
  },
  {
   "name": "Mindforged Barrier",
   "grantedBy": {
    "type": "subclass",
    "name": "Forcewarden",
    "level": 3
   },
   "activation": "free",
   "target": "self",
   "roll": "none",
   "uses": {
    "max": 1,
    "recharge": "short"
   },
   "onUse": {
    "tempHP": "SPELLMOD+LEVEL/2"
   },
   "statics": {
    "proficiencies": {
     "armor": [
      "Medium"
     ]
    }
   },
   "summary": "When you roll Initiative: Temp HP equal to SPELLMOD + half your Mentalist level (once per Short Rest). Medium armor training. Adept Aegis gives +1 Temp HP per Acuity.",
   "text": "Your telekinetic force hardens into a protective shell the moment danger draws near.\nWhen you roll Initiative, you gain Temporary Hit Points equal to your spellcasting ability modifier plus half your Mentalist level (rounded down). Once you use this feature, you can't use it again until you finish a Short or Long Rest.\nAdditionally, you gain training with medium armor, and your Adept Aegis improves: whenever you use it, you gain 1 additional Temporary Hit Point for each point of Acuity spent."
  },
  {
   "name": "Kinetic Interdiction",
   "grantedBy": {
    "type": "subclass",
    "name": "Forcewarden",
    "level": 6
   },
   "activation": "reaction",
   "target": "creature",
   "roll": "save",
   "save": {
    "ability": "Constitution",
    "dc": "SPELLDC"
   },
   "damage": [
    {
     "dice": "2d8",
     "type": "Force"
    }
   ],
   "halfOnSave": true,
   "uses": {
    "max": "MAX(1,SPELLMOD)",
    "recharge": "long",
    "shortRegain": 1
   },
   "trigger": "when a creature you can see moves to a space within 10 feet of an ally, and no more than 60 feet from you",
   "onFail": {
    "conditions": [
     {
      "name": "Prone"
     }
    ],
    "effects": [
     {
      "name": "Kinetic Interdiction",
      "duration": {
       "amount": 1,
       "unit": "rounds"
      },
      "note": "Pushed 10 feet directly away from the barrier."
     }
    ]
   },
   "atLevel": {
    "17": {
     "choices": [
      {
       "label": "Reflected Cataclysm",
       "options": [
        "Extra 2d8 Force damage",
        "Every creature you choose within 15 feet of your ally"
       ]
      }
     ],
     "onFail": {
      "conditions": [
       {
        "name": "Prone"
       }
      ],
      "effects": [
       {
        "name": "Kinetic Interdiction",
        "duration": {
         "amount": 1,
         "unit": "rounds"
        },
        "note": "Pushed 20 feet directly away from the barrier (10 feet on a successful save). $1."
       }
      ]
     }
    }
   },
   "summary": "Reaction: a creature moving within 10 ft of an ally makes a CON save: 2d8 Force, pushed 10 ft and Prone; half and no push on a success. SPELLMOD uses.",
   "text": "As a Reaction, when a creature you can see moves to a space within 10 feet of an ally, and no more than 60 feet from you, you can impose a barrier of force between them. The triggering creature must make a Constitution saving throw. On a failed save, it takes 2d8 Force damage, is pushed 10 feet directly away from the barrier, and has the Prone condition. On a successful save, it takes half as much damage and isn't pushed.\nYou can use this feature a number of times equal to your spellcasting ability modifier. You regain one expended use when you finish a Short Rest, and regain all expended uses when you finish a Long Rest."
  },
  {
   "name": "Unerring Barrage",
   "grantedBy": {
    "type": "subclass",
    "name": "Forcewarden",
    "level": 11
   },
   "text": "When you use Telekinetic Strike, you always have Advantage on the attack roll. You can choose another creature within range of the attack to also be a target of the strike. Both targets suffer the effects of Mental Barrage, whether the attack hits or misses."
  },
  {
   "name": "Reflected Cataclysm",
   "grantedBy": {
    "type": "subclass",
    "name": "Forcewarden",
    "level": 17
   },
   "text": "The push distances of Kinetic Interdiction increase: 20 feet directly away from the barrier on a failed save, and 10 feet on a successful save.\nAdditionally, choose one of the following effects each time you use it:\n- It deals an extra 2d8 Force damage (4d8 total on a failed save, half as much on a successful save).\n- It affects every creature you choose within 15 feet of your ally, instead of only the triggering creature."
  },
  {
   "name": "Cerebral Rend",
   "grantedBy": {
    "type": "subclass",
    "name": "Psywraith",
    "level": 3
   },
   "activation": "bonus",
   "target": "creature",
   "roll": "attack",
   "attack": {
    "bonus": "PROF+SPELLMOD",
    "weapon": true
   },
   "range": {
    "kind": "feet",
    "feet": 60
   },
   "damage": [
    {
     "dice": "1d6",
     "type": "Psychic"
    }
   ],
   "summary": "Bonus Action or part of an attack: a psychic blade (simple melee, Finesse, Thrown 60 ft, SPELLMOD): 1d6 Psychic, +1d6 if the target is Frightened (2d6 at 17).",
   "text": "As a Bonus Action, or as part of an attack you make, you can manifest a weapon of pure psychic force. Whether you conjure a blade of solidified psychic force or simply strike a mind directly with a lance of pure thought is for you to decide, the effect is the same. This magic blade is a simple melee weapon with the Finesse and Thrown properties and a range of 60 feet. This attack uses your spellcasting ability modifier instead of Strength or Dexterity. On a hit, the target takes 1d6 Psychic damage. The blade vanishes immediately after the attack. If the target has the Frightened condition, it also takes an extra 1d6 Psychic damage."
  },
  {
   "name": "Cerebral Rend: Frightened Target",
   "grantedBy": {
    "type": "subclass",
    "name": "Psywraith",
    "level": 3
   },
   "feature": "Cerebral Rend",
   "activation": "free",
   "target": "creature",
   "roll": "none",
   "damage": [
    {
     "dice": "1d6",
     "type": "Psychic"
    }
   ],
   "atLevel": {
    "17": {
     "damage": [
      {
       "dice": "2d6",
       "type": "Psychic"
      }
     ]
    }
   },
   "text": "If the target has the Frightened condition, it also takes an extra 1d6 Psychic damage."
  },
  {
   "name": "Predator's Instinct",
   "grantedBy": {
    "type": "subclass",
    "name": "Psywraith",
    "level": 3
   },
   "statics": {
    "skillPicks": {
     "any": 4
    },
    "expertise": 1
   },
   "summary": "Proficiency in Intimidation, Perception, Sleight of Hand and Stealth (another Mentalist skill for each you have), and Expertise in one of them.",
   "text": "You gain proficiency in the Intimidation, Perception, Sleight of Hand, and Stealth skills. For each of these skills you already have proficiency in, you instead gain proficiency in a different Mentalist skill of your choice.\nAdditionally, choose one of the four skills above. You gain Expertise in that skill."
  },
  {
   "name": "Blank Space",
   "grantedBy": {
    "type": "subclass",
    "name": "Psywraith",
    "level": 3
   },
   "statics": {
    "spells": {
     "3": [
      "Darkness"
     ]
    }
   },
   "summary": "Darkness is always prepared and can be cast as a Bonus Action. +1 Acuity: a 15-ft Cube of Darkness centered on and moving with you. You see through it.",
   "text": "A world of noise and light becomes something you can simply step outside of.\nYou always have Darkness prepared. You can cast it as a Bonus Action instead of an action. When you cast it, you can spend 1 additional Acuity to instead create a 15-foot Cube of Darkness centered on yourself. The cube moves with you for the duration. You can see through this Darkness."
  },
  {
   "name": "Psychic Snare",
   "grantedBy": {
    "type": "subclass",
    "name": "Psywraith",
    "level": 6
   },
   "summary": "1-minute ritual: an invisible glyph holds a Mentalist spell of level 2 or lower (+1 Acuity) that goes off on a trigger within 5 ft. SPELLMOD snares at once.",
   "text": "A trap needs no jaws when the mind can be sprung instead.\nAs a ritual taking 1 minute, you can inscribe a Psychic Snare on a point you touch. This point can be a fixed point in space or a Medium or smaller object. The glyph is invisible.\nWhen you create a Psychic Snare, you cast a Mentalist spell you know of level 2 or lower with a casting time of an action, spending 1 additional Acuity, and choose a trigger condition that must occur within 5 feet of the glyph's point of origin.\nWhen the trigger condition occurs, the chosen spell is cast as though you had just cast it, originating from the glyph's point of origin. If the spell requires you to choose a target, the triggering creature is the target. Otherwise, the spell takes effect normally, centered on the point of origin.\nYou can have a number of Psychic Snares active at a time equal to your spellcasting ability modifier. If you create a new Psychic Snare beyond this limit, the oldest one immediately ends. Any active Psychic Snares expire when you finish a Long Rest."
  },
  {
   "name": "Measured Ambush",
   "grantedBy": {
    "type": "subclass",
    "name": "Psywraith",
    "level": 11
   },
   "options": {
    "label": "Measured Ambush",
    "choices": [
     {
      "name": "Imbued Strike",
      "text": "When you create a Psychic Snare, you can instead store the spell within yourself rather than anchoring it to a point or object. The next time you hit a creature with Cerebral Rend, you can discharge that spell. Instead of the spell's normal targeting or area, it targets only the creature you hit."
     },
     {
      "name": "Untethered Darkness",
      "text": "When you cast Darkness, it doesn't require Concentration."
     }
    ]
   },
   "text": "The best ambush is the one your target never sees coming, and you've learned to make sure of it.\nYou gain one of the following options.\nImbued Strike. When you create a Psychic Snare, you can instead store the spell within yourself rather than anchoring it to a point or object. The next time you hit a creature with Cerebral Rend, you can discharge that spell. Instead of the spell's normal targeting or area, it targets only the creature you hit.\nUntethered Darkness. When you cast Darkness, it doesn't require Concentration."
  },
  {
   "name": "Perfected Ambush",
   "grantedBy": {
    "type": "subclass",
    "name": "Psywraith",
    "level": 17
   },
   "activation": "free",
   "target": "creature",
   "roll": "none",
   "uses": {
    "max": 1,
    "recharge": "short"
   },
   "onUse": {
    "conditions": [
     {
      "name": "Frightened",
      "duration": {
       "amount": 1,
       "unit": "rounds"
      }
     }
    ]
   },
   "summary": "Both Measured Ambush options. Cerebral Rend deals 2d6 extra to a Frightened target. Once per Short Rest, a Cerebral Rend hit Frightens the target until the end of its next turn.",
   "text": "Both benefits of Measured Ambush now apply to you.\nAdditionally, the extra damage Cerebral Rend deals to a Frightened target increases to 2d6. When you hit a creature with Cerebral Rend, you can also give it the Frightened condition until the end of its next turn. Once you use this last part, you can't use it again until you finish a Short or Long Rest."
  },
  {
   "name": "Institutional Memory",
   "grantedBy": {
    "type": "subclass",
    "name": "Survivor",
    "level": 3
   },
   "statics": {
    "skillPicks": {
     "any": 2
    },
    "expertise": 1
   },
   "text": "You gain two skill proficiencies of your choice. Additionally, choose one skill you're already proficient in; you gain Expertise in that skill."
  },
  {
   "name": "Sleeper Protocol",
   "grantedBy": {
    "type": "subclass",
    "name": "Survivor",
    "level": 3
   },
   "statics": {
    "spellPicks": [
     {
      "label": "Sleeper Protocol cantrips (damage-dealing, Sorcerer list)",
      "count": 2,
      "level": 0,
      "lists": [
       "Sorcerer"
      ]
     },
     {
      "label": "Sleeper Protocol spells (damage-dealing, Sorcerer list)",
      "count": "MAX(1,SPELLMOD)",
      "level": "slot",
      "lists": [
       "Sorcerer"
      ]
     }
    ]
   },
   "summary": "Two damage-dealing Sorcerer cantrips and SPELLMOD (min 1) damage-dealing Sorcerer spells, always prepared; they deal Psychic or Force damage instead.",
   "text": "You learn two damage-dealing cantrips of your choice from the Sorcerer spell list. In addition, you learn a number of damage-dealing spells of your choice from the Sorcerer spell list equal to your spellcasting ability modifier (minimum of one). Each spell must be of a level you can cast, as shown in the Max Spell Level column of the Mentalist Features table. You always have these spells prepared. These cantrips and spells count as Mentalist spells for you, and they deal Psychic or Force damage instead of their normal damage type. Whenever you gain a level in this class, you can replace one of these cantrips or spells with another that meets these requirements."
  },
  {
   "name": "Somatic Feedback",
   "grantedBy": {
    "type": "subclass",
    "name": "Survivor",
    "level": 6
   },
   "activation": "free",
   "target": "creature",
   "roll": "none",
   "uses": {
    "max": "MAX(1,SPELLMOD)",
    "recharge": "long",
    "shortRegain": 1
   },
   "choices": [
    {
     "label": "Damage type",
     "options": [
      "Psychic",
      "Force"
     ]
    }
   ],
   "damage": [
    {
     "dice": "1d8",
     "type": "$1"
    }
   ],
   "summary": "When you cast a Sleeper Protocol spell, spend a Hit Die: one damaged target takes extra damage equal to the roll. SPELLMOD uses; 1 back on a Short Rest.",
   "text": "When you cast one of the cantrips or spells you learned with your level 3 feature, you can expend a Hit Die and roll it. One target damaged by the spell takes extra damage of the spell's damage type equal to the number rolled. You can use this feature a number of times equal to your spellcasting ability modifier. You regain one expended use when you finish a Short Rest, and regain all expended uses when you finish a Long Rest."
  },
  {
   "name": "Full Potential",
   "grantedBy": {
    "type": "subclass",
    "name": "Survivor",
    "level": 11
   },
   "summary": "Subject Activation: Push, Sap or Vex mastery on your Sleeper Protocol attack cantrips. Feedback Loop: take the Hit Die max as Force to roll SPELLMOD dice instead (once per Short Rest).",
   "text": "They spent years turning you into a weapon. Now they're going to wish they hadn't.\nSubject Activation. You can choose one of the following mastery properties for each cantrip you learned with Sleeper Protocol that requires an attack roll: Push, Sap, or Vex. Whenever you finish a Long Rest, you can change these choices.\nFeedback Loop. When you use Somatic Feedback, you can take the Hit Die's maximum result as Force damage to yourself; this damage can't be reduced in any way. If you do, you roll a number of dice of the same size as the Hit Die, equal to your spellcasting ability modifier, instead of one. Distribute the dice among the spell's targets however you like, and each target takes extra damage equal to the number rolled on the dice assigned to it. Once you use this feature, you can't do so again until you finish a Short or Long Rest."
  },
  {
   "name": "Feedback Loop",
   "grantedBy": {
    "type": "subclass",
    "name": "Survivor",
    "level": 11
   },
   "feature": "Full Potential",
   "activation": "free",
   "target": "self",
   "roll": "none",
   "uses": {
    "max": 1,
    "recharge": "short"
   },
   "text": "When you use Somatic Feedback, you can take the Hit Die's maximum result as Force damage to yourself; this damage can't be reduced in any way. If you do, you roll a number of dice of the same size as the Hit Die, equal to your spellcasting ability modifier, instead of one. Distribute the dice among the spell's targets however you like, and each target takes extra damage equal to the number rolled on the dice assigned to it. Once you use this feature, you can't do so again until you finish a Short or Long Rest."
  },
  {
   "name": "Instant Recall",
   "grantedBy": {
    "type": "subclass",
    "name": "Survivor",
    "level": 17
   },
   "text": "There's no gap left between the thought and the strike.\nWhen you cast a Mentalist cantrip that has a casting time of an action, you can cast it using a Bonus Action instead."
  },
  {
   "name": "The Speaker's Mask",
   "grantedBy": {
    "type": "subclass",
    "name": "Tonguesmith",
    "level": 3
   },
   "statics": {
    "skillPicks": {
     "any": 3
    },
    "expertise": 1
   },
   "summary": "Proficiency in Deception, Intimidation and Persuasion, and Expertise in one of them; a Magic action moves the Expertise (once per Long Rest, or 1 Acuity).",
   "text": "You gain proficiency in the Deception, Intimidation, and Persuasion skills. For each of these skills you already have proficiency in, you instead gain proficiency in a different Mentalist skill of your choice.\nAdditionally, you have Expertise in one of the Deception, Intimidation, or Persuasion skills of your choice, doubling your proficiency bonus for ability checks using it. As a Magic action, you can change which of those three skills your Expertise applies to. Once you use this feature, you can't use it again until you finish a Long Rest, unless you expend 1 Acuity to use it again."
  },
  {
   "name": "Mightier Than the Sword",
   "grantedBy": {
    "type": "subclass",
    "name": "Tonguesmith",
    "level": 3
   },
   "activation": "bonus",
   "target": "creature",
   "roll": "none",
   "choices": [
    {
     "label": "Skill used",
     "options": [
      "Deception",
      "Intimidation",
      "Persuasion"
     ]
    }
   ],
   "summary": "Influence as a Bonus Action. On a success, until the start of your next turn: Deception Poisons, Intimidation Frightens, Persuasion Charms the creature.",
   "text": "You can take the Influence action as a Bonus Action. Additionally, when you succeed on the ability check for your Influence action, you can choose to have the creature also suffer an effect based on the skill used, lasting until the start of your next turn:\n- Deception. The creature has the Poisoned condition.\n- Intimidation. The creature has the Frightened condition.\n- Persuasion. The creature has the Charmed condition."
  },
  {
   "name": "Voice of Malice",
   "grantedBy": {
    "type": "subclass",
    "name": "Tonguesmith",
    "level": 6
   },
   "activation": "free",
   "target": "creature",
   "roll": "none",
   "uses": {
    "max": "MAX(1,SPELLMOD)",
    "recharge": "long",
    "shortRegain": 1
   },
   "onUse": {
    "effects": [
     {
      "name": "Voice of Malice",
      "duration": {
       "amount": 1,
       "unit": "rounds"
      },
      "note": "Silenced until the end of its next turn, and Disadvantage on the next saving throw it makes while Silenced this way."
     }
    ]
   },
   "summary": "Turn the damage of a Mentalist spell cast with Acuity to Psychic. When you deal Psychic damage, Silence the target (Disadvantage on its next save). SPELLMOD uses.",
   "text": "You can change the damage type of a Mentalist spell you cast using Acuity that deals damage to Psychic damage.\nAdditionally, when you deal Psychic damage, you can give the target the Silenced condition until the end of its next turn. While it has the Silenced condition from this feature, it has Disadvantage on the next saving throw it makes.\nYou can use this feature a number of times equal to your spellcasting ability modifier. You regain one expended use when you finish a Short Rest, and regain all expended uses when you finish a Long Rest."
  },
  {
   "name": "Cutting Remark",
   "grantedBy": {
    "type": "subclass",
    "name": "Tonguesmith",
    "level": 11
   },
   "activation": "free",
   "target": "creature",
   "roll": "none",
   "uses": {
    "max": 1,
    "recharge": "long"
   },
   "damage": [
    {
     "dice": "2d8",
     "type": "Psychic"
    }
   ],
   "atLevel": {
    "17": {
     "damage": [
      {
       "dice": "3d8",
       "type": "Psychic"
      }
     ]
    }
   },
   "summary": "With Mightier Than the Sword: extra 2d8 Psychic and a rider (Poisoned: Speed 0; Frightened: moves away; Charmed: moves toward). Once per Long Rest, or 2 Acuity.",
   "text": "When you use Mightier Than the Sword, you can also deal an extra 2d8 Psychic damage and inflict a rider effect based on the skill used:\n- Deception. If the creature has the Poisoned condition, its Speed becomes 0.\n- Intimidation. If the creature has the Frightened condition, it must use its movement on its turn to move away from you.\n- Persuasion. If the creature has the Charmed condition, it must use its movement on its turn to move toward you.\nOnce you use this feature, you can't use it again until you finish a Long Rest, unless you spend 2 Acuity to use it again."
  },
  {
   "name": "The Final Word",
   "grantedBy": {
    "type": "subclass",
    "name": "Tonguesmith",
    "level": 17
   },
   "activation": "free",
   "target": "creature",
   "targets": "MAX(1,SPELLMOD)",
   "roll": "save",
   "save": {
    "ability": "Wisdom",
    "dc": "SPELLDC"
   },
   "damage": [
    {
     "dice": "3d8",
     "type": "Psychic"
    }
   ],
   "halfOnSave": true,
   "summary": "Cutting Remark needs no Acuity and deals 3d8. Up to SPELLMOD more creatures within 30 ft of the target make a WIS save: damage and rider, or half and no rider.",
   "text": "When you use Cutting Remark, you no longer need to spend Acuity to use it, the extra damage increases to 3d8, and you can choose a number of additional creatures within 30 feet of the target, up to your spellcasting ability modifier. Each of those creatures makes a Wisdom saving throw. On a failed save, a creature takes the extra damage and suffers the rider effect as normal. On a successful save, it takes half as much damage and doesn't suffer the rider effect."
  },
  {
   "name": "Portent",
   "grantedBy": {
    "type": "feat",
    "name": "Glimpse of Fate"
   },
   "activation": "free",
   "target": "creature",
   "roll": "none",
   "uses": {
    "max": 1,
    "recharge": "long"
   },
   "rollWhenUsed": {
    "dice": "1d20",
    "text": "Roll this when you finish a Long Rest and record it; it replaces one roll."
   },
   "text": "The threads of fate occasionally pull loose for you to glimpse. When you finish a Long Rest, roll a d20 and record the number rolled. You can replace any attack roll, saving throw, or ability check made by you or a creature you can see with this number, doing so immediately before or after the roll is made. Once you use this benefit, you can't do so again until you finish a Long Rest."
  },
  {
   "name": "Battle Ready",
   "grantedBy": {
    "type": "feat",
    "name": "Battle Ready"
   },
   "statics": {
    "proficiencies": {
     "armor": [
      "Shield",
      "Light"
     ]
    }
   },
   "text": "You gain training with shields. Additionally, you gain training with light armor; if you already have training with light armor, you instead gain training with medium armor."
  },
  {
   "name": "Weapon Adept",
   "grantedBy": {
    "type": "feat",
    "name": "Weapon Adept"
   },
   "statics": {
    "proficiencies": {
     "weapons": [
      "Martial"
     ]
    }
   },
   "text": "You gain training with martial weapons."
  },
  {
   "name": "Psionic Magic",
   "grantedBy": {
    "type": "feat",
    "name": "Psion Touched"
   },
   "statics": {
    "spellUses": [
     {
      "spell": "Detect Thoughts",
      "cast": "once"
     }
    ]
   },
   "text": "Choose one level 1 spell from the Divination, Enchantment, or Illusion school of magic. You always have that spell and the Detect Thoughts spell prepared. You can cast each of these spells without expending a spell slot. Once you cast either spell in this way, you can't cast that spell in this way again until you finish a Long Rest. You can also cast these spells using spell slots you have of the appropriate level. The spells' spellcasting ability is the ability increased by this feat."
  }
 ],
 "classes": {
  "Mentalist": {
   "hitDie": 8,
   "primaryAbility": "Intelligence or Charisma",
   "saves": [
    "Wisdom",
    "Intelligence"
   ],
   "armorProf": "Light",
   "weaponProf": "Simple",
   "skillChoices": 3,
   "skillList": [
    "Arcana",
    "Deception",
    "History",
    "Insight",
    "Intimidation",
    "Investigation",
    "Perception",
    "Persuasion"
   ],
   "subclassLevel": 3,
   "subclassName": "Mentalist Calling",
   "casterType": "custom",
   "spellAbility": "Intelligence",
   "spellAbilityChoice": [
    "Intelligence",
    "Charisma"
   ],
   "preparedChange": 1,
   "spellSchools": [
    "Illusion",
    "Enchantment",
    "Divination"
   ],
   "maxSpellLevels": [
    1,
    1,
    1,
    2,
    2,
    2,
    3,
    3,
    3,
    4,
    4,
    4,
    5,
    5,
    5,
    6,
    6,
    6,
    7,
    7
   ],
   "spellPoints": {
    "pool": "Acuity",
    "costs": [
     2,
     3,
     5,
     6,
     8,
     10,
     12,
     0,
     0
    ]
   },
   "cantripsKnown": [
    2,
    2,
    2,
    3,
    3,
    3,
    3,
    3,
    4,
    4,
    4,
    4,
    4,
    4,
    4,
    4,
    4,
    4,
    4,
    4
   ],
   "preparedSpells": [
    2,
    3,
    4,
    5,
    6,
    7,
    9,
    10,
    11,
    12,
    13,
    14,
    15,
    16,
    16,
    17,
    17,
    17,
    18,
    18
   ],
   "expertise": {
    "1": 1,
    "9": 2
   },
   "features": {
    "1": [
     "Psicasting",
     "Thoughtcast"
    ],
    "2": [
     "Presents of Mind",
     "Adept Aegis"
    ],
    "3": [
     "Mentalist Calling",
     "Subclass feature"
    ],
    "4": [
     "Ability Score Improvement"
    ],
    "5": [
     "Reflexive Fate",
     "Genius Loqui"
    ],
    "6": [
     "Subclass feature"
    ],
    "7": [
     "A Change of Mind"
    ],
    "8": [
     "Ability Score Improvement"
    ],
    "9": [
     "Thoughtdraw"
    ],
    "10": [
     "Conditioned Reflects"
    ],
    "11": [
     "Subclass feature"
    ],
    "12": [
     "Ability Score Improvement"
    ],
    "13": [
     "Mind Over Matter"
    ],
    "14": [
     "Paradigm Gift"
    ],
    "15": [
     "Farcaster's Bond"
    ],
    "16": [
     "Ability Score Improvement"
    ],
    "17": [
     "Subclass feature"
    ],
    "18": [
     "Fate Accompli"
    ],
    "19": [
     "Epic Boon"
    ],
    "20": [
     "Unshackled Intellect"
    ]
   },
   "subclasses": {
    "Cipher": {
     "3": [
      "Adaptive Repertoire",
      "Reading the Room",
      "Know Your Enemy"
     ],
     "6": [
      "Relay Intel"
     ],
     "11": [
      "Called Shot"
     ],
     "17": [
      "Marked for Death"
     ]
    },
    "Empath": {
     "3": [
      "Empath Spells",
      "Borrowed Aptitude",
      "Bond of Solace"
     ],
     "6": [
      "Kindred Recovery"
     ],
     "11": [
      "Tempered Mind"
     ],
     "17": [
      "Empathic Reprieve"
     ]
    },
    "Forcewarden": {
     "3": [
      "Forcewarden Spells",
      "Telekinetic Strike",
      "Mindforged Barrier"
     ],
     "6": [
      "Kinetic Interdiction"
     ],
     "11": [
      "Unerring Barrage"
     ],
     "17": [
      "Reflected Cataclysm"
     ]
    },
    "Psywraith": {
     "3": [
      "Cerebral Rend",
      "Predator's Instinct",
      "Blank Space"
     ],
     "6": [
      "Psychic Snare"
     ],
     "11": [
      "Measured Ambush"
     ],
     "17": [
      "Perfected Ambush"
     ]
    },
    "Survivor": {
     "3": [
      "Institutional Memory",
      "Sleeper Protocol"
     ],
     "6": [
      "Somatic Feedback"
     ],
     "11": [
      "Full Potential"
     ],
     "17": [
      "Instant Recall"
     ]
    },
    "Tonguesmith": {
     "3": [
      "The Speaker's Mask",
      "Mightier Than the Sword"
     ],
     "6": [
      "Voice of Malice"
     ],
     "11": [
      "Cutting Remark"
     ],
     "17": [
      "The Final Word"
     ]
    }
   }
  }
 },
 "backgrounds": {
  "Fortune Teller": {
   "abilityScores": [
    "Dexterity",
    "Intelligence",
    "Charisma"
   ],
   "feat": "Mentalist Initiate",
   "skills": [
    "Insight",
    "Sleight of Hand"
   ],
   "tool": "Gaming Set of your choice"
  },
  "Gatekeeper": {
   "abilityScores": [
    "Strength",
    "Constitution",
    "Charisma"
   ],
   "feat": "Battle Ready",
   "skills": [
    "Insight",
    "Perception"
   ],
   "tool": "Vehicles (Land)"
  },
  "Mercenary": {
   "abilityScores": [
    "Strength",
    "Constitution",
    "Intelligence"
   ],
   "feat": "Weapon Adept",
   "skills": [
    "Athletics",
    "Intimidation"
   ],
   "tool": "Gaming Set of your choice"
  }
 },
 "feats": {
  "Battle Ready": {
   "category": "Origin",
   "text": "You gain training with shields. Additionally, you gain training with light armor; if you already have training with light armor, you instead gain training with medium armor."
  },
  "Extra Attack": {
   "category": "General",
   "prerequisite": "Level 8+",
   "needs": {
    "level": 8
   },
   "grants": {
    "ability": {
     "from": [
      "Dexterity",
      "Constitution"
     ],
     "max": 20
    }
   },
   "text": "You gain the following benefits.\nAbility Score Increase. Increase your Dexterity or Constitution score by 1, to a maximum of 20.\nExtra Attack. When you take the Attack action on your turn, you can attack twice instead of once."
  },
  "Glimpse of Fate": {
   "category": "General",
   "prerequisite": "Level 4+",
   "needs": {
    "level": 4
   },
   "grants": {
    "ability": {
     "from": [],
     "max": 20
    }
   },
   "text": "You gain the following benefits.\nAbility Score Increase. Increase one ability score of your choice by 1, to a maximum of 20.\nPortent. The threads of fate occasionally pull loose for you to glimpse. When you finish a Long Rest, roll a d20 and record the number rolled. You can replace any attack roll, saving throw, or ability check made by you or a creature you can see with this number, doing so immediately before or after the roll is made. Once you use this benefit, you can't do so again until you finish a Long Rest."
  },
  "Latent Spark": {
   "category": "General",
   "prerequisite": "Level 4+",
   "needs": {
    "level": 4
   },
   "grants": {
    "ability": {
     "from": [
      "Intelligence",
      "Wisdom",
      "Charisma"
     ],
     "max": 20
    }
   },
   "text": "You gain the following benefits.\nAbility Score Increase. Increase your Intelligence, Wisdom, or Charisma score by 1, to a maximum of 20.\nAwakened Gift. You learn one spell of your choice, of a level no higher than your proficiency bonus, from any spell list. The ability you increased with this feat is your spellcasting ability for this spell.\nSpell Change. Whenever you gain a new level, you can replace the spell you chose for this feat with a different spell that meets this feat's requirements."
  },
  "Mentalist Initiate": {
   "category": "Origin",
   "grants": {
    "spellChoices": [
     {
      "label": "Choose two Mentalist cantrips",
      "level": 0,
      "lists": [
       "Mentalist"
      ],
      "count": 2
     },
     {
      "label": "Choose one level 1 Mentalist spell",
      "level": 1,
      "lists": [
       "Mentalist"
      ],
      "count": 1
     }
    ]
   },
   "text": "You gain the following benefits.\nTwo Cantrips. You learn two cantrips of your choice from the Mentalist spell list. Intelligence, Wisdom, or Charisma is your spellcasting ability for this feat's spells (choose when you select this feat).\nLevel 1 Spell. Choose a level 1 spell from the Mentalist spell list. You always have that spell prepared. You can cast it once without a spell slot, and you regain the ability to cast it in that way when you finish a Long Rest. You can also cast the spell using any spell slots you have.\nSpell Change. Whenever you gain a new level, you can replace one of the spells you chose for this feat with a different spell of the same level from the Mentalist spell list."
  },
  "Psion Touched": {
   "category": "General",
   "prerequisite": "Level 4+",
   "needs": {
    "level": 4
   },
   "grants": {
    "ability": {
     "from": [
      "Intelligence",
      "Wisdom",
      "Charisma"
     ],
     "max": 20
    },
    "spellChoices": [
     {
      "label": "Choose one level 1 Divination, Enchantment or Illusion spell",
      "level": 1,
      "schools": [
       "Divination",
       "Enchantment",
       "Illusion"
      ],
      "count": 1
     }
    ]
   },
   "text": "Your mind has brushed against psychic power beyond your own, granting you the following benefits.\nAbility Score Increase. Increase your Intelligence, Wisdom, or Charisma score by 1, to a maximum of 20.\nPsionic Magic. Choose one level 1 spell from the Divination, Enchantment, or Illusion school of magic. You always have that spell and the Detect Thoughts spell prepared. You can cast each of these spells without expending a spell slot. Once you cast either spell in this way, you can't cast that spell in this way again until you finish a Long Rest. You can also cast these spells using spell slots you have of the appropriate level. The spells' spellcasting ability is the ability increased by this feat.\nSpell Change. Whenever you gain a level, you can replace the level 1 spell you chose for this feat, or the Detect Thoughts spell, with a different spell of the same level from the Divination, Enchantment, or Illusion school."
  },
  "Weapon Adept": {
   "category": "Origin",
   "text": "You gain training with martial weapons."
  }
 },
 "spells": [
  {
   "name": "Borrowed Time",
   "level": 8,
   "school": "Illusion",
   "classes": [
    "Bard",
    "Cleric",
    "Druid",
    "Sorcerer",
    "Warlock",
    "Wizard"
   ],
   "castingTime": "Action",
   "range": "30 feet (20-foot Cube)",
   "components": "VS",
   "material": "",
   "duration": "Concentration, up to 1 minute",
   "concentration": true,
   "ritual": false,
   "text": "You reach into the minds of up to four creatures you can see within range, weaving a false reality that convinces them time is passing far faster than it truly is. Each target becomes Incapacitated and perceives only what you narrate. Starting on its next turn, each affected target can make a Wisdom saving throw at the start of its turns, ending the effect on itself on a success. The effect also ends immediately for a target if it is touched or otherwise physically interacted with by any creature.\nAs the spell continues, the false time you have woven grows heavier, and the target's mind strains against the false reality. Each round, the amount of time that has passed increases as shown on the table below, and you decide what the affected creatures perceive as having happened during that stretch of borrowed time, an entire false epoch lived and lost in moments. An affected creature can imagine its own actions during that narrated time, but cannot change or override what you have decided happened around it.\nRound 1: 6 seconds. Round 2: 1 minute. Round 3: 10 minutes. Round 4: about an hour. Round 5: about 8 hours. Round 6: a full day. Round 7: a week. Round 8: a month. Round 9: a year. Round 10: 3 years.\nIf the spell ends before a target succeeds on its saving throw, that target believes everything decided by you actually happened, until it encounters clear evidence to the contrary.",
   "higherLevels": "",
   "summary": "Up to 4 creatures are Incapacitated in a false reality you narrate; WIS save at the start of each turn ends it"
  },
  {
   "name": "Fabricate Reality",
   "level": 9,
   "school": "Illusion",
   "classes": [
    "Bard",
    "Wizard"
   ],
   "castingTime": "Action",
   "range": "120 feet (30-foot Cube)",
   "components": "VSM",
   "material": "a canvas bearing a beautiful landscape painted entirely in invisible oils",
   "duration": "Concentration, up to 1 minute",
   "concentration": true,
   "ritual": false,
   "text": "You weave an illusion of your design into a 30-foot Cube within range, anything from a single object to an entire scene full of people, sound, and movement.\nUnlike a lesser illusion, this one is not a fixed scene, and you need not see the location you target, only know that it exists. Any creature that can see or hear the Cube perceives it as physically real, and it reacts to what creatures do to it in real time, as if you were directing it live. For example, if a creature opens an illusory door, you can have it swing open. If a creature attacks an illusory creature within the Cube, that creature can stagger, bleed, or fall as though truly struck.\nIf a creature instead does something the illusion cannot convincingly react to, such as simply walking through that same illusory door without opening it, it can make a Wisdom saving throw. On a success, the creature disbelieves the illusion and can see through it for the duration.",
   "higherLevels": "",
   "summary": "A live, reacting illusion fills a 30-ft Cube; WIS save to disbelieve when it fails to react"
  },
  {
   "name": "Foreglimpse",
   "level": 7,
   "school": "Divination",
   "classes": [
    "Bard",
    "Cleric",
    "Druid",
    "Warlock",
    "Wizard"
   ],
   "castingTime": "Action",
   "range": "Touch",
   "components": "VS",
   "material": "",
   "duration": "1 hour",
   "concentration": false,
   "ritual": false,
   "text": "You brush against a creature's mind, and for an instant it glimpses every path its next hour could take. Choose yourself or one willing creature you touch. For the duration, the target has Advantage on attack rolls, ability checks, and saving throws, and any attack roll against the target has Disadvantage.",
   "higherLevels": "",
   "summary": "For 1 hour: Advantage on attacks, checks and saves; attacks against it have Disadvantage"
  },
  {
   "name": "Liar's Tell",
   "level": 3,
   "school": "Divination",
   "classes": [
    "Bard",
    "Druid",
    "Ranger",
    "Sorcerer"
   ],
   "castingTime": "Action",
   "range": "Self",
   "components": "SM",
   "material": "a pinch of wax",
   "duration": "1 hour",
   "concentration": false,
   "ritual": false,
   "text": "For the duration, your ear grows warm each time you hear a creature speak a deliberate lie in a language you understand. You don't learn the content of the lie, the identity of the liar if multiple creatures are speaking, or the truth, only that a lie was told.",
   "higherLevels": "",
   "summary": "For 1 hour you know whenever you hear a deliberate lie in a language you understand"
  },
  {
   "name": "Marked by Fate",
   "level": 1,
   "school": "Divination",
   "classes": [
    "Ranger",
    "Wizard"
   ],
   "castingTime": "Bonus Action",
   "range": "Self",
   "components": "V",
   "material": "",
   "duration": "Concentration, up to 1 minute",
   "concentration": true,
   "ritual": false,
   "text": "Choose one creature you can see. Until the spell ends, choose one of the following effects:\n- You have Advantage on attack rolls against the chosen creature.\n- The chosen creature has Disadvantage on attack rolls against you.",
   "higherLevels": "",
   "summary": "One creature: you have Advantage on attacks against it, or it has Disadvantage on attacks against you"
  },
  {
   "name": "Metagame",
   "level": 1,
   "school": "Divination",
   "classes": [
    "Bard",
    "Cleric",
    "Druid",
    "Ranger",
    "Sorcerer",
    "Warlock",
    "Wizard"
   ],
   "castingTime": "Reaction, which you take when you roll Initiative",
   "range": "Self",
   "components": "S",
   "material": "",
   "duration": "Instantaneous",
   "concentration": false,
   "ritual": false,
   "text": "You stare intently at a creature you can see and take the Study action targeting it as part of casting this spell.\nScholars insist the name is a corruption of an old Sage tongue root meaning \"to see beyond,\" and that it is properly pronounced may-tah-GAH-may. They are wrong on both counts, but the rumor persists anyway.",
   "higherLevels": "",
   "summary": "Reaction on rolling Initiative: take the Study action on a creature you can see"
  },
  {
   "name": "Open Mind",
   "level": 7,
   "school": "Divination",
   "classes": [
    "Bard",
    "Sorcerer",
    "Wizard"
   ],
   "castingTime": "Bonus Action",
   "range": "Self",
   "components": "M",
   "material": "a copper piece",
   "duration": "10 minutes",
   "concentration": false,
   "ritual": false,
   "text": "You slip a copper coin beneath your tongue, and for the duration, your mind lies open to the surface thoughts of those around you without a whisper or gesture to give you away. On the turn you cast this spell, and on each of your turns for the duration, you can focus your mind on any one creature you can see within 30 feet of you, without using an action to do so. You immediately learn what is most on that creature's mind, with no saving throw and no indication to the creature that anything has happened, following the same rules as the Read Thoughts option of the Detect Thoughts spell.\nYou can also choose to probe deeper into a creature's mind for specific information, exactly as the Detect Thoughts spell allows. When you do, the creature makes a Wisdom saving throw. On a failure, it has no idea its mind was probed. On a success, it becomes aware of the intrusion, and can then make an Intelligence saving throw with Advantage. If it succeeds on that save, it forcibly severs your connection, and the spell ends.\nYou can switch your focus to a different creature at any time, with no limit on how often you do so during the spell's duration.",
   "higherLevels": "",
   "summary": "Each turn, read the surface thoughts of a creature within 30 ft with no save; probing needs a WIS save"
  },
  {
   "name": "Psychometry",
   "level": 3,
   "school": "Divination",
   "classes": [
    "Bard",
    "Warlock",
    "Wizard"
   ],
   "castingTime": "1 minute or Ritual",
   "range": "Touch",
   "components": "VS",
   "material": "",
   "duration": "Instantaneous",
   "concentration": false,
   "ritual": true,
   "text": "You touch an object and receive a series of psychic flashes showing everyone who had a significant interaction with it, going back a span of time based on the level of the slot used to cast this spell.\nLevel 3: 1 week. Level 4: 1 year. Level 5: 10 years. Level 6 or higher: 100+ years.",
   "higherLevels": "",
   "summary": "See everyone who had a significant interaction with an object you touch (1 week back at Level 3)",
   "summaryHigher": "1 year at Level 4, 10 years at 5, 100+ years at 6+"
  },
  {
   "name": "Scholar's Insight",
   "level": 4,
   "school": "Divination",
   "classes": [
    "Bard",
    "Cleric",
    "Wizard"
   ],
   "castingTime": "Action",
   "range": "Self",
   "components": "VS",
   "material": "",
   "duration": "24 hours",
   "concentration": false,
   "ritual": false,
   "text": "You grant your mind heightened clarity and recall, gaining Advantage on Arcana, History, Investigation, Nature, and Religion checks for the duration. This spell doesn't require Concentration.",
   "higherLevels": "",
   "summary": "For 24 hours: Advantage on Arcana, History, Investigation, Nature and Religion checks"
  },
  {
   "name": "Shattered Reality",
   "level": 6,
   "school": "Illusion",
   "classes": [
    "Sorcerer",
    "Warlock"
   ],
   "castingTime": "Action",
   "range": "30 feet",
   "components": "M",
   "material": "a mirror shard",
   "duration": "Concentration, up to 1 minute",
   "concentration": true,
   "ritual": false,
   "text": "You reach into the mind of a creature whose location you know within range, giving it a false perception of its surroundings. The target makes a Wisdom saving throw, resisting the illusion and ending the spell on a success. On a failure, the target perceives whatever false reality you choose, and you control everything it perceives, including who appears to be present and where. The illusion does not merely fool the eyes and ears: the target can taste, smell, and feel it, whether through touch, resistance, weight, or any other sense, regardless of what senses the creature may have, because the spell takes hold directly in the creature's mind. If the target speaks, moves, or physically interacts with anything it perceives, its body does so for real, though it does not move from its space the entire time, and the illusion reacts in kind, doing its best to respond convincingly to whatever the target does. Despite feeling real in every way, the illusion cannot actually affect the target: it deals no damage, imposes no conditions, and cannot move, harm, restrain, or otherwise physically act upon the target, even as the target perceives it doing exactly that.\nThe target can make another Wisdom saving throw if the illusion shows it something hard to believe, such as suddenly being elsewhere or a trusted ally turning against it, seeing through the illusion and ending the spell on a success. A target that suspects deception can instead take a Study action and make an Intelligence (Investigation) check against your spell save DC, seeing through the illusion and ending the spell on a success. The spell also ends immediately if the target takes any damage it did not expect.",
   "higherLevels": "",
   "summary": "WIS save or one creature perceives only a false reality you control; it ends on unexpected damage"
  },
  {
   "name": "Soul Anchor",
   "level": 3,
   "school": "Necromancy",
   "classes": [
    "Bard",
    "Paladin",
    "Ranger",
    "Warlock",
    "Wizard"
   ],
   "castingTime": "Action",
   "range": "60 feet",
   "components": "VS",
   "material": "",
   "duration": "Concentration, up to 8 hours",
   "concentration": true,
   "ritual": false,
   "text": "You target a creature within range that has died within the last day and was not Undead when it died, connecting to its lingering soul and guiding it back. You expend a Hit Die and roll it, restoring the target to a state of near life at 0 Hit Points, sustained by Temporary Hit Points equal to three times the roll plus your spellcasting ability modifier. The target is not Undead, cannot regain Hit Points except by being restored to life, and remains in control of its own actions, acting normally but unable to cast spells; it also takes 1d4 + 1 levels of Exhaustion, which persist even if the creature is restored to life, and must remain within 60 feet of you or the spell ends. Whenever its Temporary Hit Points would drop to 0, you take the excess damage yourself, and this damage cannot be reduced in any way, or cause you to lose concentration on this spell; if the spell continues, you then expend another Hit Die, rolling it and refreshing the target's Temporary Hit Points as before. When the spell ends for any reason other than the target being restored to life, it reverts to its lifeless, dead state. If you maintain concentration for more than 1 hour, you gain one level of Exhaustion, and you gain a level of Exhaustion when the spell ends if you don't already have one.",
   "higherLevels": "",
   "summary": "A creature dead under a day acts again at 0 HP on Temp HP (3x a Hit Die roll + SPELLMOD); 1d4+1 Exhaustion"
  },
  {
   "name": "Switcheroo",
   "level": 3,
   "school": "Enchantment",
   "classes": [
    "Sorcerer",
    "Warlock"
   ],
   "castingTime": "Bonus Action",
   "range": "60 feet",
   "components": "VSM",
   "material": "two miniature figurines",
   "duration": "Instantaneous",
   "concentration": false,
   "ritual": false,
   "text": "You attempt to magically force two creatures you can see within range, each Medium or smaller, to swap places.\nIf a target is willing, it swaps automatically, and it can then move 5 feet in a direction of its choice without provoking opportunity attacks.\nIf a target is unwilling, it makes a Strength saving throw. On a failure, it uses its Reaction to Dash toward the destination space by the clearest path available, using its own movement, stopping if it reaches an impasse. On a success, the swap fails for that creature, and you may choose a new target in its place.\nEach time an unwilling target succeeds on its save, you may choose a new target to replace it. You can do this a number of times equal to your spellcasting ability modifier.",
   "higherLevels": "You can target one additional creature for each spell slot level above 3, and you can rearrange all targeted creatures among each other's positions in any arrangement you choose.",
   "summary": "Two Medium or smaller creatures swap places; an unwilling one makes a STR save",
   "summaryHigher": "+1 creature per slot level above 3; arrange them in any order"
  },
  {
   "name": "Transmute Appearance",
   "level": 4,
   "school": "Illusion",
   "classes": [
    "Bard",
    "Sorcerer",
    "Wizard"
   ],
   "castingTime": "Action",
   "range": "Touch",
   "components": "M",
   "material": "a semi-precious stone worth 10+ GP, ground to dust",
   "duration": "Until dispelled",
   "concentration": false,
   "ritual": false,
   "text": "You touch an object no larger than a 5-foot Cube and make it look like a different object of similar size and shape. This spell does not change the object's properties in any way, so creatures interacting with the object are likely to notice the illusion. If the difference isn't obvious by touch, a creature examining the object can take the Study action to make an Intelligence (Investigation) check against your spell save DC to disbelieve it. If a creature discerns that the object is illusory, the creature sees a vague image superimposed on the real object.\nThe spell lasts until you dismiss it as a Free Action or until it is dispelled.",
   "higherLevels": "",
   "summary": "An object up to a 5-ft Cube looks like a different object of similar size and shape until dispelled"
  },
  {
   "name": "Veil Pierce",
   "level": 4,
   "school": "Divination",
   "classes": [
    "Bard",
    "Cleric",
    "Ranger",
    "Warlock"
   ],
   "castingTime": "1 minute",
   "range": "Self",
   "components": "SM",
   "material": "two copper coins",
   "duration": "Concentration, up to 10 minutes",
   "concentration": true,
   "ritual": false,
   "text": "You press a cold coin over each eye, and the world beyond peels back, the walls around you turning to mist as your sight slips into the space between the living and the dead. For the duration, you can see into the Ethereal Plane while it overlaps with your location, and your sight passes through solid matter as if it weren't there, out to a range of 60 feet. Ethereal creatures and objects are visible to you, though you remain unable to affect or be affected by anything on the Ethereal Plane.",
   "higherLevels": "The range of your sight into the Ethereal Plane increases by 30 feet for each spell slot level above 4.",
   "summary": "See into the Ethereal Plane and through solid matter out to 60 ft",
   "summaryHigher": "+30 ft of sight per slot level above 4"
  }
 ],
 "warnings": [
  "Reflexive Fate's free cast comes back when you roll Initiative; the sheet tracks it as once per Long Rest, so reset it at the start of each fight.",
  "The once-per-rest limit on spells of level 6 or higher cast with Acuity is not enforced; track it at the table.",
  "Farcaster's Bond names Telepathy, which is not in the SRD spells the app has, so it is shown as text only."
 ]
}];
