# Seed-Walker — UI/UX & World Interaction Blueprint

A researched, modular plan for **how the player sees, touches, and owns *Seed-Walker***—covering retro-to-modern and out-of-genre inspirations, three selectable UI template directions, every game system from the Master Spec and companion novel, and a complete interaction spec for **P.I.P.'s on-demand directional guide arrow**.

---

## User Review & Critical Decisions

> [!IMPORTANT]
> **Nothing in the codebase is being changed yet.** This is a collaborative design blueprint with **options** for us to review, mix-and-match, and lock together before producing example UI renders or building interactive prototypes.

- **Key Choice 1 — Overall UI Template Direction:** *Option A: Diegetic Field-Pack (Recommended)* vs. *Option B: Cozy-Crisp Sandbox* vs. *Option C: Kinetic Movie-Game*.
- **Key Choice 2 — Inventory & Build Screen Archetype:** *Split Brass Ledger* vs. *Live Paper-Doll Stage* vs. *Compact Grid + Anatomical Overlay*.
- **Key Choice 3 — P.I.P. Guide Arrow Presentation:** *Floor Lantern-Ribbon* vs. *Scout Dash + Floating Chevron* vs. *Visor Edge Arc* (all triggered via **Hover Dwell** or **Double-Click**, plus controller/keyboard parity).
- **Key Choice 4 — 60-Second Seed Migration Pacing:** Strict `60s` climax timer vs. optional **Paused / Relaxed Packing Toggle** in Accessibility so players always feel in control.
- **Key Choice 5 — Optional Example UI Renders Next:** Pick 2–4 priority mockups to render once we lock the direction (e.g., *Wilds + P.I.P. Arrow*, *14+2 Gear & 11 Implants*, *Town Kitchen / Flagon*, *Rumor Map*, *60s Migration Console*).

---

## 1. Emotional North Star: Agency, Ownership & "One More Loop"

Every UI decision maps back to four player feelings drawn directly from the *Master Spec*, *World Rules*, and companion novel:

| Core Feeling | What Causes It in UI & Interaction | *Seed-Walker* Design Hook |
| :--- | :--- | :--- |
| **In Charge** | Zero forced interruptions, toggleable assists, player-triggered guidance, player-paced loop advances | Dual targeting (`Soft Lock` ↔ `Action Aim`), optional `Chrono-Pause`, on-demand **P.I.P. guide**, *"Let It Cool"* default vs. *"Lock In"* skill beat, manual Story/Migration gates |
| **Ownership** | Visible self-expression, tactile tools that age with you, personalized loadouts, safe experimentation | *AQ3D*-style layered cosmetics & dyes, `14+2` slots + `11` body implants, *Hearth-Spool* evolving across eras, **Transmog archive**, *Loop 3+ Anchor Terrace* & Pet Tack |
| **Accomplishment** | Clear contrast between *Climb* and *Plateau* phases, tactile reward bursts, visible mastery scars | *Wax & Wane* threat badge, earned **Tier 0–5 Buff VFX**, *Diablo 1* appraisal reveal juice, **never-breaking gear** (`50%` free patch → `100% Honed Polish`), prestige weapon trails |
| **Keep Going (Loop Heart)** | No run ever feels "wasted"; defeats feel gentle and warm; resets honor relationships, not just stats | Zero starvation, soft rescue vignettes (`<40 SM` = `0` loss), permanent **Mastery / Recipes / Implants / Blueprints**, **Lived-Warmth** run summary celebrating friends & clues saved |

---

## 2. Research Benchmarks (Retro → Modern → Adjacent Genres)

Drawing deliberately from **classic RPGs, modern sandboxes, and games outside the genre** prevents *Seed-Walker* from looking like a generic fantasy template:

