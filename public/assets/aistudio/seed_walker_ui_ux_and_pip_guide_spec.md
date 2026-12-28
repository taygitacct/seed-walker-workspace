# PROJECT: SEED-WALKER — UI/UX, WORLD INTERACTION & P.I.P. GUIDE SPEC

**Document Type:** Locked Pre-Production UI/UX Blueprint (HUD, Menus, Migration Safety & P.I.P. Guide Spec)  
**Template Direction:** **Diegetic Field-Pack (Option A-Leaning) × Cozy-Crisp Accessibility & Expandable Quick-Tabs (Option B)**  
**Inventory & Build Archetype:** **Live Paper-Doll Stage** + Expandable Tabbed Drawer (`Pack` · `Cubes` · `11 Implants` · `Transmog`)  
**P.I.P. Guide Mechanic:** **The Lantern-Line & Visor Compass** *(On-Demand Hybrid: Scout-Hop + Floor Ribbon + Edge Arc w/ ▲/▼ Elevation Notch)*  
**Status:** Locked Blueprint v1.0 (Pre-Godot 4 UI Pass · Out-of-Game Menus & Auto-Save Pending)

---

## 1. EMOTIONAL NORTH STAR: AGENCY, OWNERSHIP & "ONE MORE LOOP"

Every interface and interaction in *Seed-Walker* reinforces four player feelings rooted in the *Master Spec*, *World Rules*, and companion novel:

| Core Feeling | UI & Interaction Guarantee | *Seed-Walker* Anchor |
| :--- | :--- | :--- |
| **In Charge** | Zero forced interruptions, toggleable assists, player-summoned guidance, manual Story & Loop gates | Dual targeting (`Soft Lock` ↔ `Action Aim`), optional `Chrono-Pause`, on-demand **P.I.P.** arrow, **`Let It Cool`** default vs. **`Lock In`** timing beat, pre-Migration **First-Time Pause & Warning Gate** |
| **Ownership** | Visible layered identity, tactile gear/tools that age with you, safe experimentation | **Live Paper-Doll Stage** (*AQ3D*-style cosmetics & dyes), `14+2` slots + `11` body implants, *Hearth-Spool* evolving across eras, *Loop 3+ Anchor Terrace* & Pet Tack |
| **Accomplishment** | Readable *Climb → Plateau* payoffs, tactile reward juice, enduring prestige | *Wax & Wane* zone chevron, **Tier 0–5 Buff VFX**, *Diablo 1* appraisal card-flip reveals, **never-breaking gear** (`50%` free patch → `100% Honed Polish`), prestige weapon trails |
| **Keep Going (Loop Heart)** | No run ever feels wasted; resets celebrate lived warmth & relationships | Zero starvation, warm rescue vignettes (`<40 SM` = `0` loss), permanent **Mastery / Recipes / Implants / Blueprints**, **Lived-Warmth Seed Summary** |

---

## 2. CROSS-GENRE BENCHMARK SYNTHESIS (RETRO → MODERN → ADJACENT)

* **Retro Foundations:** *Secret of Mana* (**Ring Menu** centered on hero for Emotes / P.I.P. / Era-Shift / Rig morph) · *Chrono Trigger* (crisp zero-clutter transitions) · *Diablo I & II* (tactile item frames, *Unidentified* reveal suspense, belt-slot recovery, geometric sockets) · *EarthBound / FFVI* (heartfelt shop copy, "be the vehicle" hotbar morph).
* **Modern RPG & Sandbox Pillars:** *Terraria* (station-aware crafting & crisp food icons) · *AQ3D* (soft lock-on, `4–6` skill rhythm, live mannequin cosmetics) · *FF7 Remake* (tactical slow-mo **Chrono-Pause** keeping the world alive) · *Monster Hunter World* (goal-oriented Smithy checklists & live previews + radial wheels) · *FFXIV* (**Dual-Track Buffs**) · *Dead Space* (**diegetic visor/projector UI** matching Gamer's starter visor & P.I.P.'s amber grid).
* **Outside-the-Genre Inspirations:** *Persona 5* (era-styled kinetic menu identity) · *Outer Wilds* (**Rumor-Mode Ship Log** mind map for `Sector 01` & *Tri-Circle Doors*) · *Tunic* (collectible manual feel for *Torn Recipe Slips* & *Margin Notes*) · *Hades* (encouraging retry loops & upfront gate modifier icons) · *Balatro* (tactile combo/upgrade "juice") · *Stardew Valley* (cozy relationship hearts & daily rhythm) · *Ghost of Tsushima* (on-demand guiding cues preserving wide horizons) · *Loop Hero* (crisp visual tag splitting **Permanent/Carryover** vs. **Seed-Only**).

