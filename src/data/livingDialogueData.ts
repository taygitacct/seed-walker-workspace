export interface ThreeVoiceBeat {
  id: string;
  label: string;
  moment: string;
  watcher?: string;
  heroThought: string;
  pipRiff: string;
}

export const THREE_VOICE_BEATS: ThreeVoiceBeat[] = [
  {
    id: 'sun-ore',
    label: 'First Sun-Ore',
    moment: 'Cold Open · Deep Cavern',
    heroThought: 'Warm. Like sunlight that forgot the sky.',
    pipRiff:
      'Oh gosh—that’s really nice! Sorry, sorry, I didn’t mean to peek at your thoughts again! Your visor just blinked all dreamy. Let’s pocket it before the ceiling sneezes, okay?',
  },
  {
    id: 'hearth-spool',
    label: 'First Hearth-Spool Draw',
    moment: 'Mid-Fight Tutorial',
    heroThought: 'Mint, smoke… and a click like brass teeth.',
    pipRiff:
      'Oh, pebbles and gears, you’re thinking super loud right now—no judgment! One quick Draw keeps us upright and smiling. Rewind it at a hearth or crack a few geodes—you’re doing swell!',
  },
  {
    id: 'geode-hearth',
    label: 'Geode-Hearth Bridge',
    moment: 'Landmark Reveal · Loop 2+',
    watcher:
      'Beneath a ceiling that has never known a star, a city of cut stone keeps its fire. It believes itself alone. It has believed so for a very long time.',
    heroThought: 'Three planks loose on the bridge. Always the third.',
    pipRiff:
      'Oh biscuits—how’d you call the third plank before my scanner even chirped?! Heck, leave some of the detective work for me, pal!',
  },
  {
    id: 'foreman-grate',
    label: 'Foreman Grate Intro',
    moment: 'G-A · The Basalt Maw (Boss)',
    watcher:
      'When the bell strikes the final shift, iron forgets it was ever meant to be moved by hands. Behold: the Foreman who never clocked out.',
    heroThought: 'That’s… a mine-cart wearing a centipede.',
    pipRiff:
      'Well gosh, I guess he’s really off the rails—heh! …Sorry. Too soon? Duck when the bell rings, buddy!',
  },
  {
    id: 'watcher-slip',
    label: 'The Watcher Slips',
    moment: 'Loop 3+ · Tri-Circle Door',
    watcher:
      'Three times the Seed has turned. Three times you have brought back the same stubborn boots. Curious.',
    heroThought: '…Wait. Did the sky just judge my boots?',
    pipRiff:
      'Oh, crumbs, I heard that too—and I don’t think your boots are stubborn at all, I think they’re dependable! Nobody talks to our boots like that. Come on, let’s stick close.',
  },
];

export type BarkMode = 'loop1' | 'loop2Era' | 'playerRead' | 'crossNpc';

export interface DynamicNpcBark {
  name: string;
  location: string;
  personality: string;
  barks: Record<BarkMode, { tag: string; line: string }>;
}

