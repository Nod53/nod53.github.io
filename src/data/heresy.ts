// Reading order adapted with credit from the Horus Heresy Omnibus Project.
// Titles and sequence are factual bibliography; descriptions are the Order of Caliban's own.
export interface Omnibus { numeral: string; title: string; theme: string; source: string; items: string[]; }

export const omnibuses: Omnibus[] = [
  {
    "numeral": "I",
    "title": "Heresy Rising",
    "theme": "Horus falls, and the warning races for Terra.",
    "source": "https://www.heresyomnibus.com/omnibus/i-heresy-rising",
    "items": [
      "Horus Rising",
      "The Wolf of Ash and Fire (EoT)",
      "Death of a Silversmith (SoT)",
      "False Gods",
      "Galaxy In Flames",
      "Lord of the Red Sands (WwE)",
      "Flight of the Eisenstein",
      "Fulgrim"
    ]
  },
  {
    "numeral": "II",
    "title": "Shadow Crusade I: Only the Faithful",
    "theme": "The Word Bearers turn, and Calth looms.",
    "source": "https://www.heresyomnibus.com/omnibus/ii-shadow-crusade-i-only-the-faithful",
    "items": [
      "Scions of the Storm (ToH)",
      "Battle for the Abyss",
      "The First Heretic",
      "Know No Fear",
      "Honour to the Dead (LoB)"
    ]
  },
  {
    "numeral": "III",
    "title": "The Burning of Prospero",
    "theme": "Brother Legions collide on Prospero.",
    "source": "https://www.heresyomnibus.com/omnibus/iii-the-burning-of-prospero",
    "items": [
      "Wolf at the Door (ToH)",
      "A Thousand Sons",
      "Prospero Burns",
      "Howl of the Hearthworld (WwE)",
      "Rebirth (AoD or LW)",
      "Hunter's Moon (LoB)",
      "Thief of Revelations (LoB)",
      "The Thirteenth Wolf (TBoL)",
      "Bloodhowl (LW)"
    ]
  },
  {
    "numeral": "IV",
    "title": "Shattersong",
    "theme": "The Emperor's Children decay; the Iron Hands endure.",
    "source": "https://www.heresyomnibus.com/omnibus/iv-shattersong",
    "items": [
      "Fulgrim",
      "Kryptos (LoB)",
      "The Iron Within (AoD or LW)",
      "The Crimson Fist (SoT)",
      "The Reflection Crack'd (Prim)",
      "Angel Exterminatus",
      "Imperfect (WwE or LW)",
      "Ironfire (EoT)",
      "Lucius The Eternal Blademaster (LoB)",
      "Chirurgeon (WwE)"
    ]
  },
  {
    "numeral": "V",
    "title": "Shadow of the Warmaster I: Knives in the Dark",
    "theme": "Assassins, Garro, and Malcador's hidden war.",
    "source": "https://www.heresyomnibus.com/omnibus/v-shadow-of-the-warmaster-i-knives-in-the-dark",
    "items": [
      "Flight of the Eisenstein",
      "The Voice (ToH)",
      "Liar's Due (AoD or LW)",
      "The Final Compliance of 63-14 (EoT)",
      "Nemesis",
      "Forgotten Sons (AoD)",
      "Garro: Weapon of Fate - Ch. 1-8",
      "The Gates of Terra (TSW)",
      "Ghosts Speak Not (TSW)",
      "Army of One (TSW)",
      "The Watcher (TSW)",
      "Lost Sons (TSW or LW)",
      "Child of Night (TSW or LW)",
      "All That Remains (WwE)",
      "Patience (TSW)"
    ]
  },
  {
    "numeral": "VI",
    "title": "Shadow Crusade II: Underworld War",
    "theme": "The war beneath Calth, in full.",
    "source": "https://www.heresyomnibus.com/omnibus/vi-shadow-crusade-ii-underworld-war",
    "items": [
      "The Shards of Erebus (MoC)",
      "Know No Fear",
      "Calth That Was (MoC)",
      "Dark Heart (MoC)",
      "The Traveller (MoC)",
      "A Deeper Darkness (MoC)",
      "The Underworld War (MoC)",
      "The Honoured (eShort)",
      "The Unburdened (eShort)",
      "Censure (LoB)",
      "Athame (MoC)",
      "Unmarked (MoC)",
      "Macragge's Honour",
      "Children of Sicarius (HotS)"
    ]
  },
  {
    "numeral": "VII",
    "title": "Anvil of War",
    "theme": "Salamanders shattered, Alpha Legion secrets.",
    "source": "https://www.heresyomnibus.com/omnibus/vii-anvil-of-war",
    "items": [
      "Promethean Sun (BoF)",
      "Legion",
      "Strike and Fade (LoB)",
      "Scorched Earth (BoF)",
      "Unforged (ShLg)",
      "Vulkan Lives",
      "Unspoken (ShLg)"
    ]
  },
  {
    "numeral": "VIII",
    "title": "Angels of Darkness",
    "theme": "The Dark Angels divide: Lion against Luther.",
    "source": "https://www.heresyomnibus.com/omnibus/viii-angels-of-darkness",
    "items": [
      "Descent of Angels",
      "The Dark King (SoT)",
      "Call of the Lion (ToH)",
      "Fallen Angels",
      "Massacre (EoT)",
      "Savage Weapons (AoD or LW)",
      "The Lion (Prim)",
      "By the Lion's Command (WwE)",
      "Prince of Crows (SoT)"
    ]
  },
  {
    "numeral": "IX",
    "title": "Omnissiah I: Death of Innocence",
    "theme": "Mars tears itself apart.",
    "source": "https://www.heresyomnibus.com/omnibus/ix-omnissiah-i-death-of-innocence",
    "items": [
      "The Kaban Project (SoT)",
      "Mechanicum",
      "Vorax (EoT)",
      "The Lightning Hall (eShort)",
      "Cybernetica (TBoL)",
      "Myriad (HotS)",
      "Into Exile (TBoL)"
    ]
  },
  {
    "numeral": "X",
    "title": "Shadow Crusade III: Chosen of Chaos",
    "theme": "Lorgar and Angron walk the path to daemonhood.",
    "source": "https://www.heresyomnibus.com/omnibus/x-shadow-crusade-iii-chosen-of-chaos",
    "items": [
      "After Desh'ea (ToH or LW)",
      "Aurelian (EoT)",
      "Serpent (LoB)",
      "The Purge (TSW)",
      "Inheritor (EoT)",
      "Butcher's Nails (LoB)",
      "Betrayer",
      "Khârn: The Eightfold Path (LoB)",
      "Heart of the Conquerer (LoB)",
      "Fear to Tread",
      "A Rose watered with Blood (eShort)"
    ]
  },
  {
    "numeral": "XI",
    "title": "Ordu of the Khan",
    "theme": "The White Scars choose their side.",
    "source": "https://www.heresyomnibus.com/omnibus/xi-ordu-of-the-khan",
    "items": [
      "Brotherhood of the Storm (LoB)",
      "Rebirth (AoD or LW)",
      "Scars",
      "Brotherhood of the Moon (EoT or LW)",
      "Daemonology (WwE or LW)",
      "Grey Talon (ShLg)",
      "Allegiance (WwE)",
      "The Path of Heaven",
      "The Soul, Severed (HotS)",
      "The Last Son of Prospero (HotS)",
      "Restorer (eShort)"
    ]
  },
  {
    "numeral": "XII",
    "title": "The Truth of Iron",
    "theme": "Shattered Legions fight on without their Primarchs.",
    "source": "https://www.heresyomnibus.com/omnibus/xii-the-truth-of-iron",
    "items": [
      "Feat of Iron (Prim)",
      "The Phoenician (WwE)",
      "Riven (LoB)",
      "Meduson (ShLg)",
      "Kryptos (LoB)",
      "Veritas Ferrum (LoB)",
      "The Damnation of Pythos",
      "The Noose (ShLg)",
      "Grey Talon (ShLg)",
      "Deeds Endure (ShLg)",
      "The Seventh Serpent (ShLg)",
      "The Hand Elect (ShLg)",
      "The Either (ShLg)",
      "The Keys of Hel (ShLg)"
    ]
  },
  {
    "numeral": "XIII",
    "title": "Imperium Secundus I: Hope's Kindling",
    "theme": "Guilliman builds a second empire in the dark.",
    "source": "https://www.heresyomnibus.com/omnibus/xiii-imperium-secundus-i-hopes-kindling",
    "items": [
      "Rules of Engagement (AoD)",
      "Virtues of the Sons (WwE)",
      "The Crimson Fist (SoT)",
      "The Iron Within (AoD or LW)",
      "The Unremembered Empire",
      "Sins of the Father (EoT)",
      "Herald of Sanguinius (EoT)",
      "Red-Marked (EoT)",
      "Stratagem (EoT)",
      "The Laurel of Defiance (WwE or LW)",
      "The Heart of the Pharos (TBoL)",
      "A Safe and Shadowed Place (WwE)",
      "Pharos",
      "The Painted Count (HotS)",
      "The Aegidian Oath (eShort)"
    ]
  },
  {
    "numeral": "XIV",
    "title": "Shadow of the Warmaster II: Lords of Death",
    "theme": "The traitor Legions darken further.",
    "source": "https://www.heresyomnibus.com/omnibus/xiv-shadow-of-the-warmaster-ii-lords-of-death",
    "items": [
      "Warmaster (LoB)",
      "Little Horus (AoD or LW)",
      "Garro: Weapon of Fate - Ch. 9-14",
      "Daemonology (WwE or LW)",
      "Grey Angel (TSW)",
      "Luna Mendax (TSW)",
      "The Devine Adoratrice (WwE)",
      "Vengeful Spirit",
      "Wolf Mother (WwE)",
      "Gunsight (WwE)",
      "Garro: Weapon of Fate - Ch. 15-21",
      "Exocytosis (HotS)",
      "Blackshields (HotS)",
      "Distand Echoes of Old Night (TSW)",
      "The Buried Dagger",
      "Old Wounds, New Scars (eShort)",
      "Lantern's Light (eShort)"
    ]
  },
  {
    "numeral": "XV",
    "title": "Scale and Stone",
    "theme": "Raven Guard, Iron Warriors, and the Fists at Terra.",
    "source": "https://www.heresyomnibus.com/omnibus/xv-scale-and-stone",
    "items": [
      "The Lightning Tower (SoT)",
      "Champion of Oaths (LW)",
      "Legion",
      "Templar (TSW)",
      "The Crimson Fist (SoT)",
      "Deliverance Lost",
      "The Last Remembrancer (AoD)",
      "The Serpent Beneath (Prim)",
      "Hands of the Emperor (WwE)",
      "The Seventh Serpent (ShLg)",
      "The Harrowing (WwE)",
      "Praetorian of Dorn",
      "Duty Waits (HotS)"
    ]
  },
  {
    "numeral": "XVI",
    "title": "Imperium Secundus II: Fate's Ashes",
    "theme": "The second empire ends; the Ruinstorm breaks.",
    "source": "https://www.heresyomnibus.com/omnibus/xvi-imperium-secundus-ii-fates-ashes",
    "items": [
      "Cypher Guardian of the Order (LoB)",
      "Master of the First (EoT)",
      "Angels of Caliban",
      "The Long Night (EoT)",
      "Sermon of Exodus (WwE)",
      "Exocytosis (HotS)",
      "Ruinstorm",
      "Spear of Ultramar (eNovella)",
      "Dreadwing (eNovella)"
    ]
  },
  {
    "numeral": "XVII",
    "title": "Shadow of the Warmaster III: Jaws of Defeat",
    "theme": "Strikes and counter-strikes as Terra nears.",
    "source": "https://www.heresyomnibus.com/omnibus/xvii-shadow-of-the-warmaster-iii-jaws-of-defeat",
    "items": [
      "Raven's Flight (SoT)",
      "The Face of Treachery (AoD)",
      "The Divine Word (LoB)",
      "Deliverance Lost",
      "Soulforge (Corax)",
      "Wolf King (TBoL)",
      "Bjorn Lone Wolf (LoB or LW)",
      "Wolf's Claw (LoB)",
      "The Shadowmasters (Corax)",
      "Ravenlord (Corax)",
      "The Value of Fear (Corax)",
      "Raptor (Corax)",
      "Two Metaphysical Blades (eShort)",
      "Wolfsbane",
      "Weregeld (Corax)",
      "The Grey Raven (HotS or LW)",
      "Shadow of the Past (Primarchs short story)"
    ]
  },
  {
    "numeral": "XVIII",
    "title": "Omnissiah II: End of Empires",
    "theme": "The Emperor, Malcador, and the war beneath Terra.",
    "source": "https://www.heresyomnibus.com/omnibus/xviii-omnissiah-ii-end-of-empires",
    "items": [
      "The Last Church (ToH or LW)",
      "Blood Games (ToH)",
      "The Outcast Dead",
      "The Sigillite (TSW)",
      "Wolf Hunt (TSW)",
      "The Master of Mankind",
      "Bringer of Sorrow (eShort)",
      "The Binary Succession (TBoL)",
      "Ordo Sinister (TBoL)",
      "Dreams of Unity (HotS)",
      "Magisterium (HotS)",
      "The Last Council (eShort)",
      "Two Metaphysical Blades (eShort)"
    ]
  },
  {
    "numeral": "XIX",
    "title": "Through the Neath",
    "theme": "Old friends and ancient powers converge on Terra.",
    "source": "https://www.heresyomnibus.com/omnibus/xix-through-the-neath",
    "items": [
      "Athame (MoC)",
      "Unmarked (MoC)",
      "Deathfire",
      "The Crimson King",
      "Immortal Duty (BoF or ShLg or LW)",
      "Artefacts (BoF or WwE or LW)",
      "Sons of the Forge (BoF)",
      "Old Earth",
      "Perpetual (TBoL)",
      "The Board is Set (HotS)",
      "Now Peals Midnight (HotS)"
    ]
  },
  {
    "numeral": "XX",
    "title": "Shadow of the Warmaster IV: The Dead and the Dying",
    "theme": "Horus gathers his host for the final push.",
    "source": "https://www.heresyomnibus.com/omnibus/xx-shadow-of-the-warmaster-iv-the-dead-and-the-dying",
    "items": [
      "Black Oculus (WwE or LW)",
      "Tallarn: Executioner (Tall)",
      "Tallarn: Siren",
      "The Eagle's Talon (EoT)",
      "Iron Corpses (EoT)",
      "Tallarn: Ironclad (Tall)",
      "Tallarn: Witness (Tall)",
      "Dark Compliance (HotS)",
      "Twisted (WwE)",
      "The Ember Wolves (HotS)",
      "Valerius (HotS)",
      "Titandeath",
      "Slaves to Darkness",
      "Child of Chaos (LW)"
    ]
  },
  {
    "numeral": "XXI",
    "title": "The Siege of Terra",
    "theme": "The Siege, the duel, and what remains after.",
    "source": "https://www.heresyomnibus.com/omnibus/xxi-the-siege-of-terra",
    "items": [
      "The Solar War",
      "Sons of the Selenar",
      "The Lost and the Damned",
      "The First Wall",
      "Saturnine",
      "Fury of Magnus",
      "Mortis",
      "Garro: Knight of Grey",
      "Warhawk",
      "Echoes of Eternity",
      "The End and the Death - Volume I",
      "The End and the Death - Volume II",
      "The End and the Death - Volume III",
      "Era of Ruin (EoR)"
    ]
  }
];