---

## 3. LOCKED VISUAL DIRECTION: ERA-SHIFTING "DIEGETIC FIELD-PACK" (A+B HYBRID)

### Layout Invariant
**Spatial coordinates and muscle memory never move** across Acts or Loops—only **material textures, trims, typography accents, and UI foley** shift with *The Great Compression*:

| Era / State | Frame Material & Backdrop | Accent Glow | Micro-Foley |
| :--- | :--- | :--- | :--- |
| **Act I — Underworld** *(Past)* | Rubbed antique brass, dark slate glass, stitched vellum parchment | Pale amber gold (`Sun-Crystal`) + seafoam | Lid *tink*, parchment slide, brass bell |
| **Act II — Overworld** *(Present)* | Scuffed brushed steel, frosted rain-glass, blueprint tick lines | Electric cyan + sodium amber | Coil snap, muted tram beep, glass tap |
| **Act III — Moon** *(Future)* | Matte-white ceramic bezel, brushed-gold hairlines, orbital grid | Silver starlight + soft violet-cyan | Magnetic latch, celesta ping, quiet hum |
| **Loop 6+ *Unbound*** *(Additive)* | Rotating **tri-circle wireframe** corner brackets & prismatic sheen | Prismatic gold + pearl-white | 3-era chime harmonic |
| **Loop 10+ *Countess*** *(Optional)* | Obsidian-crimson wax trim inside *Echo Archive* & `G-D` anomaly UI | Arterial crimson + obsidian gold | Single suspended clock-tick |

*Colorblind-Safety Lock:* Every socket, buff, rarity, and resource icon pairs **Hue + Shape + Motion** (`Diamond / Circle / Hex / Tri-Circle / Notched Blade / Cracked Hex`).

### Hybrid A+B HUD Blueprint (`Option A` Diegetic Core + `Option B` Expandable Quick-Tabs)
* **Top-Left:** Compact **`Unseen-Sun` 24-min Dial** + `Loop / Weather` status pill (dormant on Loop 1; shows *Humid Drift / Monsoon / Gale Squall / Static Tempest* on Loop 2+).
* **Top-Right:** **Track A — Long-Term Buffs (`≥60s`)** with geometric shapes & tier pips + currency counter (`Sun-Marks` / `Cred-Chips` / `Prism-Scrip`).
* **Lower-Left:** **4 Strictly Separated Resource Pools** (`HP` Sage Emerald · `MP` Soft Violet · `ST` Amber Gold · `CHR` Pearl-White) beside the tactile **Hearth-Spool** brass reel (`Winds` pips + separate outer **Spool Tension** ring + active **Tin Blend** tag; evolves to *Mint-Coil* → *Pulse-Tin*). **Track B — Dynamic Buffs & Override Debuffs (`<30s`)** anchor immediately above this cluster.
* **Lower-Right:** Angled diegetic **Hotbar** (`1–4` tool/weapon skills + `Q: Hearth-Spool` + `R: Era-Shift` + `F: Chrono-Pause` + `V: Vehicle Rig`) + clean `Soft Lock ↔ Action Aim` badge.
* **Bottom-Edge Micro-Strip *(Option B Accessibility & Expandability)*:** Ultra-thin, collapsible quick-tab bar (`Bag [I]` · `Gear [C]` · `Craft [K]` · `Journal [J]` · `Map [M]` · `P.I.P. [G]`) with empty expansion socket for Loop 3+ **`Home / Pets`** once unlocked—keeps first-time players effortless without crowding the `24 km` horizon! *(Full KBM + Controller bindings locked in `seed_walker_core_qol_and_controls_spec.md`.)*