export const ACT1_NPC_BARKS: DynamicNpcBark[] = [
  {
    name: 'Bram the Geode-Smith',
    location: 'Geode-Hearth Forge',
    personality: 'Gruff, warm craftsman; hates sloppy springs',
    barks: {
      loop1: {
        tag: 'Loop 1 · Baseline',
        line: 'Hearth-Spool hinge is sticking again, isn’t it? Bring it by before you strip the brass.',
      },
      loop2Era: {
        tag: 'Loop 2 · Monsoon',
        line: 'Rain inside a stone vault. Ridiculous. Wait—why did I hang oilcloth over the tongs before it started dripping?',
      },
      playerRead: {
        tag: 'High Resonance',
        line: 'Stop tapping your knuckles on my anvil. They ring in the wrong key.',
      },
      crossNpc: {
        tag: '→ Kaelen / Shaft 3',
        line: 'Tell Coal-Hand to stop sending scraps from that cold flat wall. Dulled my best file twice. …Hold on. Save me another flake.',
      },
    },
  },
  {
    name: 'Saffron the Peddler',
    location: 'The Amber Flagon',
    personality: 'Fast-talking gossip; reads outfits & appetite first',
    barks: {
      loop1: {
        tag: 'Loop 1 · Baseline',
        line: 'You’re humming Toby’s tune again—bad sign, means you haven’t eaten. First pinch of mint-salt’s on me.',
      },
      loop2Era: {
        tag: 'Present Leak',
        line: 'Weirdest craving today. Dreamt about noodles inside glowing blue paper cups.',
      },
      playerRead: {
        tag: 'Saved Transmog',
        line: 'Three landslides and you didn’t smudge that trim? Either royalty or a time-thief.',
      },
      crossNpc: {
        tag: '→ Myra / Monsoon',
        line: 'Myra’s glow-caps are sweating blue again—and she sent a crate of weird mint-salt by wagon. Says you’ve been spoiling her dogs.',
      },
    },
  },
  {
    name: 'Old Man Orin',
    location: 'Slate Parlor / Door',
    personality: 'Quiet acoustic observer; unsettlingly sharp',
    barks: {
      loop1: {
        tag: 'Loop 1 · Baseline',
        line: 'Count the echoes off the stone before you step. Stone doesn’t lie—only the straight seams do.',
      },
      loop2Era: {
        tag: 'Loop 2 · Post-Death',
        line: 'Heavy heel on the return walk. Don’t brood. The chalk doesn’t remember redrawn lines.',
      },
      playerRead: {
        tag: 'Loop 3+ · Door',
        line: 'Two stood there a moment ago. One wore light boots. One left no steps at all.',
      },
      crossNpc: {
        tag: '→ Scribe Penn / G-C',
        line: 'Penn walked three leagues in silence to bring me a rubbing of that white shutter. Said the quiet inside sounded like a locked library.',
      },
    },
  },
  {
    name: 'Vex the Delver',
    location: 'Rival / Race Ghosts',
    personality: 'Cocky, competitive; races for pride',
    barks: {
      loop1: {
        tag: 'Loop 1 · Baseline',
        line: 'Try not to trip over your own pickaxe, rookie—I already tagged the best chests.',
      },
      loop2Era: {
        tag: 'Lost Race Split',
        line: 'Hold on—how did you beat my split through Iron-Rail Pit without touching a single gravel vent?',
      },
      playerRead: {
        tag: 'Loop 3+',
        line: '…You ever get the feeling somebody’s keeping a stopwatch we can’t see?',
      },
      crossNpc: {
        tag: '→ Saffron / EH-3 Race',
        line: 'Don’t laugh! Saffron promised me the corner stool if I beat you to EH-3. Tell her to hold my stew—next run I’m taking shortcuts.',
      },
    },
  },
  {
    name: 'Myra Moss-Thumb',
    location: 'Spore-Mire',
    personality: 'Scatterbrained botanist; talks to spores like kids',
    barks: {
      loop1: {
        tag: 'Loop 1 · Baseline',
        line: 'Step lightly! The carpet’s still sulking from yesterday’s trim.',
      },
      loop2Era: {
        tag: 'Monsoon',
        line: 'Oh, marvelous—everything’s coughing blue mist! Smells like rooftop puddles I’ve never seen.',
      },
      playerRead: {
        tag: 'Spore-Hound Pet',
        line: 'He’s tracking coolant! Don’t let him lick the copper pipe—last time he sneezed in C-major.',
      },
      crossNpc: {
        tag: '→ Gill-Rot / Basin Water',
        line: 'Whatever you did up at Cap-Rot worked—our creek stopped tasting like angry copper pennies! Wait till I tell Saffron.',
      },
    },
  },
  {
    name: 'Kaelen Coal-Hand',
    location: 'Cinder-Shelf',
    personality: 'Dry safety realist; taps wrench twice (clink-clink)',
    barks: {
      loop1: {
        tag: 'Loop 1 · Baseline',
        line: 'Gravity works fast down here, kid. Tie your straps before leaning over the chute.',
      },
      loop2Era: {
        tag: 'Future Leak',
        line: '(clink-clink) My blueprints show solid basalt behind Shaft 3—except Tuesdays, when dust smells like cold kitchen tile.',
      },
      playerRead: {
        tag: 'Data-Cube Carried',
        line: 'That box isn’t riveted. It isn’t even welded. What’s holding its corners in one piece?',
      },
      crossNpc: {
        tag: '→ Lady Vespera / Transmog',
        line: '(clink-clink) Vespera send you out in silk near lava chutes? Tell her I’m billing her tent if a cinder eats your hem.',
      },
    },
  },
  {
    name: 'Toby Reed',
    location: 'Glass-Weir',
    personality: 'Gentle daydreamer; hums the 4-note motif',
    barks: {
      loop1: {
        tag: 'Loop 1 · Baseline',
        line: 'Don’t rush the weir. Water keeps secrets better when you stop splashing them.',
      },
      loop2Era: {
        tag: 'Era Flicker',
        line: 'D’you ever whistle a tune and feel like another version of you finished the last note?',
      },
      playerRead: {
        tag: 'Silt-Turtle Pet',
        line: 'Hah! Little shell-lamp fits right in. Give her a Weir Roe from me, yeah?',
      },
      crossNpc: {
        tag: '→ Old Man Orin / G-B',
        line: 'Funny—the deep clang stopped after you came up soaked. Orin says the river sounds “lighter” now. How does a river sound lighter?',
      },
    },
  },
  {
    name: 'Lady Vespera',
    location: 'Traveling Booth / Silt-Cross',
    personality: 'Theatrical fashion snob; tracks loops via textiles',
    barks: {
      loop1: {
        tag: 'Loop 1 · Baseline',
        line: 'Darling, promise me you didn’t pick those boots in bright light. Come look at proper trims.',
      },
      loop2Era: {
        tag: 'Loop 3+ · Unbound',
        line: 'That wireframe shimmer is criminal. Whoever tailors above the ceiling finally grew nerve.',
      },
      playerRead: {
        tag: 'Pet Hat Equipped',
        line: 'Stop everything. Who stitched a beret for a mushroom dog? I must fund them immediately.',
      },
      crossNpc: {
        tag: '→ Kaelen & Bram / Gala',
        line: 'Bram pretends not to care about cuffs, yet I caught him buffing brass studs for your rig. Truly, artists everywhere deny themselves.',
      },
    },
  },
  {
    name: 'Maren Silt-Weaver',
    location: 'Silt-Cross',
    personality: 'Practical bridge-boss; dry ledger humor',
    barks: {
      loop1: {
        tag: 'Loop 1 · Baseline',
        line: 'Four bridges, three moods, one lizard with an attitude. Welcome to Silt-Cross.',
      },
      loop2Era: {
        tag: 'Static Tempest',
        line: 'Sky’s fizzing like an unpaid tab. Pack the wax wrap—and tell Vex he owes me two axles.',
      },
      playerRead: {
        tag: 'EH-3 Cleared',
        line: 'Caravan made record time past the quarry. Take the shortcut voucher before I rethink generosity.',
      },
      crossNpc: {
        tag: '→ Entire Cast / Act I Finale',
        line: 'Town feels like the night before a long trip. Bram’s packing chalk, Orin’s smiling at the roof. Don’t forget our bridge.',
      },
    },
  },
];

