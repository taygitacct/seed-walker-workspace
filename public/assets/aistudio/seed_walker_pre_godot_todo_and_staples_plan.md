# PROJECT: SEED-WALKER — PRE-GODOT TODO & STAPLES PLAN

**Document Type:** Master Pre-Production Gap Checklist & Phased Tackle Plan  
**Pairs With:** `seed_walker_act_i_completion_and_godot_roadmap.md`, `seed_walker_godot4_technical_plan.md`, `seed_walker_ui_ux_and_pip_guide_spec.md`, `seed_walker_menus_options_and_autosave_plan.md`, `seed_walker_ui_cross_act_matrix.md`  
**Core Mandate:** Close the retro-to-modern "glue" staples **before opening Godot**, so Day-1 prototyping (`M0–M2`) stays focused on making *Seed-Walker* feel incredible instead of stopping mid-build to invent missing menus, rules, or controls.  
**Status:** All 4 Waves Complete — Cleared for Godot 4 `M0` Prototyping!

---

## 1. ALREADY LOCKED & PROTECTED *(DO NOT RE-SPEC)*
* **Auto-Save Cadence & Sanity Checks:** `10 min` wilds timer (reset by checkpoints), safe-zone/town entry (`45–60s` cooldown), dungeon enter/exit, mini-boss/dungeon boss thresholds, pre-world-boss ring, debounced post-shop save, locked `pre_migration_autosave`, and First-Time Migration Warning Gate (`seed_walker_menus_options_and_autosave_plan.md`).
* **Shop `Buyback` Tab:** Exact `100%` refund, `20`-item persisted buffer in `seed_save.json`, instant `Undo Last Sale`, hold-to-sell guard on `Unique / Sovereign / Anchored` gear.
* **UI/UX Shell & P.I.P. Guide:** Hybrid A+B HUD, Live Paper-Doll Stage, *Lantern-Line & Visor Compass* guide, all-acts skin matrix (`UI-1`–`UI-14`).

---

## 2. WAVE 1 — CRITICAL PRE-BUILD LOCKS *(COMPLETED — See `seed_walker_core_qol_and_controls_spec.md`)*

*All Wave 1 contradictions and core QoL specs are now locked and synced across `Godot 4 Tech Plan`, `UI/UX & P.I.P. Guide`, and `Menus, Options & Auto-Save Plan`.*

### A. Canonical Keybind Conflict Fix *(Done!)*
* [x] **Resolve `Godot 4 Tech Plan` vs. `UI/UX Spec` Default Controls:**
  * *Canonical Default Locked (`KBM` / Controller Parity):* **`E / Y`** Interact · **`Q / LB`** Hearth-Spool · **`F / RB`** Chrono-Pause · **`R / D-Pad Left`** Era-Shift · **`V / Hold Select`** Vehicle Morph · **`G / D-Pad Up`** P.I.P. Guide · **`L / D-Pad Down`** Dialogue Log · **`1–4`** Skills · **`Tab / R3`** Target Cycle · **`I / C / J / K / M`** Menus.
  * *Synced across:* `Godot 4 Tech Plan`, `UI/UX & P.I.P. Guide`, and `seed_walker_core_qol_and_controls_spec.md`.

### B. Formal Quest, Objective & Contract Log (`Journal [J]`) *(Done!)*
* [x] Separate **`Active Main Path`**, **`Town Errands / Contract Board`**, **`Vex Challenges`**, and **`Completed / Seed-Local`** cleanly from the *Outer Wilds*-style *Rumor Ledger* corkboard.
* [x] Define exact **Objective Pinning** rules: whatever objective the player stars in `[J]` becomes Target Priority #2 for **P.I.P.'s Lantern-Line** (right behind explicit custom Map Pins).
* [x] Flag Seed-Local errands clearly (`Resets on Seed Migration`) vs. permanent Meta / Soul-Thread unlocks (`Persists`).

### C. Inventory QoL Suite *(Done!)*
* [x] **Sort / Filter / Search:** Sort by `Rarity / Slot / Newest / Value / Alphabetical`; filter by `Gear / Food & Tin / Materials / Relics / UnID / Data-Cubes`.
* [x] **Side-by-Side Stat Compare Tooltips:** Holding `Shift` (or auto-compare on gamepad focus) compares hovered item against equipped slot + Left/Right Hand Polarity ring preview.
* [x] **Favorite / Lock Item Star:** Blocks accidental Sell, Salvage, and Junk sweep.
* [x] **Mark as Junk + `Sell All Junk`:** One-click cleanup at any vendor (routes straight through the `20`-item **`Buyback` tab** safety net!).
* [x] **Auto-Loot Radius & Pickup Filter:** Optional auto-collect for `SM/CC/PS`, basic ore, and common forage; toggleable rarity cutoff (`Off / Normal+ / Magic+`).
* [x] **Stack Caps, Split Stack & `Quick-Stack / Craft From Chest`:** `999` raw / `99` food & consumables / `1` gear, clean stack split, and crafting pulls directly from local town chests.