---

## 4. SYSTEM-BY-SYSTEM UI ARCHITECTURE

### A. *Chrono-Pause* & Vehicle Morph HUD
* **Chrono-Pause (`1.0 → 0.08` Slow-Mo):** Opens a floating circular **Queue Ring** (`2–3` chained skills + *Era-Shift* swap + *P.I.P.* scan/interrupt) and highlights weak points (*Eyes* implant amplifies contrast). On **Loop 4+**, *Calder Vail*'s **Golden Spectacles** corner brackets snap inward with a dry glass chime on pause overrides!
* **Vehicle Fusion Morph:** Transforming into **Drill-Tank → Hydro-Sub / Airship → Starfighter / Rocket Mech** folds the on-foot hotbar into a chamfered chassis bar echoing your equipped weapon family, replacing `ST` with **Boost / Fuel**.

### B. Flagship Screen — **Live Paper-Doll Stage** (`14+2` Gear, `11` Implants & Data-Cubes)
* **Left-Center (*Live Paper-Doll Stage*):** Spacious spotlight showcasing the articulated 2.5D hero sprite (live cosmetic & dye updates, rotate/inspect, **Quick-Outfit Presets**) framed cleanly by:
  * **6 Armor Slots** (`Hat`, `Chest`, `Gloves`, `Pants`, `Boots`, `Back`) + **2 Weapon/Tool Slots** (`Main-Hand`, `Off-Hand`)
  * **8 Jewelry Slots** with color-coded **Hand Polarity brackets** (**Left Hand `L1/L2` — Action/Output** in warm ember vs. **Right Hand `R1/R2` — Guard/Sustain** in cool cyan, glowing thread on matched Cross-Pairs!), `Amulet`, `2 Trinkets` (soft-cap lockout ring), and `Charm`
  * Tiny **Anchor Checkmarks** confirming automatic Seed Migration carryover + inline geometric **Socket Pips** (`Diamond / Circle / Hex / Tri-Circle Prism`) + **Dulled `0%` scuff icon** (never breaks permanently!)
* **Right-Hand Expandable Tabbed Drawer:**
  * **`Pack (12 → 24 Slots)`** — Base + *Subspace Strap* grid with `Seed-Local` vs. `Pack-Safe` signifiers & *Future Homestead* sprout tags (Loop 3+)
  * **`Cubes`** — Nested **Data-Cube Compression Tray** (`Mk. I Brass: 16 Raw / Anvil Only` · `Mk. II Alloy: 12 Any` · `Mk. III Quantum: 6 Relics or 1 Blueprint` · `Mk. IV Prism-Cube`), non-nesting icons visually locked
  * **`Implants (11 Parts)`** — Minimalist anatomical blueprint silhouette lighting **Brain, Eyes, Ears, Mouth, Lungs, Heart, Muscles, Arms, Legs, Hands, Feet** above the horizontal **Resonance Load Gauge** (`0–100% Stable` · `101–125% Hum / Overclocked` · `>125% Architect Beacon` w/ Golden Spectacles warning)
  * **`Transmog`** — *AQ3D*-style Wardrobe Archive, **Dye Vials**, *Achievement Titles*, and **Emote Wheel** config

