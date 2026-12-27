export interface StoryboardFrame {
  id: string;
  frameNumber: string;
  sceneRef: string;
  shotType: string;
  title: string;
  imagePath: string;
  alt: string;
  visualStyle: '3D Voxel Cinematic' | '2D Pixel Illustration' | 'Anime Cinema Stinger';
  summary: string;
  scriptExcerpt: string;
  gameplayNote: string;
  reviewNote?: string;
  sourceDocId: string;
}

export const STORYBOARD_FRAMES: StoryboardFrame[] = [
  {
    id: 'frame-01',
    frameNumber: '01',
    sceneRef: 'Scene 1 · Cold Open',
    shotType: 'Close Three-Quarter',
    title: 'The First Block',
    imagePath: '/src/assets/images/storyboard_01_cold_open_1798340721498.jpg',
    alt: 'High-density 3D voxel adventurer shattering a glowing amber Sun-Ore block in a dark stone tunnel',
    visualStyle: '3D Voxel Cinematic',
    summary:
      'Opens in near-blackness broken by rhythmic pickaxe strikes. One shattering Sun-Ore voxel floods the tunnel with warm amber light, immediately showcasing articulated hands, face, and visible gear.',
    scriptExcerpt:
      'A single jagged voxel block of SUN-ORE shatters. Warm golden light floods a cramped stone tunnel. Their eyes blink rapidly against the glare, gripping the worn handle of a starter pickaxe.',
    gameplayNote:
      'Establishes the warm-vs-shadow lighting readability and the core mining verb in under five seconds.',
    sourceDocId: 'act1-script',
  },
  {
    id: 'frame-02',
    frameNumber: '02',
    sceneRef: 'Scene 1 · Companion Intro',
    shotType: 'Over-the-Shoulder Close-Up',
    title: 'First Contact with P.I.P.',
    imagePath: '/src/assets/images/storyboard_02_meet_pip_1798340722471.jpg',
    alt: 'Clockwork fairy-lantern drone P.I.P. projecting a cyan holographic grid above the hero gloved palm',
    visualStyle: '3D Voxel Cinematic',
    summary:
      'P.I.P. zips from the hero’s pack in its Act I fairy-lantern disguise, projecting a subtle cyan holographic scan grid across the gloved palm as pebbles shake loose from the bedrock ceiling.',
    scriptExcerpt:
      'P.I.P.: "Seed integrity at ninety-eight percent. Good news: you just mined your first upgrade. Bad news: there’s a bedrock ceiling above us... and something heavy on the other side just loaded in."',
    gameplayNote:
      'Teaches the player that P.I.P. is both comic companion and diegetic scanner/crafting interface—and seeds the sci-fi twist beneath the fantasy skin.',
    sourceDocId: 'act1-script',
  },
  {
    id: 'frame-03',
    frameNumber: '03',
    sceneRef: 'Scene 1 → Playable Entry',
    shotType: 'Third-Person Gameplay',
    title: 'Follow the Sun-Ore Vein',
    imagePath: '/src/assets/images/storyboard_03_gameplay_entry_1798340723843.jpg',
    alt: 'Third-person behind-the-shoulder view of the voxel hero walking down a tunnel lined with a glowing golden Sun-Ore trail',
    visualStyle: '3D Voxel Cinematic',
    summary:
      'The camera glides behind the hero’s shoulder straight into player control with zero hard cut. A luminous Sun-Ore vein acts as a natural breadcrumb line leading down toward the town cavern opening.',
    scriptExcerpt:
      'GAMEPLAY TRANSITION: The camera pulls smoothly behind the Hero’s shoulder. [Tutorial Objective: Follow the Sun-Ore vein to the settlement.]',
    gameplayNote:
      'Wide walkable path (>3 tiles), unobstructed sightline to the glowing crystal arch, and clear visual contrast between cyan shadow caves and the golden main path.',
    sourceDocId: 'act1-script',
  },
  {
    id: 'frame-04',
    frameNumber: '04',
    sceneRef: 'Scene 2 · Hub Reveal',
    shotType: 'Wide Establishing Shot',
    title: 'Arrival at Geode-Hearth',
    imagePath: '/src/assets/images/storyboard_04_geode_hearth_1798340724630.jpg',
    alt: 'Wide establishing shot of the colossal subterranean geode town Geode-Hearth lit by hanging golden Sun Crystals and turquoise mushroom farms',
    visualStyle: '3D Voxel Cinematic',
    summary:
      'Stepping off the tunnel ledge reveals Geode-Hearth inside a towering amethyst-lined cavern—hanging Sun Crystals overhead, stone-and-timber cottages, glowing mushroom terraces, and arched river bridges.',
    scriptExcerpt:
      'The tunnel opens into a breathtaking, cavern-sized geode. Hanging Sun Crystals illuminate stone-and-timber cottages, glowing mushroom farms, and stone bridges arching over underground rivers.',
    gameplayNote:
      'Serves as the player’s "breath-out" landmark vista. Every core Act I hub station (forge, cart, bridge to side biomes) is visually readable from the overlook.',
    sourceDocId: 'act1-script',
  },
  {
    id: 'frame-05',
    frameNumber: '05',
    sceneRef: 'Scene 2 · Core Loop Stations',
    shotType: 'Medium Two-Point Framing',
    title: 'Bram’s Forge & Saffron’s Cart',
    imagePath: '/src/assets/images/storyboard_05_hub_life_1798340725873.jpg',
    alt: 'Cozy underground market lane with Bram the blacksmith hammering on the left and Saffron ladling glowing stew on the right',
    visualStyle: '2D Pixel Illustration',
    summary:
      'Introduces the two Act I progression pillars side by side on the main cobblestone lane: Bram’s Gear & Upgrade Tree on the left and Saffron’s Glow-Cap Stew & cosmetic shoulder-scarves on the right.',
    scriptExcerpt:
      'BRAM: "You call that a pickaxe? Looks like a spoon someone dropped in a lava chute." · SAFFRON: "First bowl of Glow-Cap Stew is on the house. Try the emerald shoulder-scarf too."',
    gameplayNote:
      'Keeping the forge and food cart within one camera frame eliminates hunting for starter NPCs during the onboarding loop.',
    reviewNote:
      'Style comparison: rendered in 2D outlined pixel art rather than the 3D voxel look of Frames 01–04. Useful for evaluating which art direction feels better for cutscenes vs. gameplay.',
    sourceDocId: 'act1-script',
  },
  {
    id: 'frame-06',
    frameNumber: '06',
    sceneRef: 'Scene 3 · Stakes & Mystery',
    shotType: 'Dynamic Diagonal Composition',
    title: 'Orin, the Sealed Door & Vex',
    imagePath: '/src/assets/images/storyboard_06_rival_door_1798340725619.jpg',
    alt: 'Old Man Orin tracing glowing runes beside a sealed stone door while rival Vex drops in from a grappling hook rope with twin cyan daggers',
    visualStyle: '2D Pixel Illustration',
    summary:
      'At the edge of Geode-Hearth, Old Man Orin studies a slate map beside the mysterious sealed Loop 3+ doorway just as rival Vex the Delver swings overhead on a grappling hook to kick off the race to the Earth-Core.',
    scriptExcerpt:
      'VEX: "Too slow, rookie! That Core’s already got my name on it. See you at the bottom of the dungeon—try not to drop your loot!"',
    gameplayNote:
      'Pairs the quiet long-term mystery (the sealed door) with the immediate kinetic goal (chasing Vex into the mines).',
    reviewNote:
      'Revision flag: door glyph generated as a triangle-in-circle instead of the scripted tri-circle symbol, and rendered in 2D pixel style. Flag to align with the final chosen art style before asset production.',
    sourceDocId: 'act1-script',
  },
  {
    id: 'frame-07',
    frameNumber: '07',
    sceneRef: 'Post-Credits · SC-53 (Loop 10+)',
    shotType: 'Wide Cathedral Reveal',
    title: 'The Paperweight & Receiver',
    imagePath: '/src/assets/images/countess_paperweight_hall_1798409979990.jpg',
    alt: 'Wide gothic obsidian cathedral where a suspended glass sphere holds three stacked worlds and tiny Calder Vail tethered upward into the ceiling beside a brass receiver plinth and glowing white-crimson drop of light',
    visualStyle: 'Anime Cinema Stinger',
    summary:
      'After three full seconds of black following the …E4 radio chime in Open Sky, a distant brass receiver clicks off inside a towering obsidian hall. Calder Vail’s entire Layer 0 museum hangs tethered like a paperweight from above.',
    scriptExcerpt:
      '“Inside its museum frame, a lone figure in pearl-white stood tiny and tired behind a cracked spectacle lens, steadying his shutters with no idea the wire running into his collar rose straight out of his own ceiling.”',
    gameplayNote:
      'Unlocks strictly after 10 completed playthroughs (Loop 10+ — 4 loops past Loop 6+ Unbound) when clearing The White Atrium.',
    sourceDocId: 'countess-prompts',
  },
  {
    id: 'frame-08',
    frameNumber: '08',
    sceneRef: 'Post-Credits · SC-53 Final Beat',
    shotType: 'Low-Angle Power Surge',
    title: 'The Countess Has Woken',
    imagePath: '/src/assets/images/countess_awakening_surge_1798409980895.jpg',
    alt: 'Low-angle climax frame of The Countess cradling the three-world sphere while blinding white-gold and crimson energy erupts from beneath her heels, splitting a brass clockface and igniting a crown of concentric burning rings',
    visualStyle: 'Anime Cinema Stinger',
    summary:
      'Her gloved hand turns the sphere half an inch and floods the hall with white-gold and arterial crimson power. Dust freezes into glowing halos, the gallery clock splits backward in time, and the frame hard-cuts on her awakening line.',
    scriptExcerpt:
      '“Oh, Calder,” she murmured—velvet-soft, amused, almost fond. “Four hundred neat drafts, and you still let them steal the compass.” … The Countess has woken.',
    gameplayNote:
      'Sets countess_awakened = true inside SpectacleTelemetry (meta_save.json) and unlocks replay inside the Echo Archive.',
    sourceDocId: 'countess-prompts',
  },
];

export const ART_DIRECTION_OPTIONS = [
  {
    id: 'voxel-3d',
    label: 'World & Lighting: 3D Voxel Environments (Frames 01–04)',
    detail:
      'Built in Godot 4 using chunk-streamed voxel terrain (godot_voxel) plus authored .glb instanced hubs from MagicaVoxel/Blockbench. Drives real 3D lighting, volumetric fog, Era-Shift palettes, and cast shadows.',
  },
  {
    id: 'pixel-2d',
    label: 'Cast & NPCs: Multi-View Lit “3D” Sprites (Frames 05–06)',
    detail:
      'Characters, NPCs, and monsters render as 8-direction Y-billboarded Sprite3D sheets with normal maps, paper-doll AQ3D cosmetic layers, and Shadows Only proxy capsules so sprites sit naturally inside the 3D voxel world.',
  },
];
