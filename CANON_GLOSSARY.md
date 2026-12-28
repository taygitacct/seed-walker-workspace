# CANON_GLOSSARY.md — 1-Page Zero-Hallucination Reference

> Fast lookup for writers, designers, engineers, and AI agents. **Never contradict these locked entries without following the Canon-Change Protocol in [`MAINTAINERS.md`](MAINTAINERS.md).**

---

## 1. World, Hubs & Naming Locks

* **Act I Main Hub:** **`Geode-Hearth`** *(NEVER `Geode-Haven`!)* · Side Towns: *Spore-Mire*, *Cinder-Shelf*, *Glass-Weir*, *Silt-Cross*
* **Act II Main Hub:** **`New Babel`** · Side Districts: *The Canopy-Roofs*, *The Under-Bridge*, *The Drowned Turnpike*
* **Act III Main Hub:** **`Crater-01`** · Side Sectors: *The Hydro-Dome*, *Launch-Deck Zero*, *The Sea of Static*
* **Loop 6+ Arena:** **`The White Atrium`** *(Calder Vail · Unbound Endgame Tier)*
* **Vertical Spine (`SECTOR 01`):** **`SUB-LEVEL B`** (Act I) → **`SUB-LEVEL A`** (Act II) → **`ORBITAL CAP`** (Act III)
* **Living Cooling Circuit:** *Spore-Mire* (Act I) → *Canopy-Roofs* 5G Root (Act II) → *Hydro-Dome* (Act III)
* **Master Clock Melody:** **`D4 – A4 – F#4 – E4`** *(Toby Reed → Capt. Tobias → Nav-Bot T0-B1; Loop 10+ deep-space echo: **`…E4`**)*
* **Lighting & Weather:** Act I uses *"Warm Stone, Unseen Sun"* (diffused milky-gold cloud ceiling **"The Quilt"**, no visible sun disc). **Displaced Weather** (*Humid Drift, Misplaced Monsoon, Gale Squall, Static Tempest*) unlocks **Loop 2+**.
* **Wardrobe Rule:** Lightweight, breathable warm-weather layering across the cast — no heavy winter coats or bulky plate armor.

---

## 2. Soul-Thread Cast Matrix

| Role | Act I (*Underworld*) | Act II (*Overworld*) | Act III (*Moon*) |
| :--- | :--- | :--- | :--- |
| **Craftsman** | Bram the Geode-Smith | Bridget "Sparks" Vance | UNIT-88 "B.R.A.M." |
| **Merchant** | Saffron the Peddler | Safira Chen | The Curator |
| **Chronicler** | Old Man Orin | Professor O. Rinn | Archivist Zero |
| **Rival** | Vex the Delver | Capt. Vex | Echo-Vex |
| **Botanist** | Myra Moss-Thumb | Dr. Maya Moss | M.Y.R.A.-04 |
| **Engineer** | Kaelen Coal-Hand | Kade "Torque" Vance | Commander K. Vance |
| **Ferryman** | Toby Reed | Captain Tobias | Nav-Bot T0-B1 |
| **Collector** | Lady Vespera | Vespera Lux | The Archon of Style |
| **Dispatcher** | Maren Silt-Weaver | Dispatcher Maren | Relay-Keeper M.R.N.-09 |

* **Protagonist:** *The Unlisted Seed-Walker* (novel name: **Gamer**, `they/them`); **3 somatic memory flashes** on **Loop 1 only**.
* **Companion:** **P.I.P.** (*Personal Index Pod*) — earnest, sweet-natured, slightly flustered AI with original warm quirks; fairy-lantern → cyan HUD drone → orbital drone → dual-halo *Unbound* rig.
* **Antagonists:** **Calder Vail (*The Architect*)** — trademark **Golden Spectacles** relay, Loop 1→6+ escalation, Vex's unwitting golden tether. **The Countess** — Loop 10+ post-credits trigger (*"The Countess has woken."*).

---

## 3. Core Systems Numbers & Rules