| Inspiration & Era | Genre | Signature UI/UX Lesson | How *Seed-Walker* Adapts It |
| :--- | :--- | :--- | :--- |
| **Secret of Mana** *(Retro)* | Action RPG | **Ring Menu** centered on the hero—eyes never leave the action; muscle-memory gestures | Fast radial wheel for **Emotes, P.I.P. commands, Era-Shift & Mount/Vehicle** morphs |
| **Chrono Trigger** *(Retro)* | JRPG | Zero-clutter exploration, seamless battle transitions, crisp visual iconography | Tight town POV with instant interior doorway fades; no bloated menu nesting |
| **Diablo I & II** *(Retro)* | ARPG | Tactile **weighty item frames**, *Unidentified* suspense, belt-slot recovery, jewel/socket geometry | `Prefix + Base + Suffix` colorblind-safe loot cards, **Hearth-Spool** belt slot, *Orin*'s card-flip reveal |
| **EarthBound / FFVI** *(Retro)* | JRPG | Heartfelt quirky copy; "be the vehicle" / dramatic transition spectacle | Warm personality in *Saffron/Bram* receipts & **Drill-Tank → Sub/Airship → Starfighter** hotbar morph |
| **Terraria** *(Modern)* | Sandbox | Smart context-aware crafting (auto-detects nearby stations & chests) + clear *Well Fed* icons | Station-aware crafting (`WILDS_CAMP` vs. `TOWN_KITCHEN`) + crisp **Tier 1** food icons |
| **AQ3D** *(Modern)* | MMO / Action | Soft lock-on clarity, approachable `4–6` skill bar, instant cosmetic paper-doll joy | Core combat hotbar, **Quick-Outfit Presets**, live mannequin try-on inside *Pick & Cloak* |
| **FF7 Remake** *(Modern)* | Action RPG | **Tactical Slow-Mo Mode** keeping the 3D scene alive behind a floating command queue | **Chrono-Pause** slows time (`1.0 → 0.08`) to chain 2–3 skills, P.I.P. scans & Era-Shifts |
| **Monster Hunter World** *(Modern)* | Action | **Goal-oriented Smithy** upgrade trees + live armor preview + thumb-flick radial menus | *Bram/Kaelen* crafting previews exact stats, missing mats & live sprite before forging |
| **FFXIV** *(Modern)* | MMO | **Dual-Track Buffs** separating long sustenance from urgent short buffs/debuffs | Top-right **Long-Term** (`≥60s`) vs. near-bar **Dynamic / Debuff** (`<30s`) with override priority |
| **Dead Space** *(Modern)* | Survival Horror | **Diegetic projected UI** living inside the fiction with zero hard pauses | **P.I.P.** projects visor grids, loot scans & floor path lines directly into the 2.5D scene |
| **Persona 5** *(Adjacent)* | Stylish JRPG | Menus treated as **kinetic identity**, turning shopping/upgrades into pure delight | Snappy *movie-game* transitions, **Era-skinned frames** shifting mood across Acts I–III |
| **Outer Wilds** *(Adjacent)* | Mystery / Exploration | **Rumor-Mode Ship Log** mind map with *"More to explore here"* dots—zero hand-holding | **P.I.P. Field Ledger** linking `Sector 01`, *Tri-Circle Doors*, *Golden Spectacles* & gossip threads |
| **Tunic** *(Adjacent)* | Adventure | **Collectible diegetic manual** turning lore & UI pages into physical treasure | *Torn Recipe Slips*, *Orin's* chalk rubbings & **Architect Margin Notes** collected inside the Codex |
| **Hades** *(Adjacent)* | Roguelite | **Encouraging failure loops**—every death unlocks new warm hub dialogue & clear door symbols | Death rescue vignettes + **G-A/B/C** gate icons showing *Difficulty / Depth / Weather / Era* upfront |
| **Balatro** *(Adjacent)* | Deckbuilder | **Tactile math "juice"** (pop, pitch escalation, shaking tokens) making upgrades exhilarating | Socket Resonance procs, `"Lock In"` Perfect cooking chimes, **Honed Polish** anvil sparks |
| **Stardew Valley** *(Adjacent)* | Cozy Life Sim | **Personal ownership journal** with relationship hearts, calendars & calm daily rhythm | `Unseen-Sun` 24-min clock, *NPC Warmth* heart tokens, *Loop 3+ Anchor Terrace* & Pet Mood UI |
| **Ghost of Tsushima** *(Adjacent)* | Open World | **On-demand Guiding Wind** preserving horizon beauty and spatial curiosity | **P.I.P. Guide Arrow** summoned only when asked—keeps the `24 km` wide vista clean |
| **Loop Hero** *(Adjacent)* | Strategy / Idle | Clear **run-vs-meta separation** & exciting camp-loop investment hooks | Crisp visual tag splitting **Seed-Only** vs. **Permanent / Carryover** on every single item |

---

## 3. Unified Era-Shifting Visual Skin (One Skeleton, Three Eras)

**Rule:** Layout coordinates and muscle memory **never move** across Acts or Loops—only **material textures, corner trims, typography flair, and UI foley** evolve to reinforce *The Great Compression*:

| Era / State | UI Material & Frame Tone | Accent Glow | UI Micro-Foley |
| :--- | :--- | :--- | :--- |
| **Act I — Underworld** *(Past)* | Warm rubbed brass, dark slate card backing, parchment/vellum tooltips, thin stitched borders | Pale amber gold (`Sun-Crystal`) + seafoam | Lid *tink*, parchment slide, stone click, brass bell |
| **Act II — Overworld** *(Present)* | Scuffed brushed steel, frosted rain-glass panels, subtle blueprint ticks & street-label stamps | Electric cyan + warm sodium amber | Coil snap, muted subway beep, soft glass tap |
| **Act III — Moon** *(Future)* | Matte-white ceramic bezel, ultra-thin brushed gold hairline rules, crisp orbital grids | Silver starlight + soft violet-cyan | Clean magnetic latch, celesta ping, quiet hum |
| **Loop 6+ *Unbound*** *(Additive)* | Rotating **tri-circle wireframe** corner brackets & prismatic-gold rarity sheen | Prismatic gold + pearl-white | Layered 3-era chime harmonic |
| **Loop 10+ *Countess*** *(Optional)* | Wax-crimson accent trim inside *Echo Archive* & `G-D` anomaly screens only | Obsidian gold + arterial crimson | Suspended single clock-tick echo |