### C. Hubs, Crafting, Appraisal, Cooking & *Outer Wilds* Rumor Map
* **Vendor & Forge (`Pick & Cloak` / `Bram`):** *Monster Hunter*-style material checklist + live mannequin preview + clear **`Flat Basic`** vs. **`Scaled Luxury`** currency tags + dedicated **`Buyback` tab** (`100%` exact refund, last **`20`** sold items persisted in `live_save.json`, instant **`Undo Last Sale`** prompt, and hold-to-sell guard on `Unique / Sovereign / Anchored` gear!). *Bram*'s Anvil displays two unmistakable actions: **`Free Patch → 50%`** beside **`Honed Polish → 100% (+5% Edge)`**.
* **Orin's Appraisal Desk:** *Diablo 1* face-down wax-sealed parcels (`Free P.I.P. Slow Scan` vs. `Instant Batch ID`) flipping with rarity-matched Soundscape stings.
* **Cooking (`Town Kitchen` vs. `Wilds Campfire`):** Wilds shows a compact **`Basic Cap · ×1`** card with instant **`Let It Cool`**. Town Kitchen / Anchor Terrace adds the **Cooking Pot slot**, **Tin Blend refresh**, `Plain → Sovereign` rarity bar, and **`Lock In`** (optional warm circular timing ring synced to hearth audio!).
* **Diegetic Dungeon Gate Consoles (`G-A / G-B / G-C / G-D`):** Monumental threshold dial UI exposing **4 knobs** (`Difficulty` · `Depth` · `Weather Drift` · `Era-Shift`) plus loot-odds preview & *Wax & Wane* `Climb / Plateau` chevron.
* **Dual-Tab Cartography & Rumor Ledger (`M`):**
  1. **`24 km` Atlas Tab:** Elevation contours, **Way-Lantern Pylons** (1-click instant fast travel), *Camps*, *Enemy Holds*, *Vex* ghost race splits, and custom **P.I.P. Pin Beacons**.
  2. **Rumor Mind-Map Tab (*Outer Wilds*-Inspired):** Node-and-string corkboard linking `Sector 01`, *Tri-Circle Doors*, *4-Note Melody*, **Golden Spectacles** sightings, and *Architect Margin Notes*—unfinished threads show a subtle **`?` ("More to explore")**.
* **Three-Voice Narration & Living Dialogue:** Distinct typography for **Hero Inner Thoughts** (slim amber-barred italic whisper ribbon, `5–9` words), **P.I.P. Mind-Read Riff** (friendly floating corner bubble + clockwork chirp), and **The Unseen *"Watcher"*** (centered wide-tracked serif card, gaining subtle *Calder Vail* gold-glass echoes in Loop 2–3+). NPC dialogs feature **Warmth Heart pips**, `Sit / Chat / Share`, and **Cross-NPC Gossip tags**.
* **Loop 3+ Expansion Tabs *(Hidden in Loops 1–2)*:** *Anchor Terrace* Homestead grid (`Anchor Budget 3 → 8` + `Home Resonance`) + **4-Slot Pet Tack Bench** & **Stone Incubator Shrine** temperature dial.

---

## 5. SEED MIGRATION SAFETY, PRE-RESET PAUSE & AUTO-SAVE HOOK

Because *Seed-Walker*'s Act III **Seed Migration** wipes bases/chests while keeping active gear & pack, player trust is paramount:

### First-Time Pre-Migration Sequence (Locked Requirement)
1. **Automatic Safety Checkpoint (`pre_migration_autosave`):** The moment the player beats *Echo-Vex* and interacts with the **Migration Console**, the engine immediately writes a locked **Pre-Migration Auto-Save** *before* any timer ticks—visually confirmed with an emerald **`✓ AUTO-SAVED`** badge.
2. **First-Completion Pause & Warning Gate:** Exclusively on **Loop 1 completion** (and skippable/re-toggleable anytime later), the game **pauses cleanly before starting the countdown** and presents a calm, unmistakable warning card:
   * Explains plainly: *The current world, chests, and bases will reset into a brand-new Seed (`#002`).*
   * Reassures what stays safe automatically: **`16 Equipped Gear · 11 Body Implants · Vehicle Core · Learned Recipes · Mastery XP · Transmog Look`** — plus everything inside your **Active Backpack (`12–24`)** and **Data-Cubes**.
   * Offers an immediate inline toggle right inside the warning card: **`Enable Safe Packing Mode (Paused / Relaxed Timer)`** — synced directly to the future Out-of-Game **Options Menu** so cautious players never lose something precious to panic or fumble!
3. **The Packing Console (3 Clear Columns):**
   * **Column 1 — `SAFE AUTOMATIC` (Locked ✓):** Read-only reassurance list showing equipped gear, implants, vehicle core, recipes, and Mastery.
   * **Column 2 — `ACTIVE PACK (X/24)`:** Crisp slot grid with **`Pack Favorites`** and quick `Shift-Click / Drag` actions.
   * **Column 3 — `DATA-CUBES`:** Direct expansion drawers for `Mk. I / II / III / IV` cubes above a dimmed *"Wiped Base Preview — Time-Echo Eligible"* note.
   * **Footer:** **`WARMTH ARCHIVED`** (cast names saved to the Seed Engine) + **`LAUNCH SEED ►`**.