export type EnemyTier = 'elite' | 'miniboss' | 'dungeon' | 'world';

export interface NamedEnemyLore {
  name: string;
  tier: EnemyTier;
  location: string;
  species: string;
  lore: string;
  signatureBeat: string;
  watcherIntro?: string;
  heroThought: string;
  pipRiff: string;
  phaseAndEraTwist: string;
  defeatAndDrops: string;
  townFallout: string;
}

export const ACT1_ENEMY_LORE: NamedEnemyLore[] = [
  {
    name: 'Survey-Tagged',
    tier: 'elite',
    location: 'Any Act I Zone',
    species: 'Elite Prefix',
    lore: 'Marked with a crisp white chalk tri-circle across its back—observed by The Architect.',
    signatureBeat: 'Calmer pathing; drops white-framed chests & Loop 2+ margin notes.',
    heroThought: 'Chalk doesn’t smudge. Even in the rain.',
    pipRiff: 'Oh neat, somebody already stamped it “KEEP.” Definitely not ominous.',
    phaseAndEraTwist: 'Loop 2+ spawns polite margin-note chests nearby with run ratings.',
    defeatAndDrops: 'White-framed chest, bonus Relic odds & Architect clue progress.',
    townFallout: 'Scribe Penn compares the chalk mark against the seal on Orin’s door.',
  },
  {
    name: 'Soot-Hungry',
    tier: 'elite',
    location: 'Basalt & Rail Routes',
    species: 'Stalker / Burrower',
    lore: 'Deep-seam scavengers drawn to warm lanterns and unlit hearths.',
    signatureBeat: 'Darts toward lit lamps before lunging; bonus Charred Hide / Rivets.',
    heroThought: 'It isn’t staring at me. It’s staring at my belt.',
    pipRiff: 'Keep your Hearth-Spool lid shut around this one—it likes warm brass.',
    phaseAndEraTwist: 'Targets campfire braziers first, creating fast interrupt windows.',
    defeatAndDrops: 'Extra Charred Hide, Rusted Rivets & minor Spool Tension tick.',
    townFallout: 'Hobb at FC-1 hangs taller iron cages around the trail lanterns.',
  },
  {
    name: 'Choir-Husked',
    tier: 'elite',
    location: 'Weir & Ruin Arches',
    species: 'Ruin-Sentinel',
    lore: 'Ancient audio memory trapped inside carved stone armor.',
    signatureBeat: 'Hums Toby’s 4-note melody mid-windup; drops extra Chrono-Shards.',
    heroThought: 'Wait—I know that tune.',
    pipRiff: 'Okay, creepy—did stone just steal Toby’s whistle?',
    phaseAndEraTwist: 'Melody swells right before the halberd arc; ideal Chrono-Pause parry cue.',
    defeatAndDrops: 'Bonus Chrono-Shards, Ancient Brass & occasional audio-glitched Magic gear.',
    townFallout: 'Toby swears the weir echoes his tune back an octave lower on foggy nights.',
  },
  {
    name: 'Damp-Swollen',
    tier: 'elite',
    location: 'Loop 2+ Monsoon',
    species: 'Spore-Hulk',
    lore: 'Bloated fungal brute energized by displaced tropical downpours.',
    signatureBeat: 'Steam-dripping caps & wider pools; bonus Volatile Spores.',
    heroThought: 'Air tastes like wet brass and pepper.',
    pipRiff: 'Humidity’s doing wonders for its complexion. Stay upwind!',
    phaseAndEraTwist: 'Grows larger mist rings during Misplaced Monsoon; extra weak-point burst.',
    defeatAndDrops: 'Volatile Spores, Thick Bark-Plate & storm-weighted dungeon affixes.',
    townFallout: 'Myra asks for dry jars to trap the extra storm-spores blowing downriver.',
  },
  {
    name: 'Over-Indexed',
    tier: 'elite',
    location: 'Loop 2+ Static Tempest',
    species: 'Leak-Wraith',
    lore: 'Corrupted cache fragment caught between eras near Sub-Level B pipes.',
    signatureBeat: '1-frame Present/Future silhouette flicker; boosted Unique odds.',
    heroThought: 'Saw two coats on the same shadow.',
    pipRiff: 'Stop blinking between centuries, it’s rude.',
    phaseAndEraTwist: 'Cycles brief Phase-Step hops; clean Action-Aim hits refund Chrono-Charge.',
    defeatAndDrops: 'Coolant Vials, Cursed/Volatile gear & heightened Unique relic shards.',
    townFallout: 'Kaelen reports flickering rivets near the quarry bulkhead during Static storms.',
  },
  {
    name: 'Snag-Jaw, the Rail-Foreman',
    tier: 'miniboss',
    location: 'EH-3 · Quarry Barricade',
    species: 'Alpha Rail-Burrower',
    lore: 'Wears a bent brass hard-hat from a crew that never finished Shaft 3.',
    signatureBeat: 'Blows a shrill shift-change whistle before erupting through gravel.',
    heroThought: 'Is that bug wearing a hat?',
    pipRiff: 'Not just a hat—a union badge. Duck when the gravel whistles.',
    phaseAndEraTwist: 'At 50% HP calls 2 Soot-Hungry burrowers. Present flicker reveals commuter-line paint.',
    defeatAndDrops: 'Flat whistle toot. Drops Foreman’s Brass Whistle trinket, Rivets, Facet Gems & EH-3 brazier.',
    townFallout: 'Maren opens faster caravan routes; Vex complains if you beat his quarry split.',
  },
  {
    name: 'Slag-Mason #04',
    tier: 'miniboss',
    location: 'Cinder-Shelf · Shaft 3',
    species: 'Named Cinder-Golem',
    lore: 'Welded furnace rig blocking miners from reading SECTOR 01 — SUB-LEVEL B.',
    signatureBeat: 'Hesitates when you strike its stenciled titanium chest plate.',
    watcherIntro: 'Built not to hate the miner, only to remind the pickaxe where curiosity ends.',
    heroThought: 'Its ribs have lettering.',
    pipRiff: 'Good eye—let’s crack the furnace and read what it’s hiding.',
    phaseAndEraTwist: 'Venting fissures cool into Sun-Shard weak points; Loop 2+ shows chalk “04 → 05?”.',
    defeatAndDrops: 'Unveils the titanium wall. Drops Drill-Tank scrap, Subspace Strap unlock & Ancient Brass.',
    townFallout: 'Bram gripes about Kaelen’s “cold flat wall” scraps dulling his best file.',
  },
  {
    name: 'Old Mother Gill-Rot',
    tier: 'miniboss',
    location: 'EH-4 · Cap-Rot Thicket',
    species: 'Elder Spore-Hulk',
    lore: 'Once a peaceful cavern shelf-tree warped by leaking blue coolant.',
    signatureBeat: 'Sighs quietly on defeat, leaving clean Glow-Caps behind.',
    heroThought: 'Not angry. Just tired of leaking.',
    pipRiff: 'Agreed. Still, stay out of the glowing puddle unless you want boots that sigh.',
    phaseAndEraTwist: 'During Monsoon, vents double mist pillars that expose crackling coolant weak spots.',
    defeatAndDrops: 'Clean Glow-Cap ring, Volatile Spores, Cabochon Gems & Salt Cleanse Tin Blend mats.',
    townFallout: 'Myra notes the Spore-Mire creek stopped tasting like “angry copper pennies.”',
  },
  {
    name: 'Kessel-7, “The Last Gatekeeper”',
    tier: 'miniboss',
    location: 'EH-5 · Moss-Guard Causeway',
    species: 'Ancient Ruin-Sentinel',
    lore: 'Sweeps the bridge arch clean between fights; repeats “—Clearance… expired—”.',
    signatureBeat: 'Present Era-Shift briefly flashes a red turnstile bar across its visor.',
    heroThought: 'Did it just bow to the broom?',
    pipRiff: 'Great, a polite bouncer. Watch the halberd sweep—it hates muddy boots.',
    phaseAndEraTwist: 'Alternates sweeping cleaves with 2-hit parries; red turnstile flashes on Present shift.',
    defeatAndDrops: 'Plants its halberd straight in the bridge stone. Drops Ancient Brass, Chrono-Shards & Relic armor.',
    townFallout: 'Old Man Orin says the G-B bridge now echoes “one chime shorter.”',
  },
  {
    name: 'Pinhole',
    tier: 'miniboss',
    location: 'EH-7 · Loop 2+ Perimeter',
    species: 'Named Leak-Wraith',
    lore: 'Built from shredded audio cache leaking out of Sub-Level B.',
    signatureBeat: 'Mimics Bram’s anvil, Saffron’s laugh & Toby’s whistle at warped pitch.',
    heroThought: 'That sounded like Bram… inside a glass jar.',
    pipRiff: 'Okay, nope. That thing is borrowing voices we haven’t recorded yet. Shut it down.',
    phaseAndEraTwist: 'Spawns 3 echo decoys; true Pinhole plays the 4-note motif slightly flat (great Ear-implant cue).',
    defeatAndDrops: 'Pops into clean rain static. Drops Coolant Vials, Hex Gems & Body Implant cores.',
    townFallout: 'Bram, Saffron & Toby compare uneasy stories in The Amber Flagon about hearing themselves.',
  },
  {
    name: 'Foreman Grate, The Iron Millipede',
    tier: 'dungeon',
    location: 'G-A · The Basalt Maw',
    species: 'Segmented Rail Rig',
    lore: 'Fused ore-cart rig ringing its prow signal bell to collapse tunnel lanes.',
    signatureBeat: 'Present flicker exposes faded subway commuter decals under the rust.',
    watcherIntro: 'When the bell strikes the final shift, iron forgets it was ever meant to be moved by hands. Behold: the Foreman who never clocked out.',
    heroThought: 'That’s… a mine-cart wearing a centipede.',
    pipRiff: 'Technically a centipede wearing a railway budget, and yes, I heard that too. Duck when the bell rings!',
    phaseAndEraTwist: 'Phase 1 rail charges + bell collapses; Phase 2 detaches glowing ore cars. Present shows PLATFORM 01 decals.',
    defeatAndDrops: 'Bell tolls once cleanly. Drops Delver mining Uniques, Sun-Shards, Tin Blends & Signal Bell Crest.',
    townFallout: 'Maren & Bram celebrate safe quarry wagons; Kaelen begs for one intact brake-pin.',
  },
  {
    name: 'The Bell-Keeper of Weir Zero',
    tier: 'dungeon',
    location: 'G-B · The Sunken Weir Arch',
    species: 'Drowned Sentinel',
    lore: 'Wears a cracked bronze diving bell and guards the valve keeping Geode-Hearth dry.',
    signatureBeat: 'Every halberd slam rings in the exact pitch of Toby’s Sunken Bell.',
    watcherIntro: 'Something waited beneath the water long before the towns agreed to call it a river.',
    heroThought: 'Its helmet rings the same note as Glass-Weir.',
    pipRiff: 'Yeah, let’s not let it ring that note on our skull. Watch the ripples!',
    phaseAndEraTwist: 'Phase 1 ankle-deep wave arcs; Phase 2 bell-strike shockwave interruptible via Chrono-Pause. Future flashes orbital glass.',
    defeatAndDrops: 'Kneels flat in still water. Drops Hydro/Spore Uniques, Weir-Pearl gems & Sunken Bell heirloom.',
    townFallout: 'Toby stops hearing the deep clang; Orin tells him the river sounds “lighter.”',
  },
  {
    name: 'Archon-Patch “Index-Null”',
    tier: 'dungeon',
    location: 'G-C · Split-Bulkhead Descent',
    species: 'Maintenance Construct',
    lore: 'Cathedral hinges fused with brushed titanium and a spinning tri-circle shutter.',
    signatureBeat: 'Politely attempts to file you away: “Subject off-schedule. Returning to Layer 1.”',
    watcherIntro: 'Politely, relentlessly, the room attempts to correct an error named You.',
    heroThought: '…Did it just try to fold me away?',
    pipRiff: 'I hate clean machines. Aim for the shutter seam when it pauses!',
    phaseAndEraTwist: 'Phase 1 wireframe filing boxes; Phase 2 (Loop 2+) rewinds 1 pylon or politely chimes out of Chrono-Pause.',
    defeatAndDrops: 'Prints floating receipt: STATUS: DEFERRED. Drops Tri-Circle Shards, Coolant Vials & Implant cores.',
    townFallout: 'Scribe Penn walks the shutter rubbing straight to Old Man Orin—deepening the tri-circle door mystery.',
  },
  {
    name: 'The Core-Wyrm, The Bedrock Seal',
    tier: 'dungeon',
    location: 'Bedrock Sanctum (Climax)',
    species: 'Seed Engine Guard',
    lore: 'Organic gate-keeper protecting the Earth-Core from premature escape.',
    signatureBeat: 'Knocks Vex aside to trigger the Hero’s Drill-Tank transformation.',
    watcherIntro: 'No world lets its children break the ceiling without first testing the iron in their hands.',
    heroThought: 'Earth-Core’s hot… like grabbing a furnace by the ribs.',
    pipRiff: 'Syncing Vehicle Form—hold onto your hair!',
    phaseAndEraTwist: 'Phase 1 on-foot crystal ridges → Phase 2 Drill-Tank armor smash. Loop 4+ adds Calder Vail wireframe plates.',
    defeatAndDrops: 'Earth-Core crafting core, Core-Wyrm trophy skull & straight-up ceiling launch into Act II.',
    townFallout: 'Maren, Bram, Saffron & Orin shift into warm Act I farewell lines across Geode-Hearth.',
  },
  {
    name: 'Old Lantern-Back',
    tier: 'world',
    location: 'Terraced Canyon Ridge',
    species: 'Colossal Crystal-Tortoise',
    lore: 'Carries broken aqueduct arches, hanging lamps & mushroom gardens across its shell.',
    signatureBeat: 'Docile unless provoked (or woken by Static Tempest); drops Sun-Ore & relics.',
    watcherIntro: 'Older than Geode-Hearth, slower than memory—a bridge that chose to keep walking.',
    heroThought: 'The whole hillside just blinked.',
    pipRiff: 'Good news: it’s mostly moss. Bad news: its sneeze weighs four tons.',
    phaseAndEraTwist: 'Grapple onto terraced shell ledges to crack mineral crusts while dodging slow quake-steps.',
    defeatAndDrops: 'Bows calmly instead of exploding. Sheds Sun-Ore caches, Unique housing plaques & saddle trims.',
    townFallout: 'Toby & Maren swap harbor tales—even Maren’s pack-lizard bows when you walk past.',
  },
  {
    name: 'The Monsoon Herd-King',
    tier: 'world',
    location: 'Godray Meadow · Loop 2+',
    species: 'Storm-Crowned Alpha',
    lore: 'Stalks displaced monsoon fog banks across the 24 km basin.',
    signatureBeat: 'Drops Storm-Morph Eggs (for Loop 3+ Menagerie) & volatile Cursed gear.',
    watcherIntro: 'When the sky forgets what cavern it belongs to, something large steps out of the rain to claim it.',
    heroThought: 'I don’t remember rain sounding like scissors.',
    pipRiff: 'Definitely not rain. Big mantis, bad temper—keep moving!',
    phaseAndEraTwist: 'Emerges only in Monsoon/Gale Squall; fog-lit dash arcs reward Chrono-Charge interrupts.',
    defeatAndDrops: 'Storm-Morph Eggs, Volatile Cursed storm weapons & rare Monsoon cooking spices.',
    townFallout: 'Saffron & Myra rush to bottle storm-bloom spores washed down into town.',
  },
];