*Colorblind-Safety Lock:* Every socket, buff, rarity, and resource icon pairs **Shape + Hue + Motion** (matching `Diamond / Circle / Hex / Tri-Circle / Notched Blade / Cracked Hex`).

---

## 4. Three Selectable UI Template Directions (Options)

Choose one primary direction—or blend strengths (e.g., *Option A HUD + Option B Crafting*):

### Option A: "Diegetic Field-Pack" *(Recommended Hybrid)*
Feels like *Dead Space* meets *Stardew Valley* & *AQ3D*—grounded in Gamer's **starter visor** and **P.I.P.'s projected amber grid** from Chapter 1.
- **Pros:** Strongest immersion, honors the novel's visor/P.I.P. fiction, scales effortlessly from tight cozy inns to sweeping `24 km` canyon vistas.
- **Trade-Off:** Slightly more custom shader/animation polish needed for projected panel edges.

```text
┌─────────────────────────────────────────────────────────────────────────┐
│ [Unseen-Sun Dial] [Loop 2 · Monsoon]             [Buffs ≥60s: ◊ ● ⬡]   │
│                                                  [Sun-Marks: 412 SM]    │
│                                                                         │
│                                                                         │
│              (WIDE 24 km WORLD — CLEAN HORIZON!)                        │
│                         ✦ P.I.P. ──► [ subtle floor chevron ]           │
│                          \                                              │
│                          [Hero]   [Dynamic/Alert: ⚠ Shock 4s]           │
│                                                                         │
│ ┌─ 4 POOLS ────────────────────┐      ┌─ HOTBAR + RIG ───────────────┐  │
│ │ HP  ████████░░  Spool [● ● ○]│      │ [1][2][3][4] [Q:Era] [E:Rig] │  │
│ │ MP  ██████░░░░  [Tin: Mint]  │      │ [Tab:SoftLock]  [C:Chrono]   │  │
│ │ ST  ██████████  CHR ██████░░ │      └──────────────────────────────┘  │
│ └──────────────────────────────┘                                        │
└─────────────────────────────────────────────────────────────────────────┘
```

### Option B: "Cozy-Crisp Sandbox" *(Terraria × AQ3D × Stardew)*
Predictable, ultra-readable corner HUD with always-accessible **pinned quick-bar, minimap toggle, and clean tabbed journal**.
- **Pros:** Fastest onboarding for sandbox/MMO players; zero guesswork; easiest to build and expand in Godot 4.
- **Trade-Off:** Feels slightly more "traditional game UI" than "playable animated movie."

```text
┌─────────────────────────────────────────────────────────────────────────┐
│ [HP ████████] [Spool: 3/4]  [P.I.P.]                 [ 124m NE  Map ]   │
│ [MP ██████  ] [ST ████████] [CHR ████]               [◊ 14m] [● 8m ]    │
│                                                                         │
│                        (GAME WORLD — CENTER STAGE)                      │
│                                                                         │
│  [Tabs: Bag(I) · Gear(C) · Craft(K) · Ledger(J) · Map(M) · P.I.P.(G)]   │
│  ┌───────────────────────────────────────────────────────────────────┐  │
│  │ [1:Pick][2:Sword][3:Skill][4:Skill][5:Skill][6:Stew][7:Torch][8]  │  │
│  └───────────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────┘
```

### Option C: "Kinetic Movie-Game" *(Persona 5 × FF7 Remake × Hades)*
Ultra-minimal calm exploration HUD that **transforms dynamically** into bold, cinematic angled overlays during combat, *Chrono-Pause*, *Bram's Forge*, and *Three-Voice* beats.
- **Pros:** Unforgettable visual flair & trailer appeal; celebrates *Seed-Walker*'s "movie-game" pillar.
- **Trade-Off:** Needs strict restraint so menus stay snappy on Loop 25 without animation fatigue.