4. **Loop Summary & Encouraging Retry:** Immediately after launch (or after a gentle HP-`0` rescue vignette), displays a warm **Lived-Warmth Summary** celebrating Mastery kept, clues discovered, NPC bonds, and **next-Loop unlocks**—never a punishing "Game Over."

### Backlog Hook: Out-of-Game Menus & Auto-Save System *(Next Design Pass)*
* **Title / Landing Screen & Out-of-Game Options Menu** (will house: *Safe Packing Mode* toggle, *P.I.P. Dwell Duration*, *Reduced Rain/Flash*, *Own/Ally Buff VFX* sliders, *Colorblind Shapes*, *Key Rebinds*, and *UI Scale*).
* **Auto-Save & Checkpoint Architecture** (`live_save.json` atomic commit + `meta_archive.json` at Migration + locked `pre_migration_autosave` slot + manual safe-exit save rules inside hubs, dungeons & *Migration Console*).

---

## 6. DEDICATED SPEC: P.I.P. INTERACTIVE GUIDE — *"THE LANTERN-LINE & VISOR COMPASS"*

> **Design Rule:** P.I.P. stays earnest, sweet-natured, and politely apologetic—**100% on-demand**, never nagging like *Navi* or spoiling puzzles like *Fi*.

### A. Activation Inputs (Multi-Device Parity & Forgiving Hitbox)
| Input | Affordance | Result |
| :--- | :--- | :--- |
| **Mouse Hover Dwell on P.I.P.** | Padded **`+12–16 px`** hitbox; P.I.P. steadies bobbing & tilts curiously as a soft **halo ring fills** (`0.75s` default; tunable `0.4s / 0.75s / 1.2s / Off`) | Fires **Lantern-Line & Visor Compass** guide pulse |
| **Double-Click / Double-Tap on P.I.P.** | Instant happy wing-pop & warm chime | Bypasses dwell timer; triggers guide immediately |
| **Keyboard / Controller (`[G]` / D-Pad Up)** | Immediate chirp + same ring fill / instant toggle | Full parity for Steam Deck, keyboard-only & accessibility |
| **Right-Click / Long-Press on P.I.P.** | Compact *Secret of Mana*-style **P.I.P. Radial** | `Guide` · `Scan / ID` · `Drop Pin` · `Snack` *(open tuning)* · `Quiet Mode` |

*Combat Guardrail:* During intense mouse attacks or boss telegraphs, **hover-dwell gently pauses** so frantic cursor sweeps never spam arrows—**double-click and `[G]` remain active anytime.**

### B. State Machine
`IDLE ORBIT` → *(hover/focus)* → `CURIOUS CHARGE` *(halo fills)* → *(dwell done or double-click / `[G]`)* → `PING CAST` *(earnest Scout-Hop toward bearing, max leash `3–4 m` so P.I.P. stays affectionate & onscreen!)* → `GUIDE ACTIVE` *(8s default; optional Sticky Pin for long `24 km` runs)* → `ARRIVAL / POLITE FADE` *(or second trigger within `4s` cycles to Secondary Contextual Target!)*.