| System | Locked Value / Rule |
| :--- | :--- |
| **Currencies** | Act I: **`Sun-Marks (SM)`** · Act II: **`Cred-Chips (CC)`** · Act III: **`Prism-Scrip (PS)`** |
| **Spool Evolution** | **`Hearth-Spool`** (`Tin Blends`) → **`Mint-Coil`** (`Spice Pods`) → **`Pulse-Tin`** (`Vapor Cores`) → **`Prism-Tin`** (`L6+`) |
| **Resource Pools** | **`HP` · `MP` · `ST` · `CHR`** — **strictly separated** |
| **World & Hero Render** | Act I **`~5 × 5 km` playable basin** *(no origin shifting for now)* · **Grey-box first** *(test 1 full outfit as sprites & as voxel model)* · **Godot `4.7.2` (standard build), GDScript only for slice** *(see `BUILD_PROGRESS.md`)* |
| **Carryover & Split Bag** | **`16` Equipped Gear** + **`11` Body Implants** + **`36`-slot Field Bag** *(play)* / **`12–24` Migration Pack** *(finale only)* + **`Mk. I–IV` Data-Cubes** · Stacks: **`999` raw / `99` food / `1` gear** |
| **Save & Options Locks** | **Atomic `live_save.json`** *(single `commit_version`)* + **`meta_archive.json`** at Migration + locked **`pre_migration_autosave`** · **`5-tab` Options** · Lossless wilds gem swap (returns to pack) · ***Static Tempest* `Loop 4+`** |
| **Weapon Families (`7`)** | Heavy Blade, Dual Daggers, Polearm, Wrench-Hammer, Crystal Focus, **Ranged (Bow / Bolt-Launcher / Thrown — deferred until after the slice)**, Shield / Era-Lantern |
| **Vehicle Morph** | *Drill-Tank* *(2-min loaner in Hour 1!)* → *Hydro-Sub / Airship* → *Starfighter / Rocket Mech* (full transformation `.glb`, no peeking pilot) |
| **Zero-Punishment Locks** | No lethal starvation · Gear never breaks (`50%` Free Patch / `100%` Honed Polish) · Shop **`Buyback` tab** (`20` items, `100%` refund) · First-Time Migration Pause · Free Way-Lantern warp + **`Way-Knot`** recall |
| **Auto-Save Cadence** | `10 min` wilds timer (`live_save.json`, reset on checkpoint) · Town/safe zone (`45–60s` cooldown) · Dungeon enter/exit · Mini-boss/boss threshold · Pre-world-boss ring (`2 min` cooldown) · Debounced post-shop (`1.5s`) |
| **Canonical Keybinds** | `E/A` Interact · `LMB/X` Strike · `Hold LMB/Y` Heavy · `RMB/LB` Block/Parry · `Z/LT+LB` Off-Hand · `1–4 / LT+Face` Skills · `Q/RB` Hearth-Spool · `F/RT` Chrono-Pause · `R/D-Pad L` Era-Shift · `B/D-Pad R` Build Mode · `X/D-Pad D` Quick Food · `V/Hold Select` Vehicle · `G/D-Pad U` P.I.P. · `L` Log · `Backspace/Hold Menu` Race Restart · `I/C/J/K/M` Menus |

---

## 4. Three Locked Narrative Twists (`CL-16`–`CL-19`)
* **Twist A (*Scratched Cube*):** `Mk. II Alloy Cube` from `SUB-LEVEL A` bears Gamer's starter-pickaxe notch.
* **Twist B (*Spore-Smudge Mug*):** Saffron's chipped clay mug holds *Spore-Mire* cyan spore-resin keeping the bunker lungs alive.
* **Twist C (*Needleless Compass*):** Empty because Calder Vail tuned Vex's golden tether to track *Gamer*; tossed free once broken.
* **Novel Ending (`CL-19`):** Museum frame shattered, *Seed Engine* departs free (`AUTORESET: DISENGAGED`), faint real-space echo answers **`…E4`**.