```text
┌─────────────────────────────────────────────────────────────────────────┐
│  [Quiet Exploration: auto-fades edges after 5s idle]      [◊  412 SM]   │
│                                                                         │
│                                                                         │
│                    (PURE CINEMATIC 2.5D FRAME)                          │
│                        [P.I.P. ✦ hovering near shoulder]                │
│                                                                         │
│    / HP ███████ /                          / [LMB][RMB][1-4] /          │
│   /  SP ●●●○  CHR ███ /                    /  [CHRONO-PAUSE] /          │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 5. System-by-System UI & Interaction Templates

### A. Core Combat, 4 Separated Pools & Vehicle Morph HUD
- **Strictly Separated Gauges:** **HP** (Sage Emerald), **Mana** (Soft Violet/Cobalt), **Stamina** (Amber Gold), and **Chrono-Charge** (Pearl-White / Tri-Circle) never share a single merged bar—preventing player confusion and visually reinforcing anti-exploit balance.
- **Hearth-Spool Widget:** Tactile wound-up **brass reel icon** clipped beside HP showing stored **Winds** (`● ● ● ○`) + subtle outer ring for **Spool Tension** (fills from *Sun-Ore* chips, hold braziers & interrupts—explicitly color/shape-separated from Chrono-Charge!). Hover shows active **Tin Blend** (*Mint Spark*, *Salt Cleanse*, etc.). Morphs visually into **Mint-Coil** (Act II) → **Pulse-Tin** (Act III).
- **Dual Targeting Badge:** Clean tiny pill toggle beside hotbar (`Soft Lock [AQ3D]` ↔ `Action Aim`). In *Soft Lock*, target crest shows HP, *Era* badge, and a *Slay-the-Spire*-inspired **incoming telegraph shape** hint on Elites/Bosses.
- **Vehicle Fusion Hotbar Morph:** Transforming into **Drill-Tank → Hydro-Sub / Airship → Starfighter / Rocket Mech** smoothly folds the on-foot hotbar into a **heavy chamfered chassis bar** echoing your equipped weapon family (`Pick-Axe` → ramming bore; `Staff` → lock-on plasma volleys) with **Fuel/Boost** replacing Stamina.
- **Wax & Wane World Feel Indicator:** No ugly spreadsheet numbers—instead, a tiny optional **zone threat chevron** (`Green/Amber/Crimson`) on the map and gate console showing **Plateau ("Overpower!")** vs. **Climb ("Upgrade Ahead!")** status so gearing up feels visibly rewarding.

### B. *Chrono-Pause* Tactical Overlay *(FF7 Remake × V.A.T.S.)*
- Smoothly ramps time `1.0 → 0.08`, softens audio with a low-pass filter + **polite glass chime**, and drops a crisp circular **Queue Ring** around the hero:
  - **2–3 Action Slots** (chain weapon skills + *Era-Shift* swap + *P.I.P.* scan/interrupt pulse).
  - **Weak-Point Markers** directly on enemy sprites (highlighted sharper if *Eyes* implant is installed!).
  - **Loop 4+ *Calder Vail* Override Tell:** Golden spectacles corner brackets snap inward with a dry glass *tink* when the Architect steps *inside* your pause!

### C. Inventory, `14+2` Gear Slots, Sockets, `11` Body Implants & Data-Cubes
Three layout options for this flagship screen:

| Layout Option | Structure | Best Strength |
| :--- | :--- | :--- |
| **1. Split Brass Ledger *(Recommended)*** | Left: **Live articulated Paper-Doll** (`6 Armor + 2 Weapons + 8 Jewelry` arranged physically around hands/neck). Right: **Tabbed Drawer** (`Pack 12–24` · `Data-Cubes` · `11 Implants` · `Transmog/Dyes`). | Shows *AQ3D* cosmetics & **Hand Polarity** instantly without crowding text. |
| **2. Radial Body Wheel** | Centered hero; inner ring = Armor/Weapons, outer ring = `L1/L2` vs. `R1/R2` Rings, Amulet, Trinkets, Charm; toggle flips to an **Anatomical Silhouette** for the `11` implants. | Gorgeous controller/Steam Deck feel; reinforces "my hero is the build." |
| **3. Classic ARPG Grid + Sidebar** | *Diablo*-style dense grid showing all `24` pack slots, Cubes, sockets, and full stat breakdown simultaneously on one desktop-first screen. | Maximum speed for loot-sorting veterans on PC mouse/keyboard. |

**Must-Have Visual Rules Inside Inventory (All Options):**
- **Carryover Signifiers (Permanent vs. Seed-Only):** Small brass **Anchor Pip** marks what survives Seed Migration automatically (`16 Equipped`, `11 Implants`, `Vehicle Core`, `Blueprints/Recipes`) vs. crisp **Pack Tag** (`12–24 Active Slots`) vs. faded **Seed-Local** outline (chests/loose SM).
- **Hand Polarity Links:** Subtle visual brackets label **Left Hand (`L1/L2` — Action/Output)** and **Right Hand (`R1/R2` — Guard/Sustain)** with a glowing connector thread when a **Matched Cross-Pair** activates!
- **Colorblind-Safe Sockets:** Inline `Diamond / Circle / Hex / Tri-Circle Prism` cutouts right on item cards—with hover tooltip showing `Shape Match +15%` or `Runic Resonance` pairing.
- **11-Part Implant Silhouette + Resonance Load Meter:** Human-shaped blueprint highlighting **Brain, Eyes, Ears, Mouth, Lungs, Heart, Muscles, Arms, Legs, Hands, Feet** with a single readable horizontal gauge:
  - `0–100%` **Stable** (soft emerald/gold) · `101–125%` **Hum / Overclocked** (cyan pulse) · `>125%` **Architect Beacon** (glitch-crimson + tiny golden spectacles warning icon!).
- **Data-Cube Compression Tray:** Clicking a `Mk. I / II / III / IV` cube flips open a dedicated **nested drawer** displaying remaining slots (`16 Raw` / `12 Any` / `6 Relics or 1 Blueprint` / `Full Loadout+Blueprint`), with non-nesting icons visually crossed out and a *"Requires Bram's Anvil"* stamp on `Mk. I` in the wilds.
- **Durability Clarity:** At `0%`, gear never disappears—it gains a subtle **Dulled/Scuffed edge icon** (`-20%` badge, *"Free 50% Patch at any Anvil"*).
- **Wardrobe & Expression Tab:** *Quick-Outfit Presets*, **Dye Vials**, *Achievement Titles*, and the **Emote Wheel** (triggers *Free Guy*-style NPC tavern reactions!).

### D. The 60-Second *Seed Migration* Packing Console *(Act III Climax)*
The emotional centerpiece of *Seed-Walker*—designed so players feel **dramatic agency, never cheated by UI fumble**:
```text
┌─────────────────────────────────────────────────────────────────────────┐
│  ▲ SEED MIGRATION LOCKDOWN                       [ 00:47 ]  [Pause*]    │
│  "Pack light. Carry proof they knew you."                               │
├──────────────────────┬─────────────────────────┬────────────────────────┤
│ SAFE AUTOMATIC       │ ACTIVE BACKPACK (18/24) │ DATA-CUBE CRATES       │
│ (Already Locked!)    │ [Drag / Shift-Click]    │ [Mk.II Alloy: 9/12]    │
│ ✓ 16 Equipped Gear   │ ┌──┬──┬──┬──┬──┬──┐     │ [Mk.III Quantum: 4/6]  │
│ ✓ 11 Body Implants   │ │  │  │  │  │  │  │     │                        │
│ ✓ Vehicle Core       │ └──┴──┴──┴──┴──┴──┘     │ (Wiped Bank Preview:   │
│ ✓ Recipes & Mastery  │  Click item to preview  │  dimming softly →      │
│ ✓ Transmog Look      │  "Save to Pack"         │  "Time-Echo Eligible") │
├──────────────────────┴─────────────────────────┴────────────────────────┤
│  LIVED WARMTH ARCHIVED: Bram · Saffron · Toby · Vex  [ LAUNCH SEED ► ]  │
└─────────────────────────────────────────────────────────────────────────┘
```
- **Smart Auto-Safeguards:** Everything equipped/installed is **visibly stamped ✓ SAFE** so players don't panic-drag their own boots.
- **Quick-Sort & Smart Buttons:** One-click `"Pack Favorites"` (pre-tagged during Act III!) and `"Fill Mk. II Cube"`.
- **Optional Accessibility Setting (`*Pause`):** Defaults to thrilling **60s real-time countdown** on normal runs, with a player-controlled **Relaxed Packing** toggle (freezes timer while still preserving the atmospheric crumbling Moon VFX and audio!) so players stay in charge.

### E. Stores, Crafting, Appraisal, Forge & Cooking Menus
- **Integrated *Monster Hunter*-Style Vendor & Forge (`Pick & Cloak` / `Bram`):** Side-by-side **Recipe/Upgrade Tree + Material Checklist + Live Character Preview Mannequin** (with `Sun-Marks` / `Cred-Chips` / `Prism-Scrip` showing clear **Flat Basic** vs. **Scaled Luxury** tags).
- **Bram's Two-Button Anvil Ritual:** Big friendly **`Free Patch → 50%`** beside tactile **`Honed Polish → 100% (+5% Edge)`** with sparks and anvil *clang* juice!
- **Orin's Appraisal Desk (`Diablo 1` Reveal):** Unidentified drops sit face-down as wax-sealed parcels (`Free P.I.P. Slow Scan` vs. `Instant Batch ID`). Clicking to appraise flips the card with a rarity-matched **Soundscape sting** (*Magic twin-chime · Cursed bowed dissonance · Unique gold bell · Sovereign 3-era chord*).
- **Town Kitchen vs. Wilds Campfire Cooking:**
  - *Wilds Campfire:* Compact road-ration card clearly labeled **`Basic Cap · ×1`** with a single instant **`Let It Cool`** button.
  - *Town Kitchen / Anchor Terrace Hearth:* Unlocks **Cooking Pot slot**, **Tin Blend refresh**, full `Plain → Sovereign` quality bar, and side-by-side choices:
    - **`Let It Cool` *(Instant / Reliable `×1`)* **
    - **`Lock In` *(Optional Simmer Ring)*:** A warm hearth-beat ring aligned to the tavern lute/bubbling audio—hit the golden sweet spot for **Bonus Quality + Extra Servings + Ingredient Save!**
- **Salvage & "Future Value" Tags:** Items later prized in the *Loop 3+ Housing & Pet* system display a gentle tiny **Sprout/Pelt tag** (*"Keep for Homestead/Pets"*) once unlocked so surplus loot transforms from junk into treasure!

### F. Instanced Hubs, Diegetic Dungeon Gates & *Outer Wilds* Rumor Map
- **Diegetic Dungeon Gate Consoles (`G-A`, `G-B`, `G-C`, `G-D`):** Approaching *The Basalt Maw* winch bell, *Sunken Weir* rune-dial plinth, or *Split-Bulkhead* pressure terminal opens a tactile world-matched dial panel with **4 crisp knobs**: `Difficulty` · `Depth (2–5+ floors)` · `Weather Drift (L2+)` · `Era-Shift (Past/Present/Future)` — plus a **Loot Odds Preview** and *Plateau/Climb* indicator!
- **Flagon Contract Board & Rumor Table:** Visual chalk-card pins showing bounties, *Vex* ghost race splits, and settlement standing (*Geode-Hearth*, *Spore-Mire*, *Cinder-Shelf*, *Glass-Weir*, *Silt-Cross*).
- **Dual-Tab Cartography & *Outer Wilds* Rumor Map (`M`):**
  1. **Atlas Tab (`24 km` Basin):** Layered vertical elevation contours, **Way-Lantern Pylons** (1-click instant fast travel!), *Friendly Camps*, *Enemy Holds*, *Vex* race flags, and **custom P.I.P. Pin Beacons**.
  2. **Rumor / Clue Web Tab *(Outer Wilds-Inspired)*:** Node-and-string corkboard (*echoing Prof. O. Rinn's loft!*) linking **Tri-Circle Doors**, **Sector 01 columns**, **4-Note Melody fragments**, **Golden Spectacles sightings**, and *Architect Margin Notes*—marking unfinished leads with a subtle **`?` ("More to uncover")**, never spoiling answers!

### G. Three-Voice Narration & Living Dialogue UI
Visual separation lets players absorb rich lore **in 2 seconds without text walls**:
- **1. Hero Inner Thoughts:** Quiet slim bottom ribbon, warm amber vertical bar, italic serif, **5–9 words max**, auto-fades cleanly without blocking movement.
- **2. P.I.P. Mind-Read Riff:** Rounded corner bubble floating gently near P.I.P.'s position, soft clockwork chirp, playful icon expression (*Startled / Proud / Sheepish / Brave*).
- **3. The Unseen *"Watcher"* Narrator:** Centered letterboxed literary card with wide-tracked serif type and slow audio swell—used strictly for boss intros, landmark reveals, and Act transitions. On **Loop 2–3+**, subtle hair-thin golden frame glints begin echoing *Calder Vail*'s stationery!
- **NPC Interaction & `Sit / Chat / Share` Prompt:** Clean dialogue portrait + tiny **Warmth Heart pip** + **Gossip Tag** when news traveled along *Maren*'s caravans (*"Heard from Bram!"*). Clicking `Sit / Share` lets players linger without a quest icon.

### H. Loop 3+ Expansion UI *(Anchor Terrace & Pet Menagerie)*
- **Zero Clutter in Loops 1–2:** Stays completely hidden until P.I.P. unlocks the **Pocket Homestead Key**.
- **Homestead Build Deck:** Snap-grid placement bar pulling directly from the **Homestead Shed**, showing **Anchor Budget (`3 → 8` heirlooms)** and **Home Resonance** meter.
- **4-Slot Pet Tack Bench & Incubator Shrine:** Lightweight creature cards showing **Collar · Pack · Flair Hat · Toy**, Mood meter, Bond XP curve, and a warm **Temperature Dial** inside the Stone Incubator Shrine (tinted for *Static / Spore / Prismatic* egg hints!).

### I. Encouraging Playthrough Attempts *(Hades × Balatro × Free Guy)*
To make every reset, death, and Loop transition feel **uplifting and exciting**:
- **Gentle Rescue Vignette (HP → 0):** Never a harsh red `"GAME OVER"`. A warm 2–3 second flare cut (*Hobb's blanket / Maren's lizard / Vex grumbling*) shows **what stayed safe** (`✓ Gear · ✓ Implants · ✓ Mastery · ✓ Recipes`) and only notes the gentle fee (`-15% loose SM`, `0` if `<40 SM`).
- **Lived-Warmth Seed Summary (End of Loop):** Celebrates *both* stats and heart—**Mastery Ranks Gained**, **New Recipes & Clues Found**, **Deepest Floor**, **Favorite Companion/Weapon**, **Townsfolk Moments Archived**, and a crisp **"What Unlocks Next Loop!"** teaser card (*e.g., Loop 2: Displaced Weather & Déjà Vu · Loop 3: Tri-Circle Doors & Anchor Terrace · Loop 6: Unbound Tier*).
- **Micro-Milestone Toasts:** Non-intrusive banner pops celebrating *Weapon Mastery `Lv 10 / 50 / 100`*, *Settlement Standing Up*, and *Socket Resonance First-Discovery*.

---

## 6. Dedicated Spec: P.I.P. Interactive Guide & Directional Arrow System

> **Core UX Rule:** P.I.P. is **never Navi/Fi**—no nagging pop-ups, no forced camera hijacks, no patronizing puzzle spoilers. Guidance is **100% player-summoned**, earnest, and brimming with *Butters*-sweet charm!

### A. Activation Triggers (Multi-Input & Zero Accidental Firing)

```text
  [Player Input]                       [Immediate Affordance]          [Action]
 ┌─────────────────────────────┐      ┌──────────────────────────┐    ┌──────────────────────────┐
 │ Mouse Hover on P.I.P.       │ ───► │ P.I.P. perks up, smiles, │ ─► │ Dwell complete (0.75s*): │
 │ (forgiving +12px hitbox!)   │      │ soft halo ring fills     │    │ Fires Guide Pulse+Arrow! │
 ├─────────────────────────────┤      ├──────────────────────────┤    ├──────────────────────────┤
 │ Double-Click / Double-Tap   │ ───► │ Instant happy chirp +    │ ─► │ Immediate Guide Arrow    │
 │ directly on P.I.P.          │      │ lantern spin!            │    │ (bypasses dwell timer)   │
 ├─────────────────────────────┤      ├──────────────────────────┤    ├──────────────────────────┤
 │ Keyboard / Controller       │ ───► │ Hold [G] / D-Pad Up      │ ─► │ Same Guide Pulse + Arrow │
 │ (Steam Deck / Accessibility)│      │ (matches mouse parity)   │    │ (no mouse required!)     │
 ├─────────────────────────────┤      ├──────────────────────────┤    ├──────────────────────────┤
 │ Right-Click / Long-Press    │ ───► │ Compact P.I.P. Radial    │ ─► │ Guide · Scan ID · Pin ·  │
 │ on P.I.P. (Optional)        │      │ Ring Menu                │    │ Snack · "Quiet Mode"     │
 └─────────────────────────────┘      └──────────────────────────┘    └──────────────────────────┘
  *Configurable dwell slider: 0.4s / 0.75s (default) / 1.2s / Off (double-click only)
