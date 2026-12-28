# PROJECT: SEED-WALKER — PRE-M0 PRODUCTION ADDENDUM & STARTER TABLES

**Document Type:** Actionable Pre-M0 Addendum Closing `Seed-Walker design review.md` Gaps  
**Pairs With:** `seed_walker_godot4_technical_plan.md`, `seed_walker_core_qol_and_controls_spec.md`, `seed_walker_ui_micro_specs_and_endless_balance.md`, `seed_walker_menus_options_and_autosave_plan.md`, `CANON_GLOSSARY.md`  
**Status:** Locked Blueprint v1.0 *(Pre-M0 Complete — Hold New Late-Game Lore Until M0 Feels Great)*

---

## 1. ACT I BUILDING MODE, DIGGING & NAVIGATION RULES

### A. Simple Act I Building Mode (`B` / `D-Pad Right`)
Honors the *Minecraft / Terraria / Dragon Quest Builders* pillar right inside Act I without overwhelming new players:
* **Controls:** Toggle palette with **`B` / `D-Pad Right`** · **Place:** `RMB / Y` · **Remove:** `LMB / X` · **Rotate (`90°`):** `Scroll / LB–RB` · **Undo Last Edit (`1`-step buffer):** `Ctrl+Z / Hold D-Pad Right`.
* **Placement Ghost:** Semi-transparent voxel outline snaps to `1 m` grid; turns soft amber when valid, muted crimson inside protected zones or colliding with actors.
* **Starter Palette (`12` Act I Blocks — Unlocked Through Gathering):**
  1. `Rough Basalt` · 2. `Cut Hearth-Stone` · 3. `Timber Plank` · 4. `Timber Stair / Ramp` · 5. `Rope Bridge Span` · 6. `Support Post` · 7. `Tarp Awning (Monsoon Shelter)` · 8. `Warm Wall Lantern` · 9. `Door Frame (Timber)` · 10. `Planter Box (Soil)` · 11. `Field Crate (Storage)` · 12. `Cairn Trail Marker`.

### B. Digging Protection & Dynamic Enemy Navigation
* **Protected Zones (`Non-Editable`):**
  * All towns (`Geode-Hearth`, side towns, instanced hubs), named Way-Lantern pads, Dungeon Gate arches (`G-0 / G-A / G-B / G-C`), puzzle chamber walls/ceilings, and story monument props (*Grand Entry Bridge*, *Sun-Chime* cables).
* **Editable Terrain:** Open wilds strata, ore veins, soft gravel shelves, loose rubble walls, and player-placed blocks.
* **Navmesh Re-Pathing Rule:** Every voxel edit marks its `16×16×16` chunk dirty and triggers a lightweight async `NavigationRegion3D` rebake **debounced `0.35s`** after editing stops.
* **Anti-Cheese Enemy Fallback:** If a player digs a vertical pit or pillar separating them from melee enemies, affected foes either (a) climb/leap via `NavigationLink3D`, (b) use ranged spit/shard arcs (`Basalt Stalker` ember lob), or (c) calmly leash back to spawn with full HP regeneration after `6 s` of zero path.

---

## 2. 7TH WEAPON FAMILY — RANGED (`BOW / BOLT-LAUNCHER / THROWN`)

Closes the gap for archers and mid-range players alongside the existing 6 weapon families (*Heavy Blade, Dual Daggers, Polearm, Wrench-Hammer, Crystal Focus, Shield/Era-Lantern*):
* **Basic Attack:** Ammo-free standard wooden bolts / pebble-arrows / tethered boomerang throws (crafted elemental/spore tips are **optional bonus consumables**, never blocking play!).
* **Aiming Parity:** Works seamlessly in both **`AQ3D` Soft Lock** (auto-tracks locked target with arc preview) and **`Action Aim`** (manual crosshair leading + `+15%` weak-point crits).
* **Mastery Perks:** Piercing volley, ricochet trick-shots, grapple-snap retreat shot, extra `Chrono-Charge` on weak-point hits.
* **Vehicle Hotbar Echo:** Airship / Starfighter wing-mounted rail-darts.