### C. Signature Hybrid Visuals (*3-Layer Layered Readability*)
1. **Scout-Hop Gesture:** P.I.P. zips joyfully a short leash distance along the heading and tilts their lantern forward.
2. **Floor Lantern-Ribbon:** Projects a warm, translucent ribbon of **`3–5` drifting chevrons** curling along the voxel ground ahead (*Dead Space* × *Ghost of Tsushima*)—keeps overhead vistas and character silhouettes spotless.
3. **Visor Edge Arc + Verticality Notch:** When the target is off-camera or at a different elevation, a whisper-thin curved arc appears beside P.I.P. / the viewport rim carrying a **tiny `▲ / ▼` elevation pip** *(vital for *Seed-Walker*'s stacked vertical canyon, rooftop, and orbital layers!)*.
   * *Accessibility Fallback:* In **Icons Only / Minimal VFX** mode, automatically renders only the clean **Visor Edge Arc**.

### D. Era & Loop Evolution
* **Act I (*Underworld*):** Warm amber Sun-Crystal ray + floating fairy-motes + soft brass chime.
* **Act II (*Overworld*):** Sleek cyan-amber holo-chevron + subtle distance tick + telemetry ping.
* **Act III (*Moon*):** Crisp silver-white orbital vector + zero-G starlight line + celesta click.
* **Loop 6+ (*Unbound*) / Loop 4+ Interference:** Rotating **tri-circle prism arrowhead**; briefly jitters with crimson/gold static during *Static Tempest* or *Calder Vail* meddling (*"Oh, sparks—my needle's got the hiccups!"*).

### E. Map-Agnostic Integration Contract (`GuideTargetResolver`)
Ready to wire cleanly once real `24 km` maps and procedural dungeons are authored—returns `{ world_pos, elevation_delta, label, category, confidence }`:
1. **Explicit Player Pin** *(player owns the map)*
2. **Tracked Story / Critical Path Objective** *(`G-A/B/C`, `Shaft 3`, `Bedrock Sanctum`, `Seed Engine`)*
3. **Contextual Safety / Dungeon Exit** *(low HP / 0 Winds → nearest Hearth; cleared dungeon → exit/stairs)*
4. **Optional Secret Wink** *(subtle sparkle if `Eyes` implant or `Pipe-Wisp` spots a cracked wall)*
5. **Free-Sandbox Grace** *(bashful shrug + horizon star toward nearest unlit **Way-Lantern**)*

---

## 7. FLAGSHIP UI CONCEPT RENDERS (DIRECTION MOCKUPS)

*Visual direction mockups stored in `/src/assets/images/` and viewable under the **UI Mockups** filter in Concept Art (note: small AI-generated placeholder labels inside renders are illustrative only; final copy follows this locked spec):*

1. **Wilds Gameplay HUD & P.I.P. Guide (`ui_wilds_pip_guide_1798412734058.jpg`)** — Sweeping *Unseen-Sun* voxel canyon, hybrid A+B brass-and-slate HUD, 4 separated pools, Hearth-Spool reel, bottom quick-tabs, and P.I.P.'s **Lantern-Line ribbon + Visor Edge Arc ▲**.
2. **Live Paper-Doll Stage & 11 Implants (`ui_paper_doll_implants_1798412735541.jpg`)** — Articulated hero spotlight surrounded by `6 Armor + 2 Weapons + 8 Jewelry`, Left/Right Hand Polarity brackets, socket shapes, Anchor checkmarks, `24`-slot pack, `Mk. I` Data-Cube, and anatomical **Resonance Load** blueprint.
3. **Instanced Hub Town Kitchen & Three-Voice Beat (`ui_kitchen_cooking_forge_1798412737843.jpg`)** — *The Amber Flagon* cozy POV, **Cooking Pot** + **Tin Blend**, `Plain → Sovereign` tier track, **`Lock In`** timing ring beside **`Let It Cool`**, *Hero inner thought* whisper ribbon, and *P.I.P.* companion bubble.
4. **Act III Seed Migration Lockdown Console (`ui_migration_warning_console_1798412737301.jpg`)** — Matte-white ceramic & brushed-gold orbital panel featuring **`AUTO-SAVED`** checkmark, **`Safe Packing Pause`** toggle, **3-column carryover layout**, `Mk. II / Mk. III` Data-Cubes, dimmed *Time-Echo* bank preview, and **Warmth Archived** footer.

---

## 8. NEXT DESIGN LOOPS
* **Out-of-Game Menus:** Title / Continue / Seed Archive / Options Menu (housing *Safe Packing Mode*, *P.I.P. Dwell*, VFX & accessibility sliders).
* **Auto-Save & Checkpoint Architecture:** Full spec for `live_save.json`, `meta_archive.json`, `pre_migration_autosave`, and safe quit-resume handling.
* **Additional UI Mockups (Optional Next Batch):** *Chrono-Pause* ring + *Calder Vail* Override, Dual-Tab *Atlas + Outer Wilds Rumor Map*, and *Bram*'s Forge / *Orin*'s Appraisal Desk.