```

- **Smart Hitbox Forgiveness:** P.I.P. bobs gently in 2.5D space, so their interactive collider uses a **padded screen-space bubble** (`+12–16 px` margin) and gently **steadies/slows bobbing** the instant the cursor touches them so players never chase a moving target!
- **Combat Guardrail:** During active boss swings or locked clicks, hover-dwell pauses briefly so frantic mouse fighting doesn't accidentally spam arrows—**double-click or `[G]` still works instantly anytime**.

### B. State Machine & Audio/Visual Personality Flow

```text
  ┌──────────────┐   hover / focus    ┌───────────────────┐  dwell done OR   ┌──────────────────┐
  │  IDLE ORBIT  │ ─────────────────► │ CURIOUS CHARGE    │  double-click    │  PING CAST       │
  │ (soft float) │ ◄───────────────── │ (halo ring fills, │ ───────────────► │ (wing pop, beam, │
  └──────────────┘   cursor leaves    │  earnest tilt)    │                  │  warm chime!)    │
         ▲                            └───────────────────┘                  └────────┬─────────┘
         │                                                                            │
         │ fade after 8s* / arrival / re-trigger cancel                               ▼
  ┌──────┴───────────────┐                                                   ┌──────────────────┐
  │  DISMISS / ARRIVAL   │ ◄──────────────────────────────────────────────── │  ARROW ACTIVE    │
  │ (proud little cheer  │     target reached within threshold               │ (world + edge    │
  │  or polite tuck-in)  │                                                   │  direction guide)│
  └──────────────────────┘                                                   └──────────────────┘
