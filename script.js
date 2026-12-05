/* ==========================================================================
   StoryQuest – Choose Your Own Adventure
   Data-Driven Interactive Story Engine, Coding Challenges & Gamification
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'storyquest_save_v1';
  const AVATARS = ['🧙', '🦊', '🚀', '🕵️', '⚔️', '💻', '🌟', '🦉'];

  /* ------------------------------------------------------------------------
     1. CATEGORIES & BADGES METADATA
     ------------------------------------------------------------------------ */
  const CATEGORIES = [
    { id: 'Mystery & Detective', icon: '🕵️', desc: 'Unravel alibis, hidden rooms, and midnight clues.' },
    { id: 'Fantasy & Magic', icon: '🐉', desc: 'Explore enchanted forests, ancient runes, and starlit citadels.' },
    { id: 'Science Fiction', icon: '🚀', desc: 'Chart unknown exoplanets and neon cybernetic skylines.' },
    { id: 'Horror & Survival', icon: '🕯️', desc: 'Endure cursed beacons and frozen wilderness outposts.' },
    { id: 'Romance & Drama', icon: '💌', desc: 'Follow heartfelt letters, masquerades, and fateful choices.' },
    { id: 'Coding Adventures', icon: '💻', desc: 'Learn HTML, CSS, JavaScript, and Java inside interactive stories.' }
  ];

  const BADGES = [
    { id: 'first_adventure', icon: '🌟', name: 'First Adventure', desc: 'Complete your first story ending.' },
    { id: 'master_explorer', icon: '🧭', name: 'Master Explorer', desc: 'Discover 5 unique story endings.' },
    { id: 'mystery_solver', icon: '🔍', name: 'Mystery Solver', desc: 'Solve a Mystery & Detective story.' },
    { id: 'ultimate_survivor', icon: '🛡️', name: 'The Ultimate Survivor', desc: 'Survive a Horror & Survival story.' },
    { id: 'starlight_dreamer', icon: '✨', name: 'Starlight Dreamer', desc: 'Finish a Fantasy or Sci-Fi adventure.' },
    { id: 'heart_of_gold', icon: '💖', name: 'Heart of Gold', desc: 'Complete a Romance & Drama story.' },
    { id: 'code_artisan', icon: '⚡', name: 'Code Artisan', desc: 'Solve your first coding challenge.' },
    { id: 'polyglot_dev', icon: '🏆', name: 'Polyglot Developer', desc: 'Solve challenges in HTML, CSS, JS, and Java.' },
    { id: 'daily_challenger', icon: '🔥', name: 'Daily Challenger', desc: 'Complete a Daily Adventure Challenge.' },
    { id: 'completionist', icon: '👑', name: 'Realm Completionist', desc: 'Discover 100% of endings in any story.' }
  ];

  const RIVAL_ADVENTURERS = [
    { name: 'Lyra Vance', avatar: '🦉', xp: 680, badges: 8 },
    { name: 'Kaelen Thorne', avatar: '⚔️', xp: 490, badges: 6 },
    { name: 'Nova Chen', avatar: '🚀', xp: 340, badges: 5 },
    { name: 'Julian Cross', avatar: '🕵️', xp: 210, badges: 3 },
    { name: 'Mira Solis', avatar: '🦊', xp: 115, badges: 2 }
  ];

  /* ------------------------------------------------------------------------
     2. DATA-DRIVEN STORIES LIBRARY (12 Complete Playable Stories)
     ------------------------------------------------------------------------ */
  const STORIES = [
    /* ===================== 1. THE MYSTERIOUS FOREST ===================== */
    {
      id: 'mysterious-forest',
      title: 'The Mysterious Forest',
      category: 'Fantasy & Magic',
      difficulty: 'Beginner',
      readTime: '5 min',
      xpReward: 65,
      unlockXp: 0,
      featured: true,
      image: 'assets/forest.svg',
      description: 'Awake beneath silver pines with two diverging paths—an eerie dark woodland and a moonlit river leading toward secret folklore.',
      startScene: 'start',
      scenes: {
        start: {
          heading: 'Awakening at the Crossroads',
          location: 'Whispering Clearing',
          mood: 'Mysterious',
          progress: 20,
          paragraphs: [
            'You wake up in a mysterious forest. You don\'t remember how you got there. You notice two paths.',
            'To your left, gnarled ancient pines swallow the moonlight in mist. To your right, a silver river hums over smooth stones, carrying faint lantern-glow downstream.'
          ],
          choices: [
            { label: 'Enter the dark forest.', hint: 'Risky • Woodland Path', nextScene: 'dark_forest' },
            { label: 'Follow the river.', hint: 'Curious • Riverside Path', nextScene: 'river_path' }
          ]
        },
        dark_forest: {
          heading: 'The Abandoned House',
          location: 'Deep Shadow Pines',
          mood: 'Suspenseful',
          progress: 45,
          paragraphs: [
            'You step beneath the heavy canopy. Fireflies pulse softly around twisted roots until the trees part before a crooked, moss-covered abandoned house.',
            'Its front door hangs slightly ajar, and an upstairs shutter creaks in the wind. On the porch sits an unlit brass lantern beside a carved wooden owl.'
          ],
          choices: [
            {
              label: 'Pick up the brass lantern and inspect the downstairs study.',
              hint: 'Grants Brass Lantern',
              nextScene: 'house_study',
              addFlags: [{ id: 'lantern', label: '🏮 Brass Lantern' }]
            },
            {
              label: 'Climb straight up to the creaking attic.',
              hint: 'Bold • Unlit Ascent',
              nextScene: 'house_attic'
            }
          ]
        },
        house_study: {
          heading: 'The Alchemist\'s Study',
          location: 'Abandoned House • Study',
          mood: 'Arcane',
          progress: 72,
          paragraphs: [
            'You spark the brass lantern; warm amber light reveals shelves of star charts and a locked iron chest resting atop a desk.',
            'Beside an open journal lies a tarnished Silver Key. A passage in the journal reads: "Only one who carries light may bind the Glade Spirit peacefully."'
          ],
          choices: [
            {
              label: 'Take the Silver Key and follow the hidden cellar stairs.',
              hint: 'Requires Lantern • Secret Route',
              requiresFlag: 'lantern',
              nextScene: 'glade_sanctum',
              addFlags: [{ id: 'silver_key', label: '🗝️ Silver Key' }]
            },
            {
              label: 'Leave the house and cut through the misty ravine.',
              hint: 'Shortcut',
              nextScene: 'mist_ravine'
            }
          ]
        },
        house_attic: {
          heading: 'Whispers in the Rafters',
          location: 'Abandoned House • Attic',
          mood: 'Eerie',
          progress: 75,
          paragraphs: [
            'In the dim attic, pale moonlight slices through dusty beams. A spectral stag made of woven starlight turns its antlers toward you—startled because you arrived in darkness.',
            'Before you can speak, the floorboards groan and a side window opens onto a steep pine ledge overlooking the canopy.'
          ],
          choices: [
            { label: 'Bow respectfully and offer your memory.', hint: 'Mystical Pact', nextScene: 'ending_forgotten_heir' },
            { label: 'Climb out the window toward the distant river lights.', hint: 'Escape', nextScene: 'mist_ravine' }
          ]
        },
        river_path: {
          heading: 'The Hidden Village',
          location: 'Silverbrook Bend',
          mood: 'Enchanting',
          progress: 48,
          paragraphs: [
            'You follow the river\'s gentle song until warm golden lanterns shimmer through willow branches. Around a crystal bend lies a hidden village built inside giant hollow cedars.',
            'Elder Mira hurries toward the stone bridge, clutching a broken wooden gear. "Stranger! Our waterwheel jammed—without it, the barrier wards will fade before midnight!"'
          ],
          choices: [
            {
              label: 'Help Elder Mira repair the river waterwheel.',
              hint: 'Grants Villager Trust',
              nextScene: 'village_celebration',
              addFlags: [{ id: 'villager_trust', label: '🤝 Villager Trust' }]
            },
            {
              label: 'Decline politely and follow the glowing blue runes upstream.',
              hint: 'Solo Discovery',
              nextScene: 'rune_springs'
            }
          ]
        },
        village_celebration: {
          heading: 'The Restored Ward',
          location: 'Silverbrook Village',
          mood: 'Warm & Hopeful',
          progress: 78,
          paragraphs: [
            'Working alongside the villagers, you clear tangled river reeds and lock the cedar gear back into place. The waterwheel spins, sending ribbons of emerald light up into the treetops.',
            'Elder Mira smiles with tears in her eyes. "You are no accident, traveler. Our records foretold a wanderer who would restore the wheel—and we know the way home, or a place you may guard forever."'
          ],
          choices: [
            {
              label: 'Accept the Cloak of the Glade and become the forest\'s protector.',
              hint: 'Requires Villager Trust',
              requiresFlag: 'villager_trust',
              nextScene: 'ending_guardian'
            },
            {
              label: 'Ask Elder Mira to guide you through the Dawn Gate back home.',
              hint: 'Return Home',
              nextScene: 'ending_dawn'
            }
          ]
        },
        rune_springs: {
          heading: 'The Mirror Pool',
          location: 'Upstream Shrine',
          mood: 'Ancient',
          progress: 76,
          paragraphs: [
            'Upstream, blue runes pulse around a natural stone basin reflecting constellations that do not belong to any ordinary sky.',
            'When you touch the surface, fragments of your lost memory flash back: you were a cartographer mapping magic portals.'
          ],
          choices: [
            { label: 'Step into the shimmering reflection.', hint: 'Bold Leap', nextScene: 'ending_forgotten_heir' },
            { label: 'Trace the river back toward the village lantern glow.', hint: 'Safe Return', nextScene: 'ending_dawn' }
          ]
        },
        glade_sanctum: {
          heading: 'Heart of the Whispering Glade',
          location: 'Subterranean Sanctuary',
          mood: 'Triumphant',
          progress: 85,
          paragraphs: [
            'With your brass lantern shining, the cellar steps lead to a crystal grove beneath the roots. You unlock the pedestal with the Silver Key.',
            'The ancient Glade Spirit rises—not in anger, but in gratitude—and recognizes you as its chosen steward.'
          ],
          choices: [
            { label: 'Claim the Sanctuary Staff and renew the forest.', hint: 'Heroic Destiny', nextScene: 'ending_guardian' }
          ]
        },
        mist_ravine: {
          heading: 'Swallowed by Twilight Fog',
          location: 'Ravine Overlook',
          mood: 'Perilous',
          progress: 85,
          paragraphs: [
            'Thick silver mist coils around your ankles as you navigate the steep ravine without a guide.',
            'Just ahead, two faint silhouettes appear: an amber sunrise ridge and a ring of standing stones.'
          ],
          choices: [
            { label: 'Climb toward the amber sunrise ridge.', hint: 'Survival', nextScene: 'ending_dawn' },
            { label: 'Step inside the ring of standing stones.', hint: 'Mystery', nextScene: 'ending_mist' }
          ]
        },
        ending_guardian: {
          isEnding: true,
          endingId: 'guardian',
          endingType: 'Heroic Ending',
          endingTitle: 'Guardian of the Glade',
          heading: 'The Forest Remembers Its Protector',
          location: 'Heart of Silverbrook',
          mood: 'Triumphant',
          progress: 100,
          paragraphs: [
            'Emerald leaves swirl around your shoulders as the woodland accepts you as its Guardian. Both the hidden village and the ancient spirits flourish under your watch.',
            'You never did return to your old life—instead, you discovered the world you were always meant to protect.'
          ],
          endingSummary: 'By earning trust and illuminating the dark secrets of the woods, you became the legendary Guardian of the Glade.'
        },
        ending_forgotten_heir: {
          isEnding: true,
          endingId: 'heir',
          endingType: 'Arcane Ending',
          endingTitle: 'The Forgotten Heir',
          heading: 'Memories of Starlight',
          location: 'Astral Threshold',
          mood: 'Mystical',
          progress: 100,
          paragraphs: [
            'Your memories surge back in a cascade of constellations. You were never lost—you sealed your own name away years ago to protect the forest\'s portal.',
            'Reclaiming your true heritage, you step between worlds as master of the starlit thresholds.'
          ],
          endingSummary: 'You uncovered your hidden past and awakened your true role as heir to the forest\'s ancient portals.'
        },
        ending_dawn: {
          isEnding: true,
          endingId: 'dawn',
          endingType: 'Hopeful Ending',
          endingTitle: 'Wayfarer\'s Dawn',
          heading: 'First Light Beyond the Pines',
          location: 'Sunrise Ridge',
          mood: 'Peaceful',
          progress: 100,
          paragraphs: [
            'Golden dawn breaks over the treetops as you emerge onto a quiet mountain road leading home.',
            'Tucked inside your pocket is a small carved owl charm—proof that the mysterious forest was never a dream.'
          ],
          endingSummary: 'Guided by courage and kindness, you escaped the forest at sunrise with unforgettable memories.'
        },
        ending_mist: {
          isEnding: true,
          endingId: 'mist',
          endingType: 'Enigmatic Ending',
          endingTitle: 'Lost in the Mist',
          heading: 'Echoes Without Footprints',
          location: 'Standing Stones',
          mood: 'Haunting',
          progress: 100,
          paragraphs: [
            'The standing stones hum as fog wraps around you like velvet. When the mist clears, the forest looks different—older, untamed, and timeless.',
            'Somewhere in the distance, another traveler wakes at the crossroads, and your lantern waits for them.'
          ],
          endingSummary: 'Stepping unguided into the ancient stones bound you to the timeless cycle of the mist.'
        }
      }
    },

    /* ===================== 2. CROWN OF THE STARFORGED ===================== */
    {
      id: 'starforged-crown',
      title: 'Crown of the Starforged',
      category: 'Fantasy & Magic',
      difficulty: 'Advanced',
      readTime: '8 min',
      xpReward: 90,
      unlockXp: 100,
      featured: false,
      image: 'assets/starforged.svg',
      description: 'Ascend the floating spires of Aethelgard where three rival orders battle over a fallen comet crown.',
      startScene: 'start',
      scenes: {
        start: {
          heading: 'Gates of the Floating Citadel',
          location: 'Skybridge of Aethelgard',
          mood: 'Epic',
          progress: 25,
          paragraphs: [
            'Lightning arcs across the floating citadel of Aethelgard. High above, the Starforged Crown hovers above an unstable prism altar.',
            'Captain Seraphina offers you a sky-grappler, while Archmage Vael whispers of a hidden star-vault below.'
          ],
          choices: [
            {
              label: 'Accept Seraphina\'s sky-grappler and storm the upper spire.',
              hint: 'Grants Sky-Grappler',
              nextScene: 'upper_spire',
              addFlags: [{ id: 'grappler', label: '🪝 Sky-Grappler' }]
            },
            {
              label: 'Descend with Vael into the ancient Star-Vault.',
              hint: 'Grants Star Sigil',
              nextScene: 'star_vault',
              addFlags: [{ id: 'sigil', label: '✴️ Star Sigil' }]
            }
          ]
        },
        upper_spire: {
          heading: 'Shattered Prism Bridge',
          location: 'Crown Spire',
          mood: 'Intense',
          progress: 65,
          paragraphs: [
            'Wind howls across the broken marble bridge. An astral sentinel blocks the altar, demanding either strength or a celestial crest.'
          ],
          choices: [
            { label: 'Swing across with your Sky-Grappler to stabilize the prism.', hint: 'Requires Sky-Grappler', requiresFlag: 'grappler', nextScene: 'ending_sovereign' },
            { label: 'Shatter the prism pedestal to stop anyone from claiming it.', hint: 'Sacrifice', nextScene: 'ending_shattered' }
          ]
        },
        star_vault: {
          heading: 'The Resonance Chamber',
          location: 'Sub-Citadel Vault',
          mood: 'Arcane',
          progress: 65,
          paragraphs: [
            'The vault holds an untouched astral loom connected directly to the crown above. Vael urges you to siphon its energy for the Order.'
          ],
          choices: [
            { label: 'Use the Star Sigil to bridge the realm peacefully.', hint: 'Requires Star Sigil', requiresFlag: 'sigil', nextScene: 'ending_bridge' },
            { label: 'Claim the crown\'s full power for yourself.', hint: 'Ambition', nextScene: 'ending_sovereign' }
          ]
        },
        ending_sovereign: {
          isEnding: true, endingId: 'sovereign', endingType: 'Royal Ending',
          endingTitle: 'Sovereign of Starlight', heading: 'The Crown Answers',
          location: 'Aethelgard Throne', mood: 'Majestic', progress: 100,
          paragraphs: ['The Starforged Crown settles gently above your brow, calming the storm across the floating islands.'],
          endingSummary: 'You braved the upper spires and united the skies as Sovereign of Starlight.'
        },
        ending_bridge: {
          isEnding: true, endingId: 'bridge', endingType: 'Harmonious Ending',
          endingTitle: 'Keeper of the Astral Bridge', heading: 'Dawn Over the Isles',
          location: 'Astral Loom', mood: 'Serene', progress: 100,
          paragraphs: ['By weaving the Star Sigil into the loom, you anchored the floating citadel safely to the earth below.'],
          endingSummary: 'You chose harmony over conquest and healed a fractured world.'
        },
        ending_shattered: {
          isEnding: true, endingId: 'shattered', endingType: 'Defiant Ending',
          endingTitle: 'Shattered Oath', heading: 'No Tyrant Shall Rule',
          location: 'Fallen Altar', mood: 'Dramatic', progress: 100,
          paragraphs: ['The crown fractures into a thousand harmless shooting stars, ending the war forever—at the cost of magic\'s old order.'],
          endingSummary: 'You destroyed the crown so no faction could weaponize its power.'
        }
      }
    },

    /* ===================== 3. THE CLOCKWORK ALIBI ===================== */
    {
      id: 'clockwork-alibi',
      title: 'The Clockwork Alibi',
      category: 'Mystery & Detective',
      difficulty: 'Intermediate',
      readTime: '6 min',
      xpReward: 75,
      unlockXp: 0,
      featured: true,
      image: 'assets/clockwork.svg',
      description: 'London\'s Grand Clocktower stopped at 11:58 PM during a daring museum heist. Every suspect has a watertight alibi—or do they?',
      startScene: 'start',
      scenes: {
        start: {
          heading: 'Rain on Baker Street East',
          location: 'Grand Clocktower Plaza',
          mood: 'Noir',
          progress: 25,
          speaker: 'Inspector Vale',
          paragraphs: [
            'Fog coils around the brass gates of the Horology Museum. The priceless Astral Pocketwatch vanished at midnight, yet the master clock stopped two minutes early.',
            'Chief Horologist Finch swears he was locked in the bell room, while curator Clara Vance claims she never left the lobby.'
          ],
          choices: [
            {
              label: 'Inspect the stopped pendulum gear mechanism upstairs.',
              hint: 'Forensics • Grants Gear Evidence',
              nextScene: 'gear_room',
              addFlags: [{ id: 'gear_clue', label: '⚙️ Jammed Brass Pin' }]
            },
            {
              label: 'Question night watchman Higgins at the side alley.',
              hint: 'Interrogation • Grants Key',
              nextScene: 'watchman_alley',
              addFlags: [{ id: 'ledger_key', label: '🔑 Ledger Key' }]
            }
          ]
        },
        gear_room: {
          heading: 'Tampered Teeth',
          location: 'Clocktower Belfry',
          mood: 'Analytical',
          progress: 65,
          paragraphs: [
            'Lodged between the escapement teeth is a custom brass pin engraved with Finch\'s workshop mark—designed specifically to delay the chimes by twelve minutes!',
            'Suddenly footsteps echo up the spiral stairs.'
          ],
          choices: [
            { label: 'Confront Finch publicly in the museum hall with the pin.', hint: 'Requires Gear Clue', requiresFlag: 'gear_clue', nextScene: 'ending_mastermind' },
            { label: 'Slip out onto the catwalk to track the real getaway car.', hint: 'Stealth', nextScene: 'ending_coldcase' }
          ]
        },
        watchman_alley: {
          heading: 'The Midnight Ledger',
          location: 'Service Courtyard',
          mood: 'Tense',
          progress: 65,
          paragraphs: [
            'Higgins nervously hands over a small cabinet key. Inside the guardhouse ledger, someone forged Clara Vance\'s signature—using left-handed ink smudges, though Clara is right-handed.'
          ],
          choices: [
            { label: 'Use the Ledger Key to inspect the vault and reveal the twin conspiracy.', hint: 'Requires Ledger Key', requiresFlag: 'ledger_key', nextScene: 'ending_pact' },
            { label: 'Sound the Scotland Yard alarm immediately.', hint: 'Quick Arrest', nextScene: 'ending_mastermind' }
          ]
        },
        ending_mastermind: {
          isEnding: true, endingId: 'mastermind', endingType: 'Classic Detective Ending',
          endingTitle: 'The Mastermind Unmasked', heading: 'Case Closed at 12:15 AM',
          location: 'Museum Rotunda', mood: 'Sharp', progress: 100,
          paragraphs: ['Confronted with the tampered brass pin, Finch drops the velvet pouch containing the Astral Pocketwatch. The clock strikes true once more.'],
          endingSummary: 'Sharp forensic deduction exposed the tampered clock and caught the thief red-handed.'
        },
        ending_pact: {
          isEnding: true, endingId: 'pact', endingType: 'Twist Ending',
          endingTitle: 'The Secret Pact', heading: 'Two Faces Behind the Mask',
          location: 'Underground Vault', mood: 'Intriguing', progress: 100,
          paragraphs: ['Finch and Higgins staged the heist to expose an insurance fraud ring inside the museum board. You recover the watch and bring the whole syndicate to justice.'],
          endingSummary: 'Following the forged ledger revealed a deeper conspiracy beneath the museum.'
        },
        ending_coldcase: {
          isEnding: true, endingId: 'coldcase', endingType: 'Noir Ending',
          endingTitle: 'Cold Case at Midnight', heading: 'Tail-Lights in the Fog',
          location: 'Thames Embankment', mood: 'Moody', progress: 100,
          paragraphs: ['You reach the embankment just as a black sedan disappears into the river mist—leaving behind a calling card marked "Next Friday."'],
          endingSummary: 'The thief slipped into the London fog, setting up a thrilling rematch.'
        }
      }
    },

    /* ===================== 4. SHADOWS AT RAVENSCROFT MANOR ===================== */
    {
      id: 'ravenscroft-manor',
      title: 'Shadows at Ravenscroft Manor',
      category: 'Mystery & Detective',
      difficulty: 'Advanced',
      readTime: '7 min',
      xpReward: 85,
      unlockXp: 0,
      featured: false,
      image: 'assets/ravenscroft.svg',
      description: 'A stormy weekend reading of a billionaire\'s will turns into a locked-manor mystery full of secret passages.',
      startScene: 'start',
      scenes: {
        start: {
          heading: 'Thunder Over Ravenscroft',
          location: 'Grand Foyer',
          mood: 'Gothic',
          progress: 25,
          paragraphs: [
            'The oak doors slam shut as lightning splits the sky. Solicitor Ashworth announces that Lord Ravenscroft\'s true will is hidden somewhere in the manor.',
            'Three relatives stare suspiciously across the candlelit foyer.'
          ],
          choices: [
            { label: 'Search the dusty library behind the raven portrait.', hint: 'Grants Cipher Note', nextScene: 'library', addFlags: [{ id: 'cipher', label: '📜 Cipher Note' }] },
            { label: 'Investigate the glass conservatory in the storm.', hint: 'Grants Conservatory Key', nextScene: 'conservatory', addFlags: [{ id: 'glass_key', label: '🗝️ Greenhouse Key' }] }
          ]
        },
        library: {
          heading: 'The Revolving Bookcase',
          location: 'East Library',
          mood: 'Suspenseful',
          progress: 65,
          paragraphs: ['Pulling "The Raven\'s Ledger" opens a narrow spiral staircase descending toward the family crypt—or up toward the attic study.'],
          choices: [
            { label: 'Decode the Cipher Note to unlock the Attic Safe.', hint: 'Requires Cipher Note', requiresFlag: 'cipher', nextScene: 'ending_heir' },
            { label: 'Descend into the crypt with only a dying candle.', hint: 'Risky', nextScene: 'ending_trapped' }
          ]
        },
        conservatory: {
          heading: 'Ashes Among the Orchids',
          location: 'Glass Conservatory',
          mood: 'Tense',
          progress: 65,
          paragraphs: ['Someone burned a decoy will inside the terracotta brazier—yet half an embossed seal survived in the ashes!'],
          choices: [
            { label: 'Match the seal to the fireplace vault using your Greenhouse Key.', hint: 'Requires Key', requiresFlag: 'glass_key', nextScene: 'ending_ashes' },
            { label: 'Accuse Ashworth immediately in front of everyone.', hint: 'Gamble', nextScene: 'ending_trapped' }
          ]
        },
        ending_ashes: {
          isEnding: true, endingId: 'ashes', endingType: 'Justice Ending',
          endingTitle: 'Truth in the Ashes', heading: 'The Forgery Exposed',
          location: 'Manor Parlor', mood: 'Triumphant', progress: 100,
          paragraphs: ['The intact seal proves the solicitor tried to burn the real bequest. The genuine will restores the estate to the town orphanage.'],
          endingSummary: 'Sharp observation in the conservatory exposed the burned decoy and saved the inheritance.'
        },
        ending_heir: {
          isEnding: true, endingId: 'heir', endingType: 'Secret Ending',
          endingTitle: 'The Hidden Heir', heading: 'Behind the Portrait',
          location: 'Attic Safe', mood: 'Mysterious', progress: 100,
          paragraphs: ['Inside the attic safe lies a letter naming Lord Ravenscroft\'s long-lost granddaughter—the quiet groundskeeper who welcomed you at the gate.'],
          endingSummary: 'Deciphering the library cipher uncovered the rightful heir hiding in plain sight.'
        },
        ending_trapped: {
          isEnding: true, endingId: 'trapped', endingType: 'Cliffhanger Ending',
          endingTitle: 'Trapped Until Dawn', heading: 'Locked Behind Stone',
          location: 'Lower Passage', mood: 'Chilling', progress: 100,
          paragraphs: ['A counterweighted stone door seals shut behind you until morning, when rescue arrives—just as the culprit slips away in the storm.'],
          endingSummary: 'Haste triggered an ancient manor trap, leaving the mystery unresolved until morning.'
        }
      }
    },

    /* ===================== 5. ECHOES OF KEPLER-9 ===================== */
    {
      id: 'kepler-9',
      title: 'Echoes of Kepler-9',
      category: 'Science Fiction',
      difficulty: 'Intermediate',
      readTime: '6 min',
      xpReward: 75,
      unlockXp: 0,
      featured: true,
      image: 'assets/kepler.svg',
      description: 'Aboard deep-space vessel Helios, an impossible harmonic signal pulses from the icy rings of exoplanet Kepler-9.',
      startScene: 'start',
      scenes: {
        start: {
          heading: 'Orbit Insertion',
          location: 'USS Helios • Bridge',
          mood: 'Cosmic',
          progress: 25,
          speaker: 'AI Navigator ORION',
          paragraphs: [
            'Alarms chime softly across the holographic bridge. From the turquoise rings of Kepler-9 comes a repeating prime-number pulse—identical to humanity\'s old Voyager greeting.',
            'Chief Engineer Sato awaits orders: calibrate the quantum array or deploy the scout shuttle.'
          ],
          choices: [
            { label: 'Calibrate the quantum array to decode the signal.', hint: 'Science • Grants Harmonic Key', nextScene: 'array_deck', addFlags: [{ id: 'harmonic_key', label: '📡 Harmonic Key' }] },
            { label: 'Board Scout Shuttle Pod-4 toward the ring anomaly.', hint: 'Action • Grants EVA Thruster', nextScene: 'ring_anomaly', addFlags: [{ id: 'eva_pack', label: '🛸 EVA Thruster' }] }
          ]
        },
        array_deck: {
          heading: 'The Alien Lexicon',
          location: 'Telemetry Deck',
          mood: 'Awe-Inspiring',
          progress: 65,
          paragraphs: ['The signal isn\'t hostile—it\'s an invitation map pointing to a dormant crystalline Ark floating inside the rings.'],
          choices: [
            { label: 'Broadcast the Harmonic Key back in peaceful greeting.', hint: 'Requires Harmonic Key', requiresFlag: 'harmonic_key', nextScene: 'ending_contact' },
            { label: 'Override safety locks and tractor the Ark closer.', hint: 'Risky', nextScene: 'ending_ark' }
          ]
        },
        ring_anomaly: {
          heading: 'Crystal Debris Field',
          location: 'Kepler-9 Outer Ring',
          mood: 'Perilous',
          progress: 65,
          paragraphs: ['Micro-ice chimes against your canopy as an immense hexagonal monolith rotates out of the mist, opening an illuminated docking bay.'],
          choices: [
            { label: 'Dock inside carefully with your EVA Thruster.', hint: 'Requires EVA Thruster', requiresFlag: 'eva_pack', nextScene: 'ending_ark' },
            { label: 'Fly close to scan the hull without docking.', hint: 'Cautious', nextScene: 'ending_adrift' }
          ]
        },
        ending_contact: {
          isEnding: true, endingId: 'contact', endingType: 'Peaceful Ending',
          endingTitle: 'First Contact Peace', heading: 'Songs Across Light-Years',
          location: 'Helios Bridge', mood: 'Inspiring', progress: 100,
          paragraphs: ['The monolith answers with shimmering golden aurora ribbons, sharing clean fusion blueprints that transform Earth\'s future.'],
          endingSummary: 'Patience and scientific curiosity forged humanity\'s greatest peaceful first contact.'
        },
        ending_ark: {
          isEnding: true, endingId: 'ark', endingType: 'Discovery Ending',
          endingTitle: 'Awakening the Ark', heading: 'Garden Among Stars',
          location: 'Crystal Monolith Interior', mood: 'Wonder', progress: 100,
          paragraphs: ['Inside the monolith lies a living biosphere preserving thousands of extinct worlds—and it now accepts you as its caretaker.'],
          endingSummary: 'You docked with the ancient Ark and unlocked a sanctuary of lost civilizations.'
        },
        ending_adrift: {
          isEnding: true, endingId: 'adrift', endingType: 'Survival Ending',
          endingTitle: 'Adrift Beyond the Rings', heading: 'Signal Lost',
          location: 'Deep Orbit', mood: 'Tense', progress: 100,
          paragraphs: ['A gravitational pulse knocks out your short-range comms, forcing an emergency cryo-glide until Helios traces your beacon days later.'],
          endingSummary: 'You survived a brush with unknown gravity waves, returning with tantalizing sensor fragments.'
        }
      }
    },

    /* ===================== 6. NEON PROTOCOL: 2184 ===================== */
    {
      id: 'neon-2184',
      title: 'Neon Protocol: 2184',
      category: 'Science Fiction',
      difficulty: 'Advanced',
      readTime: '8 min',
      xpReward: 90,
      unlockXp: 150,
      featured: false,
      image: 'assets/neon2184.svg',
      description: 'In rain-drenched Neo-Veridia, infiltrate Aegis Spire to recover stolen neural archives before memory wipe.',
      startScene: 'start',
      scenes: {
        start: {
          heading: 'Rain on Sector 9',
          location: 'Aegis Perimeter',
          mood: 'Cyberpunk',
          progress: 25,
          paragraphs: [
            'Holographic billboards reflect off black asphalt. Aegis Corp plans to erase half a million citizens\' memories at 02:00.',
            'Your neural deck hums. Two entry vectors glow on your visor.'
          ],
          choices: [
            { label: 'Ghost through the sub-street maintenance conduits.', hint: 'Grants Root Token', nextScene: 'conduits', addFlags: [{ id: 'root_token', label: '💾 Root Token' }] },
            { label: 'Spoof an executive badge at the skybridge lobby.', hint: 'Grants Exec Pass', nextScene: 'skybridge', addFlags: [{ id: 'exec_pass', label: '🪪 Exec Pass' }] }
          ]
        },
        conduits: {
          heading: 'Laser Lattice',
          location: 'Server Sub-Level',
          mood: 'High-Stakes',
          progress: 65,
          paragraphs: ['Cooling fans roar beside the central core. You reach the memory vault terminal with 90 seconds before auto-purge.'],
          choices: [
            { label: 'Inject the Root Token to broadcast the truth citywide.', hint: 'Requires Root Token', requiresFlag: 'root_token', nextScene: 'ending_broadcast' },
            { label: 'Copy only your own file and vanish into the grid.', hint: 'Solo Exit', nextScene: 'ending_ghost' }
          ]
        },
        skybridge: {
          heading: 'Penthouse Firewall',
          location: 'Floor 108',
          mood: 'Sleek',
          progress: 65,
          paragraphs: ['Security drones sweep the glass atrium while Aegis\'s director prepares the wipe command from a panoramic desk.'],
          choices: [
            { label: 'Use the Exec Pass to divert power and lock down the spire.', hint: 'Requires Exec Pass', requiresFlag: 'exec_pass', nextScene: 'ending_broadcast' },
            { label: 'Trigger the decoy alarm and leap with a wingsuit.', hint: 'Risky', nextScene: 'ending_lockout' }
          ]
        },
        ending_broadcast: {
          isEnding: true, endingId: 'broadcast', endingType: 'Revolution Ending',
          endingTitle: 'Whistleblower Broadcast', heading: 'Every Screen Lights Up',
          location: 'Neo-Veridia Skyline', mood: 'Electric', progress: 100,
          paragraphs: ['Every billboard in Neo-Veridia flashes the leaked neural logs. Citizens flood the plazas as Aegis\'s wipe fails.'],
          endingSummary: 'You turned the city\'s own neon skyline into a beacon of truth.'
        },
        ending_ghost: {
          isEnding: true, endingId: 'ghost', endingType: 'Stealth Ending',
          endingTitle: 'Ghost of the Grid', heading: 'Untraceable',
          location: 'Underground Hub', mood: 'Cool', progress: 100,
          paragraphs: ['You slip back into the rain with the encrypted backups intact, becoming a legend whispered across hacker forums.'],
          endingSummary: 'Flawless stealth preserved the archives without leaving a single trace.'
        },
        ending_lockout: {
          isEnding: true, endingId: 'lockout', endingType: 'Escape Ending',
          endingTitle: 'System Lockout', heading: 'Barely Out Alive',
          location: 'Midtown Rooftops', mood: 'Adrenaline', progress: 100,
          paragraphs: ['Laser shutters slam behind you as your wingsuit catches the updraft—the core stays sealed, but you live to strike again.'],
          endingSummary: 'A razor-thin rooftop escape kept you free for the next operation.'
        }
      }
    },

    /* ===================== 7. THE HOLLOW LIGHTHOUSE ===================== */
    {
      id: 'hollow-lighthouse',
      title: 'The Hollow Lighthouse',
      category: 'Horror & Survival',
      difficulty: 'Intermediate',
      readTime: '6 min',
      xpReward: 80,
      unlockXp: 0,
      featured: false,
      image: 'assets/lighthouse.svg',
      description: 'After your boat wrecks on Blackreef Island, an abandoned lighthouse flashes an unnatural emerald beam in the storm.',
      startScene: 'start',
      scenes: {
        start: {
          heading: 'Washed Ashore',
          location: 'Blackreef Jagged Shore',
          mood: 'Chilling',
          progress: 25,
          paragraphs: [
            'Freezing spray lashes your face as you drag yourself onto black basalt rocks. Above the cliff, a tall lighthouse pulses with eerie emerald fire.',
            'Nearby sits a half-collapsed boathouse—and a steep stone stair winding up toward the tower.'
          ],
          choices: [
            { label: 'Search the boathouse for supplies first.', hint: 'Caution • Grants Flare Gun', nextScene: 'boathouse', addFlags: [{ id: 'flare_gun', label: '🔥 Flare Gun' }] },
            { label: 'Climb straight up the cliff stairs to the lighthouse door.', hint: 'Direct', nextScene: 'tower_base' }
          ]
        },
        boathouse: {
          heading: 'Echoes Beneath the Pier',
          location: 'Submerged Boathouse',
          mood: 'Dread',
          progress: 65,
          paragraphs: ['Inside an oilskin chest you find a brass Flare Gun and the keeper\'s final note: "Never look into the emerald lens—shatter the copper mirror."'],
          choices: [
            { label: 'Ascend to the lantern room armed with the Flare Gun.', hint: 'Requires Flare Gun', requiresFlag: 'flare_gun', nextScene: 'ending_curse' },
            { label: 'Fire a flare immediately from the cliff edge.', hint: 'Signal Coast Guard', nextScene: 'ending_rescue' }
          ]
        },
        tower_base: {
          heading: 'The Spiral Stair',
          location: 'Lighthouse Interior',
          mood: 'Oppressive',
          progress: 65,
          paragraphs: ['Saltwater drips down cold brick walls. Shadows stretch upward without casting bodies as the emerald beam hums overhead.'],
          choices: [
            { label: 'Rush to the top and pull the emergency shutter lever.', hint: 'Brave', nextScene: 'ending_rescue' },
            { label: 'Follow the whispering sound down into the sea-basement.', hint: 'Dangerous', nextScene: 'ending_tide' }
          ]
        },
        ending_curse: {
          isEnding: true, endingId: 'curse', endingType: 'Heroic Survival Ending',
          endingTitle: 'Breaker of the Curse', heading: 'Shattered Emerald Glass',
          location: 'Lantern Room', mood: 'Fierce', progress: 100,
          paragraphs: ['With one steady shot from the Flare Gun, the cursed copper mirror cracks. The emerald beam turns pure white, guiding a rescue cutter safely to shore!'],
          endingSummary: 'You heeded the keeper\'s warning, shattered the cursed mirror, and survived the night.'
        },
        ending_rescue: {
          isEnding: true, endingId: 'rescue', endingType: 'Survival Ending',
          endingTitle: 'Dawn Rescue', heading: 'Horns Through the Fog',
          location: 'Blackreef Cliff', mood: 'Relieved', progress: 100,
          paragraphs: ['At first light, a Coast Guard cutter spots your signal and lowers a rescue skiff through calmer waves.'],
          endingSummary: 'Quick thinking and steady nerves kept you alive until morning rescue arrived.'
        },
        ending_tide: {
          isEnding: true, endingId: 'tide', endingType: 'Tragic Ending',
          endingTitle: 'Swallowed by the Tide', heading: 'Beneath the Reef',
          location: 'Flooded Vault', mood: 'Haunting', progress: 100,
          paragraphs: ['The heavy iron hatch locks behind you as rising tidewater fills the chamber, leaving only the emerald light burning overhead.'],
          endingSummary: 'Curiosity lured you into the flooded depths of Blackreef.'
        }
      }
    },

    /* ===================== 8. FROSTBITE OUTPOST ===================== */
    {
      id: 'frostbite-outpost',
      title: 'Frostbite Outpost',
      category: 'Horror & Survival',
      difficulty: 'Advanced',
      readTime: '7 min',
      xpReward: 95,
      unlockXp: 200,
      featured: false,
      image: 'assets/frostbite.svg',
      description: 'An Arctic research dome loses heat during an aurora blackout while something scratches outside the airlock.',
      startScene: 'start',
      scenes: {
        start: {
          heading: 'Red Alert at -42°C',
          location: 'Arctic Station 7 • Corridor',
          mood: 'Freezing',
          progress: 25,
          paragraphs: [
            'Frost creeps across the corridor windows. Main power is dead, leaving only backup amber emergency lights.',
            'You must either restore the geothermal core or reach the outside radio mast.'
          ],
          choices: [
            { label: 'Grab an Insulated Suit and head to the Geothermal Core.', hint: 'Grants Thermal Suit', nextScene: 'core_room', addFlags: [{ id: 'thermal_suit', label: '🧥 Thermal Suit' }] },
            { label: 'Bravely step outside toward the frozen Radio Mast.', hint: 'Exposure Risk', nextScene: 'radio_mast' }
          ]
        },
        core_room: {
          heading: 'Ice in the Turbines',
          location: 'Sub-Zero Reactor',
          mood: 'Tense',
          progress: 65,
          paragraphs: ['Ice seals the pressure valve, but beside the console sits an intact ancient ice-core sample glowing faintly violet.'],
          choices: [
            { label: 'Use your Thermal Suit gloves to purge the valve and heat the base.', hint: 'Requires Thermal Suit', requiresFlag: 'thermal_suit', nextScene: 'ending_evac' },
            { label: 'Seal the dome and study the violet ice-core.', hint: 'Scientific Obsession', nextScene: 'ending_icecore' }
          ]
        },
        radio_mast: {
          heading: 'Blizzard Under the Aurora',
          location: 'North Ridge Mast',
          mood: 'Brutal',
          progress: 65,
          paragraphs: ['Gale winds howl at 70 knots. The transmission dish is iced over—only seconds left before frostbite sets in.'],
          choices: [
            { label: 'Clear the dish manually and transmit the SOS coordinates.', hint: 'Last Hope', nextScene: 'ending_evac' },
            { label: 'Turn back blindly into the whiteout.', hint: 'Disoriented', nextScene: 'ending_silence' }
          ]
        },
        ending_evac: {
          isEnding: true, endingId: 'evac', endingType: 'Survival Ending',
          endingTitle: 'Evacuation Confirmed', heading: 'Choppers on Radar',
          location: 'Helipad Beacon', mood: 'Victorious', progress: 100,
          paragraphs: ['Heat surges back through the dome just as twin rescue helicopters break through the aurora clouds.'],
          endingSummary: 'Disciplined survival instincts restored power and brought rescue in time.'
        },
        ending_icecore: {
          isEnding: true, endingId: 'icecore', endingType: 'Sci-Fi Horror Ending',
          endingTitle: 'Ice-Core Discovery', heading: 'Alive Beneath the Ice',
          location: 'Bio-Lab', mood: 'Eerie', progress: 100,
          paragraphs: ['Under the microscope, the violet sample pulses in rhythm with your heartbeat—a discovery that may outlive everyone at Station 7.'],
          endingSummary: 'You survived the freeze only to awaken something ancient inside the glacier.'
        },
        ending_silence: {
          isEnding: true, endingId: 'silence', endingType: 'Bleak Ending',
          endingTitle: 'Frozen Silence', heading: 'Lost in the Whiteout',
          location: 'Arctic Ridge', mood: 'Somber', progress: 100,
          paragraphs: ['The blizzard swallows every landmark until the station lights fade behind a wall of snow.'],
          endingSummary: 'Without shelter or thermal protection, the Arctic storm claimed the trail.'
        }
      }
    },

    /* ===================== 9. LETTERS ACROSS THE HARBOR ===================== */
    {
      id: 'harbor-letters',
      title: 'Letters Across the Harbor',
      category: 'Romance & Drama',
      difficulty: 'Beginner',
      readTime: '5 min',
      xpReward: 65,
      unlockXp: 0,
      featured: false,
      image: 'assets/harbor.svg',
      description: 'On the night of the Harbor Lantern Festival, an unsigned letter tucked inside a violin case sparks an unforgettable evening.',
      startScene: 'start',
      scenes: {
        start: {
          heading: 'An Envelope at Twilight Pier',
          location: 'Crescent Pier',
          mood: 'Romantic',
          progress: 25,
          paragraphs: [
            'Paper lanterns drift over rose-gold water. Resting on a wooden bench is a crimson envelope reading: "If you find this before nine, meet me where music meets the tide."',
            'Two spots along the bay glow in the dusk: Café Lune on the boardwalk and the sailboat dock at East Cove.'
          ],
          choices: [
            { label: 'Visit Café Lune to ask the evening violinist.', hint: 'Grants Pressed Camellia', nextScene: 'cafe_lune', addFlags: [{ id: 'camellia', label: '🌸 Pressed Camellia' }] },
            { label: 'Walk down to East Cove before the ferry departs.', hint: 'Scenic Route', nextScene: 'east_cove' }
          ]
        },
        cafe_lune: {
          heading: 'Melody by Candlelight',
          location: 'Café Lune Terrace',
          mood: 'Warm',
          progress: 65,
          paragraphs: ['Elena, the violinist, recognizes the wax seal immediately—her childhood friend Leo leaves letters like this whenever he returns from sea. She hands you a pressed camellia for luck.'],
          choices: [
            { label: 'Bring the Pressed Camellia to the lighthouse pier where Leo awaits.', hint: 'Requires Camellia', requiresFlag: 'camellia', nextScene: 'ending_lanterns' },
            { label: 'Stay and talk with Elena as the festival fireworks begin.', hint: 'New Connection', nextScene: 'ending_horizon' }
          ]
        },
        east_cove: {
          heading: 'Lanterns Over the Sailboats',
          location: 'East Cove Moorings',
          mood: 'Bittersweet',
          progress: 65,
          paragraphs: ['A young writer stands near the bow of a white sailboat, watching the last ferry pull away—holding a matching crimson envelope.'],
          choices: [
            { label: 'Step forward and return the lost letter.', hint: 'Honest Heart', nextScene: 'ending_lanterns' },
            { label: 'Let them board peacefully and keep the letter as a memory.', hint: 'Quiet Grace', nextScene: 'ending_goodbye' }
          ]
        },
        ending_lanterns: {
          isEnding: true, endingId: 'lanterns', endingType: 'Heartwarming Ending',
          endingTitle: 'Lanterns for Two', heading: 'Beneath a Thousand Lights',
          location: 'Harbor Pier', mood: 'Joyful', progress: 100,
          paragraphs: ['Laughter rises above the harbor waves as you release a glowing paper lantern together, marking the start of a story neither of you wants to end.'],
          endingSummary: 'Following the letter with kindness brought two souls together beneath the festival sky.'
        },
        ending_horizon: {
          isEnding: true, endingId: 'horizon', endingType: 'Inspiring Ending',
          endingTitle: 'A New Horizon', heading: 'Music Over the Water',
          location: 'Café Lune', mood: 'Hopeful', progress: 100,
          paragraphs: ['Sometimes the person you weren\'t looking for changes your life most. By midnight, you and Elena are planning a duet tour along the coast.'],
          endingSummary: 'An unexpected conversation at Café Lune opened an exciting new chapter.'
        },
        ending_goodbye: {
          isEnding: true, endingId: 'goodbye', endingType: 'Poetic Ending',
          endingTitle: 'Bittersweet Goodbye', heading: 'Ink & Salt Air',
          location: 'East Cove', mood: 'Wistful', progress: 100,
          paragraphs: ['The ferry lights fade into the horizon, leaving behind a quiet promise written on paper that you\'ll treasure for years.'],
          endingSummary: 'A gentle, bittersweet evening reminded you how fleeting moments shape our hearts.'
        }
      }
    },

    /* ===================== 10. THE MIDNIGHT MASQUERADE ===================== */
    {
      id: 'midnight-masquerade',
      title: 'The Midnight Masquerade',
      category: 'Romance & Drama',
      difficulty: 'Intermediate',
      readTime: '6 min',
      xpReward: 75,
      unlockXp: 0,
      featured: false,
      image: 'assets/masquerade.svg',
      description: 'Behind gilded Venetian masks, a chance waltz entangles romance with royal intrigue before the twelve chimes.',
      startScene: 'start',
      scenes: {
        start: {
          heading: 'Waltz Under Crystal Chandeliers',
          location: 'Grand Ballroom',
          mood: 'Glamorous',
          progress: 25,
          paragraphs: [
            'String quartets swell as a stranger in a silver-feathered mask presses half of a golden locket into your palm. "Wait for me on the balcony—or trust no one tonight."',
            'Across the hall, Duke Cassian beckons you toward the private gallery.'
          ],
          choices: [
            { label: 'Keep the Golden Locket and slip out to the moonlit balcony.', hint: 'Grants Half Locket', nextScene: 'balcony', addFlags: [{ id: 'locket', label: '💛 Half Locket' }] },
            { label: 'Join Duke Cassian in the velvet portrait gallery.', hint: 'Court Intrigue', nextScene: 'gallery' }
          ]
        },
        balcony: {
          heading: 'Confessions in Velvet Night',
          location: 'Rose Terrace',
          mood: 'Passionate',
          progress: 65,
          paragraphs: ['Beneath the stars, the stranger removes their mask—it\'s Crown Envoy Aria, risking exile to expose a forged treaty inside the palace.'],
          choices: [
            { label: 'Unite both halves of the locket and stand beside Aria.', hint: 'Requires Half Locket', requiresFlag: 'locket', nextScene: 'ending_vows' },
            { label: 'Help Aria slip into a waiting carriage before the guards notice.', hint: 'Daring Escape', nextScene: 'ending_departure' }
          ]
        },
        gallery: {
          heading: 'Whispered Treason',
          location: 'Portrait Gallery',
          mood: 'Dramatic',
          progress: 65,
          paragraphs: ['Cassian reveals secret documents proving the masquerade is a cover for a royal succession plot—and asks for your silence.'],
          choices: [
            { label: 'Expose the plot at the stroke of midnight.', hint: 'Honor', nextScene: 'ending_crown' },
            { label: 'Leave the palace quietly before the chimes end.', hint: 'Freedom', nextScene: 'ending_departure' }
          ]
        },
        ending_vows: {
          isEnding: true, endingId: 'vows', endingType: 'True Romance Ending',
          endingTitle: 'Vows Beneath the Chandelier', heading: 'Unmasked Hearts',
          location: 'Royal Terrace', mood: 'Radiant', progress: 100,
          paragraphs: ['Together you present the locket\'s hidden seal to the Queen, clearing Aria\'s name and beginning a partnership built on trust.'],
          endingSummary: 'Courage and devotion turned a mysterious waltz into an unforgettable alliance.'
        },
        ending_crown: {
          isEnding: true, endingId: 'crown', endingType: 'Drama Ending',
          endingTitle: 'The Crown\'s Secret', heading: 'Twelve Chimes',
          location: 'Ballroom Steps', mood: 'Grand', progress: 100,
          paragraphs: ['As midnight rings, your testimony halts the conspiracy and earns you a seat of honor at court.'],
          endingSummary: 'You stood up for truth amidst gilded deception.'
        },
        ending_departure: {
          isEnding: true, endingId: 'departure', endingType: 'Adventure Ending',
          endingTitle: 'Midnight Departure', heading: 'Carriage Beyond the Gates',
          location: 'Palace Avenue', mood: 'Thrilling', progress: 100,
          paragraphs: ['Leaving masks and politics behind, you ride into the starry countryside toward a free tomorrow.'],
          endingSummary: 'You chose freedom over palace intrigue at the stroke of midnight.'
        }
      }
    },

    /* ===================== 11. JUNIOR DEV'S FIRST LAUNCH (CODING MODE) ===================== */
    {
      id: 'junior-dev-launch',
      title: "Junior Dev's First Launch",
      category: 'Coding Adventures',
      difficulty: 'Beginner',
      readTime: '8 min',
      xpReward: 95,
      unlockXp: 0,
      featured: true,
      image: 'assets/juniordev.svg',
      description: 'Your manager asks you to build your first webpage! Pick your learning path and solve interactive HTML, CSS, JavaScript & Java quests.',
      startScene: 'start',
      scenes: {
        start: {
          heading: 'Day One at NovaTech',
          location: 'Engineering Floor • Desk 4',
          mood: 'Excited',
          progress: 20,
          speaker: 'Manager Maya',
          paragraphs: [
            'You are a junior developer. Your manager asks you to create your first webpage.',
            '"We\'re launching a hero welcome banner for our new product before 5 PM," Maya smiles. "How do you want to tackle it first?"'
          ],
          choices: [
            { label: 'Learn HTML first.', hint: 'Structure • HTML5 Challenge', nextScene: 'path_html' },
            { label: 'Start designing with CSS.', hint: 'Styling • CSS3 Challenge', nextScene: 'path_css' },
            { label: 'Jump directly into JavaScript.', hint: 'Logic • JS Challenge', nextScene: 'path_js' }
          ]
        },
        path_html: {
          heading: 'Blueprints Before Paint (HTML)',
          location: 'Semantic Foundations',
          mood: 'Focused',
          progress: 48,
          speaker: 'Mentor Alex',
          paragraphs: [
            'Smart move! HTML provides the semantic skeleton—headings, paragraphs, and buttons—so screen readers and browsers understand your page.',
            'Complete this quick HTML5 challenge to build the hero heading and action button!'
          ],
          challenge: {
            id: 'jd_html_1',
            language: 'HTML',
            title: 'Build a Semantic Hero Heading & Button',
            prompt: 'Write an <h1> tag containing "Welcome to NovaTech" and a <button> tag containing "Get Started".',
            starterCode: '<!-- Add your h1 and button below -->\n<h1></h1>\n<button></button>',
            hint: 'Make sure both tags have text inside, e.g. <h1>Welcome to NovaTech</h1> and <button>Get Started</button>.',
            explanation: '<h1> defines the main page heading for accessibility and SEO, while <button> creates a keyboard-accessible interactive trigger.',
            xp: 35,
            validate: (code) => {
              const hasH1 = /<h1[^>]*>[^<]*welcome[^<]*<\/h1>/i.test(code);
              const hasBtn = /<button[^>]*>[^<]*get\s*started[^<]*<\/button>/i.test(code);
              if (hasH1 && hasBtn) {
                return { ok: true, msg: 'Clean semantic HTML! Both your <h1> heading and <button> are structured properly.', output: 'Rendered Preview: [H1] Welcome to NovaTech | [Button] Get Started' };
              }
              return { ok: false, msg: 'Include both <h1>Welcome to NovaTech</h1> and <button>Get Started</button>.' };
            }
          },
          choices: [
            {
              label: 'Great! Now style your page with CSS.',
              hint: 'Grants HTML Badge',
              nextScene: 'path_css',
              addFlags: [{ id: 'html_ready', label: '🧱 Semantic HTML' }]
            },
            {
              label: 'Wire up backend telemetry with Java.',
              hint: 'Jump to Java API',
              nextScene: 'java_backend',
              addFlags: [{ id: 'html_ready', label: '🧱 Semantic HTML' }]
            }
          ]
        },
        path_css: {
          heading: 'Designing the Glow (CSS)',
          location: 'Design Studio',
          mood: 'Creative',
          progress: 62,
          speaker: 'Designer Priya',
          paragraphs: [
            'CSS brings life, spacing, and visual hierarchy to raw markup! Notice how styling works best when paired with clean HTML elements.',
            'Style the `.cta-btn` selector with a purple background and rounded corners.'
          ],
          challenge: {
            id: 'jd_css_1',
            language: 'CSS',
            title: 'Style a Glowing Launch Button',
            prompt: 'Inside .cta-btn { }, set background: #8b5cf6; and border-radius: 12px; (plus color: white;).',
            starterCode: '.cta-btn {\n  color: white;\n  /* Add background and border-radius */\n}',
            hint: 'Add background: #8b5cf6; (or any purple/hex color) and border-radius: 12px; inside the curly braces.',
            explanation: 'CSS rules target selectors like .cta-btn and apply visual properties such as background, color, and border-radius.',
            xp: 35,
            validate: (code) => {
              const hasSelector = /\.cta-btn\s*\{[\s\S]*\}/i.test(code);
              const hasBg = /background(-color)?\s*:\s*[^;]+;/i.test(code);
              const hasRadius = /border-radius\s*:\s*\d+px\s*;/i.test(code);
              if (hasSelector && hasBg && hasRadius) {
                return { ok: true, msg: 'Sleek styling! Your .cta-btn now has color, background, and smooth rounded corners.', output: 'CSS Applied: .cta-btn rendered with rounded corners & vibrant fill.' };
              }
              return { ok: false, msg: 'Make sure .cta-btn includes both a background property and border-radius in px.' };
            }
          },
          choices: [
            {
              label: 'Add interactive click behavior with JavaScript.',
              hint: 'Grants CSS Badge',
              nextScene: 'path_js',
              addFlags: [{ id: 'css_ready', label: '🎨 Styled UI' }]
            },
            {
              label: 'Ship the landing page straight to Design Review!',
              hint: 'Frontend Focus',
              nextScene: 'ending_designer',
              addFlags: [{ id: 'css_ready', label: '🎨 Styled UI' }]
            }
          ]
        },
        path_js: {
          heading: 'Making It Alive (JavaScript)',
          location: 'Logic Lab',
          mood: 'Energetic',
          progress: 75,
          speaker: 'Tech Lead Marcus',
          paragraphs: [
            'Jumping into JavaScript gives your webpage brains! Without HTML/CSS first, users only see console logs—so Marcus helps you connect a greeting function cleanly.',
            'Write a JavaScript function `launchGreeting(name)` that returns `"Hello, " + name + "!"`.'
          ],
          challenge: {
            id: 'jd_js_1',
            language: 'JavaScript',
            title: 'Write a Dynamic Welcome Function',
            prompt: 'Complete launchGreeting(name) so calling launchGreeting("Maya") returns "Hello, Maya!".',
            starterCode: 'function launchGreeting(name) {\n  // return greeting string\n}',
            hint: 'Use: return "Hello, " + name + "!"; or template literal `Hello, ${name}!`.',
            explanation: 'Functions package reusable logic. Returning a string lets your UI update dynamically for any user name.',
            xp: 40,
            validate: (code) => {
              try {
                const fn = new Function(`${code}; return typeof launchGreeting === 'function' ? launchGreeting('Maya') : null;`);
                const res = fn();
                if (res === 'Hello, Maya!') {
                  return { ok: true, msg: 'JavaScript test passed! launchGreeting("Maya") returned "Hello, Maya!".', output: '> launchGreeting("Maya") => "Hello, Maya!"' };
                }
                return { ok: false, msg: `Expected "Hello, Maya!" but got ${JSON.stringify(res)}.` };
              } catch (err) {
                return { ok: false, msg: `Syntax/Runtime error: ${err.message}` };
              }
            }
          },
          choices: [
            {
              label: 'Connect your frontend to the Java Launch Service!',
              hint: 'Backend Milestone • Java Challenge',
              nextScene: 'java_backend',
              addFlags: [{ id: 'js_ready', label: '⚡ Interactive JS' }]
            },
            {
              label: 'Deploy the interactive prototype right now!',
              hint: 'Rapid Ship',
              nextScene: 'ending_prototype',
              addFlags: [{ id: 'js_ready', label: '⚡ Interactive JS' }]
            }
          ]
        },
        java_backend: {
          heading: 'Final Backend Gate (Java)',
          location: 'Cloud API Server',
          mood: 'Triumphant',
          progress: 88,
          speaker: 'Backend Lead Kenji',
          paragraphs: [
            'Before Maya signs off on the launch, our Java microservice needs a startup confirmation line in `main` so monitoring knows the server is live.',
            'Complete the Java `System.out.println` statement below!'
          ],
          challenge: {
            id: 'jd_java_1',
            language: 'Java',
            title: 'Print Launch Status in Java',
            prompt: 'Inside main(), print "NovaTech Live!" using System.out.println(...);',
            starterCode: 'public class Launch {\n  public static void main(String[] args) {\n    // Print NovaTech Live!\n  }\n}',
            hint: 'Write: System.out.println("NovaTech Live!"); (remember double quotes and semicolon!).',
            explanation: 'In Java, every program starts in main(String[] args), and System.out.println(...) outputs a line to standard console.',
            xp: 40,
            validate: (code) => {
              const match = code.match(/System\.out\.println\s*\(\s*"([^"]*)"\s*\)\s*;/);
              if (match && /novatech\s*live/i.test(match[1])) {
                return { ok: true, msg: 'Java compiled & executed cleanly! Production health check passed.', output: `javac Launch.java && java Launch\n${match[1]}` };
              }
              return { ok: false, msg: 'Use System.out.println("NovaTech Live!"); with double quotes and a trailing semicolon.' };
            }
          },
          choices: [
            { label: 'Push to Production and Celebrate Launch!', hint: 'Full-Stack Victory', nextScene: 'ending_fullstack' }
          ]
        },
        ending_fullstack: {
          isEnding: true, endingId: 'fullstack', endingType: 'Master Ending',
          endingTitle: 'Full-Stack Rising Star', heading: 'Shipped Across Frontend & Backend!',
          location: 'NovaTech Launch Party', mood: 'Triumphant', progress: 100,
          paragraphs: ['Maya beams as the webpage goes live—accessible, beautifully styled, interactive, and backed by clean Java logs!'],
          endingSummary: 'You bridged frontend web foundations and Java backend readiness for a flawless launch.'
        },
        ending_designer: {
          isEnding: true, endingId: 'designer', endingType: 'Creative Ending',
          endingTitle: 'Frontend Design Wizard', heading: 'Pixel-Perfect Approval',
          location: 'Design Studio', mood: 'Inspired', progress: 100,
          paragraphs: ['Your glowing CSS buttons win unanimous praise from the design team, earning you lead styling ownership for v2!'],
          endingSummary: 'Your eye for CSS craftsmanship made NovaTech\'s first launch unforgettable.'
        },
        ending_prototype: {
          isEnding: true, endingId: 'prototype', endingType: 'Agile Ending',
          endingTitle: 'Rapid Prototype Shipper', heading: 'Live Before 5 PM!',
          location: 'Engineering Floor', mood: 'Excited', progress: 100,
          paragraphs: ['Your JavaScript prototype ships ahead of deadline—and tomorrow you\'ll polish the HTML & CSS layers with the team!'],
          endingSummary: 'Fast JavaScript iteration got an interactive demo into users\' hands on day one.'
        }
      }
    },

    /* ===================== 12. BUG HUNT IN PRODUCTION ===================== */
    {
      id: 'bug-hunt-prod',
      title: 'Bug Hunt in Production',
      category: 'Coding Adventures',
      difficulty: 'Intermediate',
      readTime: '8 min',
      xpReward: 95,
      unlockXp: 0,
      featured: false,
      image: 'assets/bughunt.svg',
      description: 'At 2:00 AM, alerts flash red! Track down and fix broken HTML, CSS, JavaScript, and Java code to rescue the live store.',
      startScene: 'start',
      scenes: {
        start: {
          heading: '2:00 AM Pager Alert',
          location: 'Incident War Room',
          mood: 'Urgent',
          progress: 25,
          speaker: 'On-Call Bot',
          paragraphs: [
            'Checkout conversions just dropped to zero! Logs show two simultaneous symptoms: a JavaScript total-price calculation returning NaN, and a Java discount validator throwing an error.',
            'Where do you dive in first?'
          ],
          choices: [
            { label: 'Debug the JavaScript cart total calculation first.', hint: 'JS Bugfix', nextScene: 'js_bug' },
            { label: 'Inspect the Java backend discount validator first.', hint: 'Java Bugfix', nextScene: 'java_bug' }
          ]
        },
        js_bug: {
          heading: 'The NaN Cart Mystery (JavaScript)',
          location: 'Frontend Debugger',
          mood: 'Focused',
          progress: 60,
          paragraphs: ['Aha! Someone passed string prices or forgot to add tax properly. Fix `calcTotal(price, qty)` so it returns `price * qty`.'],
          challenge: {
            id: 'bh_js_1',
            language: 'JavaScript',
            title: 'Fix Cart Total Multiplication',
            prompt: 'Fix calcTotal(price, qty) so calcTotal(25, 3) returns 75.',
            starterCode: 'function calcTotal(price, qty) {\n  return price + qty; // BUG: adding instead of multiplying!\n}',
            hint: 'Replace + with * so it returns price * qty;',
            explanation: 'Using * multiplies numeric values instead of adding or concatenating them.',
            xp: 40,
            validate: (code) => {
              try {
                const fn = new Function(`${code}; return calcTotal(25, 3);`);
                const res = fn();
                if (res === 75) {
                  return { ok: true, msg: 'Bug squashed! calcTotal(25, 3) now returns 75.', output: '> calcTotal(25, 3) => 75' };
                }
                return { ok: false, msg: `Expected 75, got ${res}.` };
              } catch (e) {
                return { ok: false, msg: e.message };
              }
            }
          },
          choices: [
            { label: 'Verify the checkout HTML accessibility alert.', hint: 'Grants JS Fix', nextScene: 'html_fix', addFlags: [{ id: 'js_patched', label: '🔧 JS Patched' }] },
            { label: 'Jump straight to patching the Java backend too.', hint: 'Grants JS Fix', nextScene: 'java_bug', addFlags: [{ id: 'js_patched', label: '🔧 JS Patched' }] }
          ]
        },
        java_bug: {
          heading: 'Null Safety in Java',
          location: 'Backend Stacktrace',
          mood: 'Analytical',
          progress: 65,
          paragraphs: ['The Java coupon check fails when `discount` isn\'t returning an integer percentage. Fix the return statement in `getDiscount()`.'],
          challenge: {
            id: 'bh_java_1',
            language: 'Java',
            title: 'Fix Java Method Return Type',
            prompt: 'Complete getDiscount() so it returns the integer 20.',
            starterCode: 'public class Promo {\n  public static int getDiscount() {\n    // Return 20\n  }\n}',
            hint: 'Write: return 20;',
            explanation: 'A Java method declared with `int` must return an integer value using the `return` keyword.',
            xp: 40,
            validate: (code) => {
              if (/int\s+getDiscount\s*\(\s*\)\s*\{[\s\S]*return\s+20\s*;[\s\S]*\}/.test(code)) {
                return { ok: true, msg: 'Java service compiled and returned discount 20% cleanly!', output: '> Promo.getDiscount() => 20' };
              }
              return { ok: false, msg: 'Make sure getDiscount() contains `return 20;`.' };
            }
          },
          choices: [
            { label: 'Verify the checkout button visibility with CSS!', hint: 'Grants Java Fix', nextScene: 'css_fix', addFlags: [{ id: 'java_patched', label: '☕ Java Patched' }] },
            { label: 'Deploy your hotfix immediately!', hint: 'Fast Recovery', nextScene: 'ending_hotfix' }
          ]
        },
        html_fix: {
          heading: 'Missing Form Label (HTML)',
          location: 'Checkout Markup',
          mood: 'Steady',
          progress: 85,
          paragraphs: ['Users on mobile couldn\'t see the email field properly. Add an `<input type="email" />` inside the form!'],
          challenge: {
            id: 'bh_html_1',
            language: 'HTML',
            title: 'Restore the Checkout Email Input',
            prompt: 'Add an <input type="email" placeholder="you@example.com"> tag.',
            starterCode: '<form>\n  <!-- Add email input here -->\n</form>',
            hint: 'Write <input type="email" placeholder="you@example.com">',
            explanation: 'Using type="email" gives mobile keyboards an @ key and triggers built-in browser email validation.',
            xp: 35,
            validate: (code) => {
              if (/<input[^>]*type=["']email["'][^>]*>/i.test(code)) {
                return { ok: true, msg: 'Checkout email field restored with native validation!', output: 'Rendered: [Email Input Box]' };
              }
              return { ok: false, msg: 'Include <input type="email"> inside the form.' };
            }
          },
          choices: [
            { label: 'Ship the complete fix to Production!', hint: 'Zero-Downtime', nextScene: 'ending_zero' }
          ]
        },
        css_fix: {
          heading: 'The Invisible Button (CSS)',
          location: 'Stylesheet Audit',
          mood: 'Sharp',
          progress: 85,
          paragraphs: ['Someone accidentally left `display: none;` on `.pay-btn`! Change it to `display: inline-block;` so customers can pay.'],
          challenge: {
            id: 'bh_css_1',
            language: 'CSS',
            title: 'Restore Hidden Pay Button',
            prompt: 'Change .pay-btn so display is inline-block (or flex).',
            starterCode: '.pay-btn {\n  display: none;\n}',
            hint: 'Replace `none` with `inline-block` or `flex`.',
            explanation: 'display: none removes an element from layout; inline-block or flex makes it visible and clickable again.',
            xp: 35,
            validate: (code) => {
              if (/\.pay-btn\s*\{[\s\S]*display\s*:\s*(inline-block|block|flex)\s*;[\s\S]*\}/i.test(code)) {
                return { ok: true, msg: 'The Pay Button is visible again! Orders are flowing.', output: 'CSS Applied: .pay-btn is now visible.' };
              }
              return { ok: false, msg: 'Set `display: inline-block;` (or flex/block) inside `.pay-btn`.' };
            }
          },
          choices: [
            { label: 'Close the incident and write the postmortem!', hint: 'Legend', nextScene: 'ending_postmortem' }
          ]
        },
        ending_zero: {
          isEnding: true, endingId: 'zero', endingType: 'Gold Ending',
          endingTitle: 'Zero-Downtime Hero', heading: 'Metrics Green Across the Board',
          location: 'War Room', mood: 'Victorious', progress: 100,
          paragraphs: ['Checkout conversions roar back above 100% of normal traffic before 2:30 AM. The engineering director sends a glowing thank-you!'],
          endingSummary: 'You tracked down both logic and markup bugs cleanly without breaking production.'
        },
        ending_hotfix: {
          isEnding: true, endingId: 'hotfix', endingType: 'Rapid Ending',
          endingTitle: 'Hotfix Architect', heading: 'Backend Stabilized',
          location: 'Server Console', mood: 'Relieved', progress: 100,
          paragraphs: ['Your Java hotfix stops the error storm immediately, giving the daytime team clean logs to refine tomorrow.'],
          endingSummary: 'Decisive Java debugging halted the outage in record time.'
        },
        ending_postmortem: {
          isEnding: true, endingId: 'postmortem', endingType: 'Mentor Ending',
          endingTitle: 'Postmortem Legend', heading: 'Preventing Future Bugs',
          location: 'Engineering Wiki', mood: 'Wise', progress: 100,
          paragraphs: ['Your clear root-cause writeup and CSS fix become the team\'s textbook example of calm incident response.'],
          endingSummary: 'Fixing both backend Java and CSS visibility earned legendary team respect.'
        }
      }
    }
  ];

  /* ------------------------------------------------------------------------
     3. STATE MANAGEMENT & LOCALSTORAGE
     ------------------------------------------------------------------------ */
  const defaultState = () => ({
    playerName: 'Adventurer',
    avatar: '🧙',
    theme: 'dark',
    xp: 0,
    discoveredEndings: {}, // { storyId: ['ending1', ...] }
    badges: [],
    activeRuns: {}, // { storyId: { currentScene, flags, history, log } }
    history: [], // [{ storyTitle, endingTitle, category, xp, date }]
    solvedChallenges: [],
    solvedLanguages: [],
    dailyCompletedDate: ''
  });

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return { ...defaultState(), ...JSON.parse(raw) };
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues safely
    }
  }

  /* ------------------------------------------------------------------------
     4. LEVEL, DAILY CHALLENGE & GAMIFICATION HELPERS
     ------------------------------------------------------------------------ */
  function getLevelInfo(xp) {
    const levels = [
      { level: 1, title: 'Novice Wanderer', min: 0, next: 100 },
      { level: 2, title: 'Story Seeker', min: 100, next: 220 },
      { level: 3, title: 'Lore Weaver', min: 220, next: 380 },
      { level: 4, title: 'Master Chronicler', min: 380, next: 580 },
      { level: 5, title: 'Mythic Architect', min: 580, next: 850 }
    ];
    let current = levels[0];
    for (const lvl of levels) {
      if (xp >= lvl.min) current = lvl;
    }
    const span = Math.max(1, current.next - current.min);
    const pct = Math.min(100, Math.round(((xp - current.min) / span) * 100));
    return { ...current, pct };
  }

  function getTodayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function getDailyChallenge() {
    const quests = [
      { title: 'Explore the Whispering Woods', desc: 'Complete any ending in "The Mysterious Forest".', targetType: 'story', targetId: 'mysterious-forest', reward: 75 },
      { title: 'Solve a Mystery Case', desc: 'Reach an ending in any Mystery & Detective story.', targetType: 'category', targetId: 'Mystery & Detective', reward: 75 },
      { title: 'Code Under Pressure', desc: 'Complete a Coding Adventures story.', targetType: 'category', targetId: 'Coding Adventures', reward: 75 },
      { title: 'Cosmic Explorer', desc: 'Finish an adventure in Science Fiction or Fantasy.', targetType: 'category', targetId: 'Science Fiction', reward: 75 }
    ];
    const dayNum = new Date().getDate();
    return quests[dayNum % quests.length];
  }

  function countTotalEndings(story) {
    return Object.values(story.scenes).filter(s => s.isEnding).length;
  }

  function getAllPlatformEndingsCount() {
    return STORIES.reduce((sum, s) => sum + countTotalEndings(s), 0);
  }

  function getDiscoveredCount() {
    return Object.values(state.discoveredEndings).reduce((sum, arr) => sum + arr.length, 0);
  }

  function isStoryUnlocked(story) {
    return state.xp >= (story.unlockXp || 0);
  }

  function awardXP(amount, reason) {
    const prevUnlockCount = STORIES.filter(isStoryUnlocked).length;
    state.xp += amount;
    saveState();
    showToast(`+${amount} XP — ${reason}`);
    const newUnlockCount = STORIES.filter(isStoryUnlocked).length;
    if (newUnlockCount > prevUnlockCount) {
      const unlocked = STORIES.filter(isStoryUnlocked).slice(-1)[0];
      showToast(`🔓 New Story Unlocked: ${unlocked.title}!`);
    }
    updateHUD();
  }

  function grantBadge(badgeId) {
    if (state.badges.includes(badgeId)) return;
    const badge = BADGES.find(b => b.id === badgeId);
    if (!badge) return;
    state.badges.push(badgeId);
    saveState();
    showToast(`🏅 Achievement Unlocked: ${badge.icon} ${badge.name}!`);
  }

  function evaluateBadges(completedStory) {
    const totalEndingsFound = getDiscoveredCount();
    if (totalEndingsFound >= 1) grantBadge('first_adventure');
    if (totalEndingsFound >= 5) grantBadge('master_explorer');

    if (completedStory) {
      if (completedStory.category === 'Mystery & Detective') grantBadge('mystery_solver');
      if (completedStory.category === 'Horror & Survival') grantBadge('ultimate_survivor');
      if (completedStory.category === 'Fantasy & Magic' || completedStory.category === 'Science Fiction') grantBadge('starlight_dreamer');
      if (completedStory.category === 'Romance & Drama') grantBadge('heart_of_gold');

      const found = (state.discoveredEndings[completedStory.id] || []).length;
      if (found >= countTotalEndings(completedStory)) {
        grantBadge('completionist');
      }

      // Check daily quest completion
      const today = getTodayKey();
      if (state.dailyCompletedDate !== today) {
        const dq = getDailyChallenge();
        const hit = (dq.targetType === 'story' && dq.targetId === completedStory.id) ||
                    (dq.targetType === 'category' && dq.targetId === completedStory.category);
        if (hit) {
          state.dailyCompletedDate = today;
          grantBadge('daily_challenger');
          awardXP(dq.reward, 'Daily Challenge Complete');
        }
      }
    }

    if (state.solvedChallenges.length >= 1) grantBadge('code_artisan');
    if (['HTML', 'CSS', 'JavaScript', 'Java'].every(l => state.solvedLanguages.includes(l))) {
      grantBadge('polyglot_dev');
    }
    saveState();
  }

  function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = '0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 3600);
  }

  /* ------------------------------------------------------------------------
     5. NAVIGATION & THEME
     ------------------------------------------------------------------------ */
  let currentView = 'home';
  let exploreCategory = 'All';
  let activeStoryId = null;

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    state.theme = theme;
    saveState();
  }

  function switchView(viewName) {
    currentView = viewName;
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.add('active');

    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.toggle('active', link.dataset.nav === viewName);
    });

    // Close mobile menu
    document.getElementById('nav-links').classList.remove('open');
    document.getElementById('mobile-menu-btn').setAttribute('aria-expanded', 'false');

    if (viewName === 'home') renderHome();
    if (viewName === 'explore') renderExplore();
    if (viewName === 'progress') renderProgressDashboard();

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateHUD() {
    const info = getLevelInfo(state.xp);
    document.getElementById('hud-level').textContent = `Lvl ${info.level}`;
    document.getElementById('hud-xp').textContent = `${state.xp} XP`;
  }

  /* ------------------------------------------------------------------------
     6. RENDER HOME & EXPLORE VIEWS
     ------------------------------------------------------------------------ */
  function createStoryCard(story) {
    const unlocked = isStoryUnlocked(story);
    const totalEnds = countTotalEndings(story);
    const foundEnds = (state.discoveredEndings[story.id] || []).length;
    const hasActiveRun = Boolean(state.activeRuns[story.id]);

    const card = document.createElement('article');
    card.className = `story-card${unlocked ? '' : ' is-locked'}`;
    card.innerHTML = `
      <div class="story-card-media">
        <img src="${story.image}" alt="${story.title} illustration" loading="lazy" />
        <span class="card-cat-badge">${story.category}</span>
        <span class="card-diff-badge diff-${story.difficulty}">${story.difficulty}</span>
        ${unlocked ? '' : `<div class="lock-overlay"><span>🔒 Unlocks at ${story.unlockXp} XP</span><small>You have ${state.xp} XP</small></div>`}
      </div>
      <div class="story-card-body">
        <h3 class="story-card-title">${story.title}</h3>
        <p class="story-card-desc">${story.description}</p>
        <div class="story-card-meta">
          <span>⏱️ ${story.readTime}</span>
          <span>🎭 ${foundEnds}/${totalEnds} Endings</span>
          <span>⭐ +${story.xpReward} XP</span>
        </div>
        <div class="story-card-actions">
          ${unlocked
            ? `<button class="btn btn-primary btn-sm play-story-btn" type="button" data-story="${story.id}">${hasActiveRun ? 'Resume Adventure' : 'Play Story →'}</button>`
            : `<button class="btn btn-ghost btn-sm" type="button" disabled>Need ${story.unlockXp - state.xp} more XP</button>`}
        </div>
      </div>
    `;

    const playBtn = card.querySelector('.play-story-btn');
    if (playBtn) {
      playBtn.addEventListener('click', () => startStory(story.id, false));
    }
    return card;
  }

  function renderHome() {
    document.getElementById('stat-total-stories').textContent = STORIES.length;
    document.getElementById('stat-total-endings').textContent = getAllPlatformEndingsCount();

    // Daily challenge banner
    const dq = getDailyChallenge();
    const completedToday = state.dailyCompletedDate === getTodayKey();
    document.getElementById('daily-title').textContent = dq.title;
    document.getElementById('daily-desc').textContent = dq.desc;
    document.getElementById('daily-reward').textContent = completedToday ? '✅ Completed Today!' : `+${dq.reward} XP Bonus`;
    const dailyBtn = document.getElementById('daily-action-btn');
    dailyBtn.textContent = completedToday ? 'Play Again' : 'Accept Challenge →';
    dailyBtn.onclick = () => {
      if (dq.targetType === 'story') {
        startStory(dq.targetId, false);
      } else {
        exploreCategory = dq.targetId;
        switchView('explore');
      }
    };

    // Featured stories
    const featuredGrid = document.getElementById('featured-story-grid');
    featuredGrid.innerHTML = '';
    STORIES.filter(s => s.featured).slice(0, 6).forEach(s => {
      featuredGrid.appendChild(createStoryCard(s));
    });

    // Categories
    const catGrid = document.getElementById('home-category-grid');
    catGrid.innerHTML = '';
    CATEGORIES.forEach(cat => {
      const count = STORIES.filter(s => s.category === cat.id).length;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'category-card';
      btn.innerHTML = `
        <span class="category-icon" aria-hidden="true">${cat.icon}</span>
        <h3>${cat.id}</h3>
        <p>${cat.desc}</p>
        <span class="category-count">${count} Interactive Stories →</span>
      `;
      btn.addEventListener('click', () => {
        exploreCategory = cat.id;
        switchView('explore');
      });
      catGrid.appendChild(btn);
    });
  }

  function renderExplore() {
    const tabsWrap = document.getElementById('explore-category-tabs');
    tabsWrap.innerHTML = '';
    const tabList = ['All', ...CATEGORIES.map(c => c.id)];
    tabList.forEach(cat => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `cat-tab${exploreCategory === cat ? ' active' : ''}`;
      btn.textContent = cat;
      btn.addEventListener('click', () => {
        exploreCategory = cat;
        renderExplore();
      });
      tabsWrap.appendChild(btn);
    });

    const query = document.getElementById('story-search').value.trim().toLowerCase();
    const diffFilter = document.getElementById('difficulty-filter').value;
    const statusFilter = document.getElementById('status-filter').value;

    const filtered = STORIES.filter(story => {
      if (exploreCategory !== 'All' && story.category !== exploreCategory) return false;
      if (diffFilter !== 'All' && diffFilter !== 'all' && story.difficulty !== diffFilter) return false;
      if (statusFilter === 'unlocked' && !isStoryUnlocked(story)) return false;
      if (statusFilter === 'completed' && (state.discoveredEndings[story.id] || []).length === 0) return false;
      if (query) {
        const hay = `${story.title} ${story.description} ${story.category}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    document.getElementById('explore-summary').textContent = `Showing ${filtered.length} of ${STORIES.length} Adventures`;

    const grid = document.getElementById('explore-story-grid');
    grid.innerHTML = '';
    if (filtered.length === 0) {
      grid.innerHTML = '<div class="empty-state">No stories match your current filters. Try clearing your search!</div>';
      return;
    }
    filtered.forEach(s => grid.appendChild(createStoryCard(s)));
  }

  /* ------------------------------------------------------------------------
     7. INTERACTIVE BRANCHING STORY ENGINE
     ------------------------------------------------------------------------ */
  function startStory(storyId, restart = false, initialChoiceId = null) {
    const story = STORIES.find(s => s.id === storyId);
    if (!story) return;
    if (!isStoryUnlocked(story)) {
      showToast(`🔒 Unlock "${story.title}" at ${story.unlockXp} XP!`);
      return;
    }

    activeStoryId = storyId;

    if (restart || !state.activeRuns[storyId]) {
      const firstScene = story.scenes[story.startScene];
      state.activeRuns[storyId] = {
        currentScene: story.startScene,
        flags: [],
        history: [],
        log: [{ heading: firstScene.heading, choice: 'Started Adventure' }],
        recordedEndingForRun: false
      };
      saveState();
    }

    switchView('reader');
    renderCurrentScene();

    // Optional instant choice from homepage preview card
    if (initialChoiceId) {
      const run = state.activeRuns[storyId];
      const scene = story.scenes[run.currentScene];
      const match = (scene.choices || []).find(c => c.nextScene === initialChoiceId);
      if (match) selectChoice(match);
    }
  }

  function hasFlag(run, flagId) {
    return run.flags.some(f => f.id === flagId);
  }

  function renderCurrentScene() {
    const story = STORIES.find(s => s.id === activeStoryId);
    const run = state.activeRuns[activeStoryId];
    if (!story || !run) return;

    const scene = story.scenes[run.currentScene];
    if (!scene) return;

    // Header & visual
    document.getElementById('reader-category').textContent = story.category;
    document.getElementById('reader-story-title').textContent = story.title;
    document.getElementById('reader-step-indicator').textContent = `Step ${run.log.length}`;
    document.getElementById('reader-back-btn').disabled = run.history.length === 0;

    const imgEl = document.getElementById('scene-image');
    imgEl.src = story.image;
    imgEl.alt = `${story.title} – ${scene.heading}`;

    document.getElementById('scene-location').textContent = `📍 ${scene.location}`;
    document.getElementById('scene-mood').textContent = `✨ ${scene.mood}`;
    document.getElementById('scene-progress-fill').style.width = `${scene.progress || 50}%`;

    // Flags / Consequences bar
    const flagBar = document.getElementById('consequence-bar');
    flagBar.innerHTML = run.flags.map(f => `<span class="flag-pill">${f.label}</span>`).join('');

    // Speaker & Narrative
    const speakerEl = document.getElementById('scene-speaker');
    if (scene.speaker) {
      speakerEl.hidden = false;
      speakerEl.textContent = scene.speaker;
    } else {
      speakerEl.hidden = true;
    }

    document.getElementById('scene-heading').textContent = scene.heading;
    const textEl = document.getElementById('scene-text');
    textEl.innerHTML = scene.paragraphs.map(p => `<p>${p}</p>`).join('');

    // Re-trigger gentle scene fade animation
    const stageBody = document.querySelector('.scene-body');
    stageBody.style.animation = 'none';
    void stageBody.offsetWidth;
    stageBody.style.animation = 'sceneFade 0.35s ease';

    const noticeEl = document.getElementById('consequence-notice');
    if (run.lastConsequence) {
      noticeEl.hidden = false;
      noticeEl.textContent = run.lastConsequence;
    } else {
      noticeEl.hidden = true;
    }

    // Coding Challenge panel
    renderCodingChallenge(scene);

    // Choices vs Ending
    const choicesBox = document.getElementById('choices-container');
    const endingPanel = document.getElementById('ending-panel');
    choicesBox.innerHTML = '';

    if (scene.isEnding) {
      endingPanel.hidden = false;
      handleEndingReached(story, run, scene);
    } else {
      endingPanel.hidden = true;
      (scene.choices || []).forEach((choice, idx) => {
        const lockedByFlag = choice.requiresFlag && !hasFlag(run, choice.requiresFlag);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `choice-btn${lockedByFlag ? ' choice-locked' : ''}`;
        btn.disabled = Boolean(lockedByFlag);
        btn.innerHTML = `
          <span class="choice-left">
            <span class="choice-key">${idx + 1}</span>
            <span class="choice-label">${choice.label}</span>
          </span>
          <span class="choice-hint-tag">${lockedByFlag ? '🔒 ' : ''}${choice.hint || 'Continue'}</span>
        `;
        if (!lockedByFlag) {
          btn.addEventListener('click', () => selectChoice(choice));
        }
        choicesBox.appendChild(btn);
      });
    }

    // Journey Log
    const logList = document.getElementById('story-log-list');
    logList.innerHTML = run.log.map(entry =>
      `<li><strong>${entry.heading}</strong><span>${entry.choice}</span></li>`
    ).join('');
  }

  function selectChoice(choice) {
    const story = STORIES.find(s => s.id === activeStoryId);
    const run = state.activeRuns[activeStoryId];
    if (!story || !run) return;

    // Save snapshot for Back button
    run.history.push({
      currentScene: run.currentScene,
      flags: JSON.parse(JSON.stringify(run.flags)),
      logLength: run.log.length,
      lastConsequence: run.lastConsequence || ''
    });

    // Apply flag consequences
    let addedLabels = [];
    if (Array.isArray(choice.addFlags)) {
      choice.addFlags.forEach(flag => {
        if (!hasFlag(run, flag.id)) {
          run.flags.push(flag);
          addedLabels.push(flag.label);
        }
      });
    }

    run.lastConsequence = addedLabels.length > 0
      ? `Choice Consequence: Acquired ${addedLabels.join(', ')}`
      : '';

    run.currentScene = choice.nextScene;
    const nextSceneObj = story.scenes[choice.nextScene];
    run.log.push({
      heading: nextSceneObj ? nextSceneObj.heading : 'Next Scene',
      choice: `Chose: "${choice.label}"`
    });
    run.recordedEndingForRun = false;

    saveState();
    renderCurrentScene();
  }

  function goBackOneChoice() {
    const run = state.activeRuns[activeStoryId];
    if (!run || run.history.length === 0) return;

    const prev = run.history.pop();
    run.currentScene = prev.currentScene;
    run.flags = prev.flags;
    run.log = run.log.slice(0, prev.logLength);
    run.lastConsequence = prev.lastConsequence;
    run.recordedEndingForRun = false;

    saveState();
    renderCurrentScene();
  }

  function handleEndingReached(story, run, scene) {
    if (!state.discoveredEndings[story.id]) {
      state.discoveredEndings[story.id] = [];
    }

    let earnedThisRun = 0;
    const isNewEnding = !state.discoveredEndings[story.id].includes(scene.endingId);

    if (!run.recordedEndingForRun) {
      run.recordedEndingForRun = true;
      if (isNewEnding) {
        state.discoveredEndings[story.id].push(scene.endingId);
        earnedThisRun = story.xpReward;
      } else {
        earnedThisRun = Math.round(story.xpReward * 0.35);
      }

      state.history.unshift({
        storyId: story.id,
        storyTitle: story.title,
        category: story.category,
        endingTitle: scene.endingTitle,
        xp: earnedThisRun,
        date: new Date().toLocaleDateString()
      });
      if (state.history.length > 25) state.history.pop();

      awardXP(earnedThisRun, isNewEnding ? `New Ending: ${scene.endingTitle}` : `Replayed: ${story.title}`);
      evaluateBadges(story);
      saveState();
    }

    const totalEnds = countTotalEndings(story);
    const foundEnds = state.discoveredEndings[story.id].length;
    const pct = Math.round((foundEnds / totalEnds) * 100);

    document.getElementById('ending-ribbon').textContent = scene.endingType || 'Story Complete';
    document.getElementById('ending-title').textContent = scene.endingTitle;
    document.getElementById('ending-summary').textContent = scene.endingSummary;
    document.getElementById('ending-xp').textContent = earnedThisRun > 0 ? `+${earnedThisRun} XP` : `+${story.xpReward} XP`;
    document.getElementById('ending-count').textContent = `${foundEnds} / ${totalEnds}`;
    document.getElementById('ending-percent').textContent = `${pct}%`;
  }

  /* ------------------------------------------------------------------------
     8. CODING CHALLENGE WIDGET (HTML, CSS, JS, JAVA)
     ------------------------------------------------------------------------ */
  function renderCodingChallenge(scene) {
    const box = document.getElementById('coding-challenge-box');
    const feedback = document.getElementById('challenge-feedback');
    const outputWrap = document.getElementById('challenge-output-wrap');
    const hintBox = document.getElementById('challenge-hint');

    if (!scene.challenge) {
      box.hidden = true;
      return;
    }

    const ch = scene.challenge;
    box.hidden = false;
    feedback.hidden = true;
    outputWrap.hidden = true;
    hintBox.hidden = true;

    document.getElementById('challenge-lang').textContent = ch.language;
    document.getElementById('challenge-title').textContent = ch.title;
    document.getElementById('challenge-xp').textContent = state.solvedChallenges.includes(ch.id)
      ? '✅ Solved'
      : `+${ch.xp} XP`;
    document.getElementById('challenge-prompt').textContent = ch.prompt;

    const editor = document.getElementById('challenge-code-input');
    editor.value = ch.starterCode;

    document.getElementById('challenge-hint-btn').onclick = () => {
      hintBox.hidden = !hintBox.hidden;
      hintBox.textContent = `💡 Hint: ${ch.hint}`;
    };

    document.getElementById('challenge-reset-btn').onclick = () => {
      editor.value = ch.starterCode;
      feedback.hidden = true;
      outputWrap.hidden = true;
    };

    document.getElementById('challenge-run-btn').onclick = () => {
      const result = ch.validate(editor.value);
      feedback.hidden = false;
      feedback.className = `challenge-feedback ${result.ok ? 'success' : 'error'}`;
      feedback.innerHTML = `<strong>${result.ok ? '✅ Success!' : '❌ Try Again:'}</strong> ${result.msg}<br><small>${ch.explanation}</small>`;

      if (result.output) {
        outputWrap.hidden = false;
        document.getElementById('challenge-output').textContent = result.output;
      } else {
        outputWrap.hidden = true;
      }

      if (result.ok) {
        if (!state.solvedChallenges.includes(ch.id)) {
          state.solvedChallenges.push(ch.id);
          if (!state.solvedLanguages.includes(ch.language)) {
            state.solvedLanguages.push(ch.language);
          }
          awardXP(ch.xp, `${ch.language} Challenge Solved`);
          evaluateBadges(null);
          document.getElementById('challenge-xp').textContent = '✅ Solved';
        }
      }
    };
  }

  /* ------------------------------------------------------------------------
     9. MY PROGRESS DASHBOARD & LEADERBOARD
     ------------------------------------------------------------------------ */
  function renderProgressDashboard() {
    const lvl = getLevelInfo(state.xp);
    const totalPlatformEndings = getAllPlatformEndingsCount();
    const foundEndings = getDiscoveredCount();
    const overallPct = Math.round((foundEndings / totalPlatformEndings) * 100);

    document.getElementById('avatar-cycle-btn').textContent = state.avatar;
    document.getElementById('player-name-input').value = state.playerName;
    document.getElementById('profile-level-badge').textContent = `Level ${lvl.level} • ${lvl.title}`;
    document.getElementById('profile-xp-text').textContent = `${state.xp} XP`;
    document.getElementById('profile-next-xp').textContent = `Next Level: ${lvl.next} XP`;
    document.getElementById('profile-xp-fill').style.width = `${lvl.pct}%`;

    document.getElementById('metric-endings').textContent = `${foundEndings} / ${totalPlatformEndings}`;
    document.getElementById('metric-completion').textContent = `${overallPct}%`;
    document.getElementById('metric-badges').textContent = `${state.badges.length} / ${BADGES.length}`;
    document.getElementById('metric-coding').textContent = state.solvedChallenges.length;

    // Active / Resume stories
    const resumeGrid = document.getElementById('resume-grid');
    const activeEntries = Object.entries(state.activeRuns);
    resumeGrid.innerHTML = '';
    if (activeEntries.length === 0) {
      resumeGrid.innerHTML = '<div class="empty-state">No active story in progress yet. Start any adventure from Explore Stories!</div>';
    } else {
      activeEntries.forEach(([sId, run]) => {
        const story = STORIES.find(s => s.id === sId);
        if (!story) return;
        const scene = story.scenes[run.currentScene];
        const card = document.createElement('div');
        card.className = 'glass-card resume-card';
        card.innerHTML = `
          <div>
            <h4>${story.title}</h4>
            <p>${scene ? scene.heading : 'In Progress'} • Step ${run.log.length}</p>
          </div>
          <button class="btn btn-primary btn-sm" type="button">Continue →</button>
        `;
        card.querySelector('button').addEventListener('click', () => startStory(sId, false));
        resumeGrid.appendChild(card);
      });
    }

    // Badges grid
    const badgesGrid = document.getElementById('badges-grid');
    badgesGrid.innerHTML = BADGES.map(b => {
      const earned = state.badges.includes(b.id);
      return `
        <div class="badge-card ${earned ? 'earned' : 'locked'}">
          <div class="badge-icon">${b.icon}</div>
          <h4>${b.name}</h4>
          <p>${b.desc}</p>
        </div>
      `;
    }).join('');

    // Leaderboard
    const allPlayers = [
      ...RIVAL_ADVENTURERS.map(r => ({ ...r, isMe: false })),
      { name: state.playerName || 'Adventurer', avatar: state.avatar, xp: state.xp, badges: state.badges.length, isMe: true }
    ].sort((a, b) => b.xp - a.xp);

    const leaderList = document.getElementById('leaderboard-list');
    leaderList.innerHTML = allPlayers.map((p, idx) => `
      <div class="leader-row${p.isMe ? ' is-me' : ''}">
        <div class="leader-left">
          <span class="leader-rank">#${idx + 1}</span>
          <span>${p.avatar}</span>
          <div>
            <strong>${escapeHtml(p.name)}${p.isMe ? ' (You)' : ''}</strong>
            <div style="font-size:0.76rem;color:var(--text-muted)">${p.badges} Badges</div>
          </div>
        </div>
        <strong>${p.xp} XP</strong>
      </div>
    `).join('');

    // Story Tracker
    const trackerList = document.getElementById('story-tracker-list');
    trackerList.innerHTML = '';
    STORIES.forEach(s => {
      const total = countTotalEndings(s);
      const found = (state.discoveredEndings[s.id] || []).length;
      const pct = Math.round((found / total) * 100);
      const row = document.createElement('div');
      row.className = 'tracker-row';
      row.innerHTML = `
        <div class="tracker-top">
          <span>${s.title}</span>
          <span>${found}/${total} (${pct}%)</span>
        </div>
        <div class="tracker-bar"><div class="tracker-fill" style="width:${pct}%"></div></div>
      `;
      trackerList.appendChild(row);
    });

    // Completed Story History
    const historyList = document.getElementById('history-list');
    if (state.history.length === 0) {
      historyList.innerHTML = '<div class="empty-state">Complete a story ending to record your adventure history here.</div>';
    } else {
      historyList.innerHTML = state.history.map(item => `
        <div class="history-item">
          <div>
            <strong>${item.storyTitle}</strong> — <span>${item.endingTitle}</span>
            <div style="font-size:0.76rem;color:var(--text-muted)">${item.category} • ${item.date}</div>
          </div>
          <strong>+${item.xp} XP</strong>
        </div>
      `).join('');
    }
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, m => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  /* ------------------------------------------------------------------------
     10. EVENT WIRING & INITIALIZATION
     ------------------------------------------------------------------------ */
  function initEvents() {
    // Nav & data-nav links
    document.querySelectorAll('[data-nav]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        if (el.dataset.nav === 'explore' && el.tagName === 'BUTTON') {
          exploreCategory = 'All';
        }
        switchView(el.dataset.nav);
      });
    });

    // Mobile hamburger
    const menuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');
    menuBtn.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });

    // Theme toggle
    document.getElementById('theme-toggle').addEventListener('click', () => {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });

    // Nav XP pill
    document.getElementById('nav-xp-btn').addEventListener('click', () => switchView('progress'));

    // Hero buttons
    document.getElementById('hero-start-btn').addEventListener('click', () => {
      startStory('mysterious-forest', false);
    });
    document.getElementById('hero-explore-btn').addEventListener('click', () => {
      exploreCategory = 'All';
      switchView('explore');
    });
    document.getElementById('hero-coding-btn').addEventListener('click', () => {
      exploreCategory = 'Coding Adventures';
      switchView('explore');
    });

    // Quick choices on Hero preview card
    document.querySelectorAll('[data-quick-story]').forEach(btn => {
      btn.addEventListener('click', () => {
        startStory(btn.dataset.quickStory, true, btn.dataset.quickChoice);
      });
    });

    // Coding spotlight CTAs
    document.getElementById('spotlight-juniordev-btn').addEventListener('click', () => startStory('junior-dev-launch', false));
    document.getElementById('spotlight-bughunt-btn').addEventListener('click', () => startStory('bug-hunt-prod', false));

    // Explore filters
    document.getElementById('story-search').addEventListener('input', renderExplore);
    document.getElementById('difficulty-filter').addEventListener('change', renderExplore);
    document.getElementById('status-filter').addEventListener('change', renderExplore);

    // Reader controls
    document.getElementById('reader-exit-btn').addEventListener('click', () => switchView('explore'));
    document.getElementById('reader-back-btn').addEventListener('click', goBackOneChoice);
    document.getElementById('reader-restart-btn').addEventListener('click', () => {
      if (activeStoryId) startStory(activeStoryId, true);
    });

    const readerLayout = document.querySelector('.reader-layout');
    document.getElementById('reader-log-toggle').addEventListener('click', () => {
      readerLayout.classList.toggle('log-open');
    });
    document.getElementById('close-log-btn').addEventListener('click', () => {
      readerLayout.classList.remove('log-open');
    });

    // Ending buttons
    document.getElementById('ending-replay-btn').addEventListener('click', () => {
      if (activeStoryId) startStory(activeStoryId, true);
    });
    document.getElementById('ending-back-btn').addEventListener('click', goBackOneChoice);
    document.getElementById('ending-explore-btn').addEventListener('click', () => switchView('explore'));

    // Profile controls
    document.getElementById('avatar-cycle-btn').addEventListener('click', () => {
      const idx = (AVATARS.indexOf(state.avatar) + 1) % AVATARS.length;
      state.avatar = AVATARS[idx];
      saveState();
      renderProgressDashboard();
    });

    document.getElementById('player-name-input').addEventListener('change', (e) => {
      const val = e.target.value.trim();
      state.playerName = val || 'Adventurer';
      saveState();
      renderProgressDashboard();
    });

    document.getElementById('reset-progress-btn').addEventListener('click', () => {
      if (window.confirm('Reset all XP, badges, and saved story progress?')) {
        const currentTheme = state.theme;
        state = defaultState();
        state.theme = currentTheme;
        saveState();
        updateHUD();
        renderProgressDashboard();
        showToast('Saved progress has been reset.');
      }
    });

    // Keyboard shortcuts inside Story Reader
    document.addEventListener('keydown', (e) => {
      if (currentView !== 'reader') return;
      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === '1' || e.key === '2' || e.key === '3') {
        const btns = document.querySelectorAll('#choices-container .choice-btn:not(:disabled)');
        const idx = Number(e.key) - 1;
        if (btns[idx]) btns[idx].click();
      } else if (e.key === 'Backspace' || e.key === 'ArrowLeft') {
        e.preventDefault();
        goBackOneChoice();
      }
    });
  }

  function bootstrap() {
    applyTheme(state.theme || 'dark');
    updateHUD();
    initEvents();
    renderHome();
  }

  document.addEventListener('DOMContentLoaded', bootstrap);
})();