### D. Gear Salvage / Dismantle & Gem Recovery Loop *(Done!)*
* [x] Define **`Salvage / Dismantle`** station tab (*Bram's Anvil* / *Lux & Scrap* / *Archive Exchange*) breaking unwanted drops into **Scrap / Affix Shards / Socket Dust / Volatile Residue / Tri-Circle Weave Thread**.
* [x] Lock **`Unsocket / Recover Gem`** rule: **100% gem preservation** for flat basic fee (or overwrite pops old gem safely into Pack!).
* [x] Add **`Hold-to-Salvage`** guard + **last-salvage `Undo`** inside the bench.

### E. Dialogue History, Text Speed & Skip Controls *(Done!)*
* [x] **Transcript / Dialogue Log (`L` / `D-Pad Down`):** Scrollable `150`-line history preserving Three-Voice styling + clue pins straight into *Rumor Ledger*.
* [x] **Text Speed:** `Normal` · `Fast` · `Instant`.
* [x] **Auto-Advance Toggle** for cozy sofa/cinematic play.
* [x] **Hold-to-Skip Cutscene / Dialogue** with **`"Skip Seen Lines Only"`** default protecting Loop 2+ déjà vu twists!

---

## 3. WAVE 2 — CORE ACTION-RPG & WORLD FEEL *(COMPLETED — See `seed_walker_combat_feel_and_world_interactions.md`)*

### A. Combat "Game Feel" & Status-Effect Bible *(Done!)*
* [x] **Hitstop (Impact Freeze-Frames):** Light `24 ms`, Heavy/Crit/Parry `55–80 ms`, Boss Break-Bar `120 ms` + comfort slider.
* [x] **Input Buffering & Forgiveness:** `140 ms` buffer + `120 ms` coyote time + `1.35 m` gentle ledge-mantle + `220 ms` dodge i-frames + `200 ms` parry window.
* [x] **Floating Combat Text:** Damage, Crit, Heal, *Hearth-Spool* Rewind & Status procs (`Full / Crits & Heals Only / Off`).
* [x] **Canonical Status-Effect Library:** `9` colorblind-safe statuses (*Bleed, Spore-Poison, Damp-Chill, Shock-Overload, Cinder-Burn, Stagger-Break, Static Glitch, Era-Weak, Corrected Bind*) w/ exact durations, stacks & cleanses.
* [x] **Town Training Dummy / Sparring Post:** Placed in *Geode-Hearth*, *New Babel*, *Crater-01* & *Anchor Terrace* (`Standard / Armored Era / Parry Bell Post`, zero durability or Wind cost).

### B. World Interactivity & Environmental Puzzle Taxonomy *(Done!)*
* [x] **Breakables & Crates:** Voxel crates, glazed pots & ore-kegs yielding `SM/CC/PS`, forage, sparks, or *Torn Recipe Slips*.
* [x] **Cracked Walls & Secret Charges:** Zig-zag seam + *P.I.P.* wink (`Eyes` implant / `Pipe-Wisp`), opened via heavy pick-axe, satchel charge, or *Drill-Tank*.
* [x] **Switch & Melody Puzzles:** Pressure plates / push blocks + **`D4–A4–F#4–E4`** tuning switches (zero soft-locks!).
* [x] **Water, Swimming & Diving Rules:** Wade (`<1 m`), Swim (`1–3 m`, zero instant drown!), Act II+ *Hydro-Sub* Dive zones.
* [x] **Stealth / Ambush Openings:** Optional crouch & `+40%` Ambush Strike + bonus *Chrono-Charge* (never mandatory).

### C. Fast-Travel, Recall & Map Fog-of-War Rules *(Done!)*
* [x] **Way-Lantern Fast-Travel Matrix:** Always free (`0 SM/CC/PS`) outside bosses/falls/locked rooms.
* [x] **Dungeon Recall / Return Charm (`Way-Knot`):** Hold `2.0s` to warp safely to gate plaza / nearest Hearth keeping all loot & triggering exit auto-save.
* [x] **Atlas Fog-of-War Style:** **Option A — Cartographer's Parchment** (pencil contours visible → rich ink per visited `1 km` sector → `3×3` sweep on lighting a Way-Lantern).

### D. Build Loadouts & Character Summary Sheet *(Done!)*
* [x] **5 One-Click Full Loadout Presets** (`16` gear slots + `11` implants + `4` hotbar skills + optional Transmog link).
* [x] **Readable Synergy Summary Strip:** `Power / Guard / Crit / Speed / Era-Bonus / Resonance Load % / Cross-Pairs / Zone Feel Badge`.

---

## 4. WAVE 3 — DISPLAY, ACCESSIBILITY & PLATFORM STAPLES *(COMPLETED — Expanded in `seed_walker_menus_options_and_autosave_plan.md`)*

### A. PC & Steam Deck Display / Graphics Options *(Done!)*
* [x] **Window Mode:** `Fullscreen` · `Borderless` · `Windowed` + **Resolution Picker**.
* [x] **Frame Rate & Sync:** `VSync` toggle · `FPS Cap` (`30 / 40 / 60 / 90 / 120 / Unlimited` — Steam Deck battery friendly!).
* [x] **Rendering Comfort:** `Render Scale` / `FSR 2` · `Shadow Quality` · `FOV` · `Gamma / Brightness` · `Screen Shake & Hitstop` (`0–100%`) · `Chromatic Aberration` toggle · `Ultrawide HUD Safe-Zone Margin`.

### B. Vision, Hearing & Motor Accessibility *(Done!)*
* [x] **Closed Captions w/ Speaker & Sound Tags:** `[P.I.P.]`, `[Watcher]`, `[Distant Tram Chime]`, `[4-Note Hum]`, `[Glass Pause Click]`.
* [x] **Subtitle Customization:** Size (`S/M/L/XL`), Backdrop Opacity, Dyslexia-friendly sans-serif toggle.
* [x] **Mono Audio & Per-Bus Mixing** + **Auto-Duck on Focus Loss**.
* [x] **Controller Ergonomics:** Stick **Deadzone**, **Invert X / Y**, **Rumble / Haptics (`0–100%`)**, **Hold vs. Toggle** (`Sprint / Block / Aim / Chrono-Pause`), **Aim Assist** strength.
* [x] **Story / Assist Difficulty Presets:** **`Story Warmth`** (softer enemy damage, wider parry & Lock-In windows, slower telegraphs — 100% story & rewards!).

### C. Replay, Stats & Steam Infrastructure *(Done!)*
* [x] **Shareable / Pasteable Seed Codes:** Human-readable Seed string (e.g., `QUIET-WEIR-402`).
* [x] **In-Game Medal / Achievement Ledger:** Maps 1:1 to Steam Achievements with spoil-free lore titles.
* [x] **Lifetime Stats Sheet:** Playtime, Seeds Completed, Favorite Weapon, Bosses Cleared, Unique/Sovereign Loot, Best *Vex* Split, Meals *Locked In*, `pre_migration_autosave` rescues used.
* [x] **Jukebox / Sound Test:** *The Flagon* Gramophone & *Seed Archive* w/ live 5-stem toggles.
* [x] **Steam Deck Sleep/Resume & Steam Cloud Sync Audit:** Safe audio buffer re-sync, paused wilds timer on suspend, and cloud-synced save paths.

---

## 5. WAVE 4 — COZY RETRO-TO-MODERN CHARM EXTRAS *(COMPLETED — See `seed_walker_cozy_extras_and_economy_sinks.md`)*

* [x] **Cozy Fishing / Angling Mini-Game:** Act I–III hotspots + **Catch Log** + *Story Warmth* relaxed bar + 3-tier rod upgrade.
* [x] **Flagon Tavern Side-Game (*"Three Lanterns"*):** 2-minute 3-round token/era game vs. *Bram / Saffron / Orin / Vex / Maren* boosting Warmth & unlocking Card Backs/titles.
* [x] **Wandering Caravan / Traveling Merchant:** *Lantern-Cart* → *Neon Van* → *Drift-Barge* with full **`Buyback` tab** & post-shop auto-save parity.
* [x] **Companion / Pet Behavior Commands:** `5` stances (**`Follow / Passive / Defensive / Fetch / Stay`**) + **`Whistle Recall`** + zero permanent pet death.
* [x] **Late-Loop Town Investment / Economy Sinks:** Bridge/Lantern restoration, *Flagon* stage upgrade, Smithy yard flourishes & **Community Tip Jar** (clearly marked `Seed-Local`, photographed in Seed Summary!).

---

## 6. PHASED EXECUTION PLAN — ALL WAVES COMPLETE

| Wave | Scope | Output Spec / Doc Target | Status | Godot Milestone |
| :--- | :--- | :--- | :--- | :--- |
| **1 — Pre-Build Locks** | Keybind fix · Quest/Contract Log · Inventory QoL · Salvage & Gem Unsocket · Dialogue Log & Skip | `seed_walker_core_qol_and_controls_spec.md` *(+ synced Tech Plan & UI Spec)* | **DONE** | **Before `M0`** |
| **2 — Combat & World Feel** | Hitstop/buffer/statuses · Training Dummy · Puzzles/Breakables/Water · Fast-Travel/Fog · Loadouts | `seed_walker_combat_feel_and_world_interactions.md` | **DONE** | **During `M1–M2`** |
| **3 — Platform & Access** | Graphics/Display tab · Closed Captions · Controller ergo · Assist Mode · Seed Codes · Stats & Jukebox | Expanded `seed_walker_menus_options_and_autosave_plan.md` | **DONE** | **Pre-Demo / Deck** |
| **4 — Charm Extras** | Fishing · Tavern mini-game · Wandering Caravan · Pet Stances · Town Investment sinks | `seed_walker_cozy_extras_and_economy_sinks.md` | **DONE** | **Act I Alpha / L2+** |

**Green-Light Status:** Every Wave 1–4 gap, the final UI micro-specs (*Vex* race split HUD, gentle `0 HP` rescue card, *Codex Snapshot* viewer, *Countess* replay UI, Steam Deck focus-ring audit), and endless-play anti-Superman balance numbers are now **100% locked** (`seed_walker_ui_micro_specs_and_endless_balance.md`)! Ready to launch **Godot 4 `M0` Vertical Slice** (`1 km` cavern strip!).