```

- **Default Duration:** Arrow stays crisp for **`8 seconds`** (or until the player toggles it off, reaches the target, or requests a **Sticky Pin** for long `24 km` treks—player choice!).
- **Micro-Lines (Subtle, Non-Blocking, Cooldown-Gated):** Never fires every single click—occasionally pops a tiny 4–7 word P.I.P. grin (*"This way, pal!"*, *"Ooh, shiny lead!"*, *"Right past the mossy bits!"*), shifting playfully in **Loop 2+** (*"Oh biscuits, I already knew that turn!"*) or apologetically in **Static Tempest** (*"Uh—my needle's got the hiccups!"*).
- **Optional Repeat Trigger Behavior:**
  - *1st Trigger:* Points to **Primary Progress Target** (Story / Active Tracked Goal).
  - *2nd Trigger within 4s:* Cycles cleanly to **Secondary Contextual Target** (e.g., *Nearest Way-Lantern / Hearth / Camp*, or *Dungeon Exit / Secret Cracked Wall*)—so double-triggering feels clever!

### C. Three Directional Arrow Visual Options (Pick One or Combine)

1. **Option 1 — Lantern-Beam & Floor Ribbon *(Dead Space × Ghost of Tsushima — Recommended)***
   P.I.P. projects a warm translucent beam from their lantern that curls onto the voxel ground as **3–5 drifting chevrons** pointing toward the objective, tapering gently into the horizon—keeping the hero's face and overhead sky 100% clean.
2. **Option 2 — Scout Dash + Floating Compass Arrow *(Ori × Modern Waypoint)***
   P.I.P. excitedly darts a few meters ahead along the target vector, hovers briefly, and renders a crisp **floating directional chevron + distance pip** (clamping neatly to the screen edge if the goal is off-camera).
3. **Option 3 — Visor Edge Arc *(Ready Player One Minimalist)***
   A sleek curved indicator arc appears around the hero's feet or viewport edge with a tiny triangular pointer—zero world particles, ideal for players who pick **Icons Only / Minimal VFX** accessibility mode.

### D. Era & Loop Visual Evolution of the Guide Arrow
- **Act I (*Underworld*):** Warm amber **Sun-Crystal ray** + tiny drifting fairy-motes + soft brass compass chime.
- **Act II (*Overworld*):** Sleek **cyan-amber holographic chevron** + crisp HUD distance stamp + drone telemetry ping.
- **Act III (*Moon*):** Minimalist **silver-white orbital vector** + gentle zero-G starlight line + celesta tick.
- **Loop 6+ (*Unbound*):** Rotating **tri-circle prism arrowhead** (briefly fractures into crimson/gold static whenever *Calder Vail* interferes on Loop 4+!).

### E. Future-Proof Target Resolution Hook (Ready for Real Maps)
Until actual `24 km` scenes and procedural dungeons are authored, P.I.P.'s arrow system consumes a clean, map-agnostic **`GuideTargetResolver`** interface returning `{ world_pos, label, category, confidence }`:
1. **Explicit Player Pin** *(highest priority — player owns the map!)*
2. **Tracked Quest / Active Story Objective** *(e.g., Next Gate `G-A/B/C`, `Shaft 3`, `Bedrock Sanctum`)*
3. **Contextual Safety / Dungeon Exit** *(when low HP/no Winds → nearest Hearth; inside cleared dungeon → stairs/exit)*
4. **Nearby Secret Wink** *(subtle optional amber sparkle ping when *Eyes* implant or *Pipe-Wisp* pet spots a cracked wall)*
5. **Fallback Grace** *(if no active goal exists—e.g., free sandboxing—P.I.P. gives a bashful shrug: `"Wherever looks fun, pal!"` and drops a gentle horizon star toward the nearest unlit **Way-Lantern**).*

---

## 7. Next Steps & Proposed Example UI Renders

Once we review this blueprint and lock your preferred options above, we can either **refine any section together** or **generate visual concept UI mockups** (using our image pipeline) to inspect the look and feel before any Godot 4 UI work begins. Suggested starter render pack:

1. **Wilds Gameplay Frame + P.I.P. Guide Arrow** (showing the wide `24 km` Act I vista, *Unseen-Sun* godrays, 4 separated pools, Hearth-Spool, hotbar & active P.I.P. directional ribbon).
2. **Inventory, `14+2` Gear Paper-Doll, Sockets & `11` Body Implants** (showing *Hand Polarity*, colorblind-safe socket shapes, *Resonance Load* gauge & *Data-Cube* drawer).
3. **Instanced Hub & Town Kitchen (`The Amber Flagon`)** (showing tight cozy POV, `Let It Cool` vs. `Lock In` cooking ring, *Three-Voice* narration cards & *Bram/Saffron* style panel).
4. **Dual-Tab Atlas & *Outer Wilds* Rumor Map** (linking *Geode-Hearth*, *G-A/B/C*, *Tri-Circle Doors*, and *Golden Spectacles* clues).
5. **Act III 60-Second *Seed Migration* Console** (showing the thrilling *Safe Automatic* vs. *Active Pack* vs. *Data-Cube* packing screen).