---

## 3. SPLIT BAG ARCHITECTURE (*Cozy Exploration + Iconic Migration*)

Eliminates inventory juggling while preserving *Seed-Walker*'s "pack light" finale:
* **Field Bag (`36–48` slots during active play):** Starts at **`36` slots**, expands to **`48`** via craftable *Survey Satchels*. Holds gear, crafting materials (`999` raw stack!), food/consumables (`99` stack!), gems, and relics comfortably.
* **Migration Pack (`12–24` slots at Act III Finale):** Strictly the curated carryover bag carried across Seed Migration (plus `16` equipped slots, `11` body implants, and non-nesting `Mk. I–IV` Data-Cubes).
* **Act I Rented Room & Two Planters:** Players rent a cozy bunk room in **`Geode-Hearth`** (*Pick & Hearth Inn*, `40 SM` flat once or free after first town favor) with **1 personal chest** and **2 sunlit planter boxes** (`Glow-Cap`, `Sweet-Root`, or `Hearth-Mint`) right in Act I. **`Anchor Terrace`** remains the big Loop 3+ multi-floor upgrade.

---

## 4. ENEMY BEHAVIOR RULES & M0–M2 STARTER STAT TABLE

### A. Shared Action-RPG Enemy AI Rules (1-Page Contract)
* **Detection Cone:** `14 m` forward (`110°`), `5 m` proximity hearing (`10 m` sprinting or mining). Benign creatures ignore players unless hit or startled.
* **Leash Distance:** **`28 m`** from home patrol anchor (or `6 s` unreachable path). Leashing resets target cleanly and regenerates `15% HP/s` while returning.
* **Simultaneous-Attacker Token Cap:** Max **`2`** melee attackers swinging at once (+`1` ranged pressure unit). Extra pack mates circle, telegraph taunts, and wait for a freed token — keeps group fights readable and fair!
* **Respawn Rules:** Wilds patrols respawn after **`1` full Unseen-Sun cycle (`24 min`)** or leaving the sector `>1.5 km` for `10 min`. Dungeon enemies stay cleared per instance roll; bosses reset only on fresh gate entry.
* **Telegraph Minimum:** Every heavy/interruptible attack shows a clear **`0.55–0.90 s`** wind-up glint + audio chirp before active frames.

### B. M0–M2 Starter Enemy Table *(Loop 1 Baseline — Multiplied by Derived Threat)*
| Enemy ID | Name | Rank | Base HP | Damage | Move Speed | Attack Wind-Up | Key Move / Behavior | Drops (Loop 1) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`EN-B01`** | *Geode-Beetle* | Benign | `95` | `0` | `3.2 m/s` | — | Passive grazer; curls & drops shiny ore on scare/gentle pet | `Sun-Ore` (`2–4`), `Beetle Chitin` |
| **`EN-B02`** | *Lantern-Moth* | Benign | `40` | `0` | `4.5 m/s` | — | Flutters near lamps; harvest silk gently at *Quartz Dusk* | `Moth Silk` (`1–2`), `Lantern Dust` |
| **`EN-M01`** | *Basalt Stalker* | **Normal *(M0!)* ** | **`185`** | **`14`** | `5.8 m/s` | `0.65 s` | Pounce cleave + ember spit fallback if player digs pit | `Cave-Meat`, `Charred Hide`, `Basalt-Iron` |
| **`EN-M02`** | *Rail-Burrower* | Normal | `160` | `12` | `5.0 m/s` | `0.70 s` | Short gravel dive-pop; vulnerable to heavy stagger | `Rusted Rivets`, `Sun-Ore`, `Facet Chip` |
| **`EN-M03`** | *Shard-Mantis* | Normal | `205` | `16` | `6.6 m/s` | `0.55 s` | Double-swipe sidestep; weak to Parry windows | `Quartz Shard`, `Sharp Claw` |
| **`EN-E01`** | *Alpha Stalker* | Elite | **`520`** | **`26`** | `6.2 m/s` | `0.75 s` | Ember cone sweep + summons 1 Stalker at 50% HP | `Magic+` gear roll, `Ember Core`, `Charred Hide` |
| **`EN-BS01`** | *Snag-Jaw (G-0 / G-A F1)* | Mini-Boss | **`1,150`** | **`32`** | `5.4 m/s` | `0.85 s` | Winch-chain pull + armored shell crack after stagger | Guaranteed `Magic+` / `UnID`, `Resonance Shard` |

---

## 5. M0–M2 STARTER ITEM & RECIPE TABLE

| Item ID | Name | Category | Stack | Key Stat / Effect | Craft / Source (`Station`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`MAT-01`** | `Sun-Ore` | Raw Material | `999` | T1 forging ore | Cold Open & Inner Road veins |
| **`MAT-02`** | `Basalt-Iron` | Raw Material | `999` | T1–T2 alloy & salvage scrap | `EN-M01`, quarry rocks |
| **`MAT-03`** | `Glow-Cap` | Forage / Crop | `999` | Cooking & soft cyan dye | Wilds hollows / **Act I Planter** |
| **`MAT-04`** | `Moth Silk` | Raw Material | `999` | Armor linings & bandages | `EN-B02` gentle harvest |
| **`CON-01`** | `Glow-Cap Broth` | Food *(Quick Slot)* | `99` | `+15% HP regen`, `+10 ST/s` (`10 min`) | `2× Glow-Cap` (`Campfire` / `Kitchen`) |
| **`CON-02`** | `Spore-Cap Stew` | Food *(Quick Slot)* | `99` | `+8% Power`, `+20 Max HP` (`15 min`) | `2× Glow-Cap + 1× Cave-Meat` (`Kitchen`) |
| **`CON-03`** | `Tin Blend Charge` | Spool Refill | `99` | Rewinds `+1` *Hearth-Spool* Wind | `2× Hearth-Mint + 1× Moth Silk` (`Bram/Inn`) |
| **`WPN-01`** | `Sun-Ore Pick-Blade` | Heavy Blade | `1` | `26 DPS`, `+15%` ore break | `4× Sun-Ore + 2× Timber` (`Bram's Anvil`) |
| **`WPN-02`** | `Quarry Bolt-Bow` | **Ranged (7th Family)** | `1` | `24 DPS`, ammo-free basic bolts | `3× Timber + 2× Moth Silk + 2× Sun-Ore` |
| **`WPN-03`** | `Chipped Buckler` | Off-Hand Shield | `1` | `240 ms` Parry, `55%` Block DR | `3× Basalt-Iron + 2× Timber` (`Bram's Anvil`) |
| **`ARM-01`** | `Delver's Vest` | Chest Armor | `1` | `+18` Armor, `+1` Diamond Socket | `4× Moth Silk + 2× Charred Hide` |
| **`GEM-01`** | `Chipped Sun-Facet` | Diamond Gem | `99` | `+4%` Strike Damage *(lossless swap!)* | `G-0` Vault chest / `EN-M02` |
| **`CUB-01`** | `Mk. I Brass Cube` | Data-Cube | `1` | Stores `16` raw stacks *(non-nesting)* | `G-0` first clear / `Bram` blueprint |

---

## 6. LOCKED PRODUCT COMMITMENTS *(1-Page Scope Clarity)*

* **Solo-Only Experience:** *Seed-Walker* is strictly a **single-player game**. Global `Chrono-Pause` time dilation (`1.0 → 0.08`) is core to combat and storytelling, and multiplayer co-op is explicitly out of scope so every system stays tight and reliable.
* **Character Creator Scope (3D Voxel Hero):** `4` head shapes · `8` hairstyles · `8` skin tones · `6` eye palettes · `4` voice-bark pitch presets (`Warm / Crisp / Deep / Bright`). Cheap to add and animate thanks to the **3D voxel hero**!
* **Voice Acting:** **Text + short expressive barks** (chimes, chuckles, gasps, grunts, P.I.P. chirps). Warm, affordable, and fast to iterate.
* **Localization From Line 1:** Every dialogue line, UI label, and caption uses **externalized string keys** (e.g., `dlg.act1.pip.sc01_004`) inside CSV/PO tables — protecting the 3-voice narration styling and era fonts from costly retrofits.
* **Run Length & *Countess* Pacing:**
  * **Loop 1 First Clear:** Target **`6–8 hours`** (Act I ≈ `3h`, Act II ≈ `2.5h`, Act III ≈ `1.5–2h`).
  * **Repeat Loops (Loop 2+):** **`2–4 hours`** via unlocked *Way-Lantern* memory shortcuts and abridged dialogue skips.
  * ***Countess* Accessibility:** Players naturally reach Loop 10 in `~25–35 hrs` **or** can take an optional **Echo Ascent Milestone** jump (after Loop 3+, unlockable inside *The White Atrium*) so seeing *The Countess* never requires a 100-hour slog.

---

## 7. SIX "PUNCH IT UP" SIGNATURE HOOKS *(Integrated on Existing Pillars)*

1. **Your Old Base Becomes Your Dungeon:** Starting Loop 2+, the **`G-D` Time-Echo Ruin** is **guaranteed 1× per Loop** and generates directly from your **previous Seed's base layout**, turning items you left behind into boss-guarded treasure rooms (eliminates "base wipe regret"!).
2. **Echo-Vex Wears Your Hoard:** The Act III rival dynamically **equips and throws gear you left behind in storage** — turning "pack light" into unforgettable storytelling.
3. **Era-Shift as a Puzzle Verb:** Switching *Past / Present / Future* physically reshapes world geometry (**intact wooden bridge in the Past**, **powered laser door in the Future**, **rusted ruin in the Present**) — the game's #1 trailer moment!
4. **Playable 4-Note Melody (`D4–A4–F#4–E4`):** Players actively chime the motif as an **in-world instrument** to open hidden shortcuts, call pets, and trigger era-specific cast reactions.
5. **Weekly Seed + Vex Ghost Exchange:** Shareable deterministic weekly seed code + tiny **ghost replay file** (zero servers needed — players trade files directly!).
6. **2-Minute Loaner *Drill-Tank* in Hour 1:** Let players smash basalt in a borrowed *Drill-Tank* for two exhilarating minutes near *Cinder-Shelf* before returning it — selling the game's best hook right away.

---

## 8. RELEASE READINESS, ASSET ORIGIN LEDGER & PLAYTEST PLAN

* **Steam AI-Content Disclosure Ledger:** Track every shipping asset's origin from Day 1 in a table column (`Human-Authored | AI-Assisted Concept Only | AI-Generated Runtime`):
  * *UI mockups (`UI-1`–`UI-14`) & workspace concept renders:* **Pre-production reference only** (replaced by Godot 3D voxel/authored UI before shipping).
  * *Shipping text, dialogue, audio, and 3D models:* Disclose honestly under Steam's policy if any generated assets remain at launch.
* **Steam Deck Text Readability Gate:** Audit every HUD label, tooltip, and paper-doll screen at `1280 × 800`: **`12 px` recommended, `9 px` absolute minimum**.
* **Playtest & Demo Milestones:**
  * **After M2:** Run a **5-player blind playtest** with people who have *never* read the design bible.
  * **Public Demo Cutline:** Ends cleanly on the **first full vehicle transformation** (hook players at peak joy!).
* **Trademark Verification Reminder:** Run a formal USPTO / EUIPO / Steam trademark check on ***Seed-Walker*** before announcing publicly.
