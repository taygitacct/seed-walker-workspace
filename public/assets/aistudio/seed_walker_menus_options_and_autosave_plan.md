# PROJECT: SEED-WALKER — OUT-OF-GAME MENUS, OPTIONS & AUTO-SAVE PLAN

**Document Type:** Active Systems Blueprint (Closing Gaps Identified During UI/UX Review)  
**Pairs With:** `seed_walker_ui_ux_and_pip_guide_spec.md`, `seed_walker_godot4_technical_plan.md`, `seed_walker_loops_d_j_vu_inventory_rules_supplement_f8d440f7.md`, `seed_walker_act_i_completion_and_godot_roadmap.md`  
**Core Mandate:** **Never lose a player's cherished progress to a timer, crash, or surprise reset—keep every safety dial readable and player-owned.**  
**Status:** Locked Blueprint v2.0 *(Auto-Save, Options & Wave 3 Complete · Wave 4 Cozy Extras Next)*

---

## 1. WHY THESE SYSTEMS WERE FLAGGED

Reviewing the *Seed Migration* sequence surfaced three foundational systems that weren't yet specced in full:
1. **Out-of-Game Menus** — Title / Landing screen, Profile & Seed Archive browser, in-game Pause Menu, and a unified **Options Menu** (housing *Safe Packing Mode*, *P.I.P. Dwell*, VFX comfort, audio mixes & controls).
2. **Auto-Save, Checkpoint & Recovery Architecture** — Separating permanent progression from active Seed runs, creating a **locked `pre_migration_autosave`** before Act III wipes anything, safe quit-resume handling, and crash-proof atomic writes.
3. **Additional Uncovered In-Game UX Backlog** — *Codex / Field Bestiary* (wilds + unique dungeon variants), *Dual-Tab Atlas & Rumor Ledger*, *Diegetic Dungeon Gate Consoles*, *Mini-Boss / Dungeon Boss / World Boss HUDs*, *Rival Race Split HUD*, and *Snapshot / Replay Stinger Viewer*.

---

## 2. OUT-OF-GAME MENU ARCHITECTURE

### A. Living Title / Landing Screen *(Era- & Loop-Reactive!)*
* **Background Scene:** Quiet, real-time parallax voxel vista reflecting the player's **current saved Act & Loop**:
  * *Fresh / Act I:* Sun-diffused **Geode-Hearth** waterfall bridges beneath *"The Quilt"* with Hero & P.I.P. resting beside a glowing Way-Lantern.
  * *Act II:* Rain-softened **New Babel** sunset skyline with *The Neon Flagon* glow and distant moving tram.
  * *Act III:* Peaceful **Crater-01** viewport overlooking blue Earth and drifting silver dust.
  * *Loop 6+ (`Unbound`):* Subtle golden **tri-circle wireframe** glint resting faintly inside the background haze.
* **Primary Menu Column (Clean, Zero Clutter):**
  1. **`Continue (Seed #XXX · Act I/II/III)`** — One-click resume into exact last safe checkpoint.
  2. **`New Seed / Load Slot`** — Supports **`3` independent Profile Slots** (or starting a fresh Seed run without overwriting another profile!).
  3. **`Seed Archive` *(Unlocks After Loop 1)*** — Warm keepsake shelf viewing completed Seeds' **Lived-Warmth Summaries**, favorite equipped loadouts, *Dream Snapshots*, and unlocked endings/stingers (*incl. `Loop 10+` replay!*).
  4. **`Options`** — Full **5-tab** settings panel (detailed below).
  5. **`Credits / Quit`** — Clean exit with automatic save-flush confirmation if leaving mid-session.

### B. In-Game Pause Menu (`Esc` / `Start`)
* `Resume` · `Quick-Save & Rest Info` *(shows last auto-save timestamp: "Auto-saved 1m ago")* · `Options` · `Return to Nearest Hearth` *(unstuck / emergency rescue button without losing gear!)* · `Save & Title Screen` · `Save & Quit`.
* **First-Time Migration Override:** Pausing inside the **Act III Migration Console** highlights **`Safe Packing Mode`** directly at the top so players never hunt through sub-menus under pressure.

### C. Unified **Options Menu** (`5` Clean Tabs — Same *Diegetic Field-Pack* Look · `12 px` Recommended / `9 px` Min at `1280×800`)

| Tab | Key Settings & Defaults | Linked Game Doc |
| :--- | :--- | :--- |
| **Gameplay & Safety** | **`Safe Packing Mode`** *(offered inline at First-Time Warning Gate! — pauses 60s Migration timer)* · **`Reset Warning Gate`** *(Always Show on First / Repeat / Off)* · **Difficulty Preset** *(`Standard` default / `Story Warmth` Assist Mode — softer damage, wider parry & Lock-In windows, slower telegraphs, 100% story & rewards!)* · **Default Targeting** *(`Soft Lock [AQ3D]` / `Action Aim`)* · **P.I.P. Guide Dwell** *(`0.4s` / `0.75s default` / `1.2s` / `Off — Double-Click Only`)* · **Sticky Guide Arrow** *(`8s Fade` default / `Persist Until Reached`)* · **Text Speed / Auto-Advance / `Skip Seen Lines Only`** *(On default for Loop 2+!)* · **Auto-Loot Radius & Min Rarity** · **Floating Combat Text** *(`Full` / `Crits & Heals` / `Off`)* · **Rival Race Ghost** *(On / Off)* | `UI/UX & P.I.P. Guide`, `Core QoL & Controls`, `Combat Feel & World` |
| **Display & Graphics** | **Window Mode** *(`Fullscreen` / `Borderless` / `Windowed`)* · **Resolution Picker** · **`VSync`** · **`FPS Cap`** *(`30 / 40 / 60 / 90 / 120 / Unlimited` — Steam Deck battery friendly!)* · **Render Scale / `FSR 2`** · **Shadow Quality** *(`Low / Med / High`)* · **FOV Slider** · **Gamma / Brightness Calibration** · **Screen Shake & Hitstop** *(`0–100%`)* · **Chromatic Aberration** *(Toggle)* · **Ultrawide HUD Safe-Zone Margin** | `Godot 4 Tech Plan`, `Combat Feel & World` |
| **Accessibility & Subtitles** | **UI Scale** *(`85%–130%`)* · **Colorblind Shape Mode** *(Always On by default for sockets/buffs/statuses + optional text tags)* · **Closed Captions w/ Speaker & Diegetic Tags** *(`[P.I.P.]`, `[Watcher]`, `[Distant Tram Chime]`, `[4-Note Hum]`, `[Glass Pause Click]`)* · **Subtitle Size** *(`S / M / L / XL`)* & **Backdrop Opacity** · **Dyslexia-Friendly Sans-Serif Toggle** · **Own Buff VFX** *(`Full` / `Subtle` / `Icons Only`)* · **Ally Buff VFX** *(`30%` slider)* · **Reduced Rain / Flash / Static** · **Dynamic Camera Sway** *(`Low / Standard`)* | `Buff & Aura VFX`, `Gap Audit` |
| **Audio (Adaptive Stems)** | `Master` · `Music (5-Stem Dynamic)` · `Ambience & Weather` · `Combat & Tool Foley` · `UI & P.I.P. Chimes` · **Mono Audio** *(Off default)* · **Auto-Duck on Focus Loss** *(On)* | `Act I Soundscape` |
| **Controls & Input** | **Full Key Rebinding** (`KBM` + `Controller` — synced to `Core QoL & Controls` defaults!) · **Steam Deck / Gamepad Glyph Auto-Detect** · **Toggle vs. Hold** *(Sprint, Block, Aim, Chrono-Pause)* · **Camera Sensitivity** · **Left/Right Stick Deadzone** · **Invert X / Y** · **Rumble / Haptics** *(`0–100%`)* · **Aim Assist Strength** *(for Action Aim)* · **Mouse Attack Guardrail for P.I.P. Hover** *(On)* | `Core QoL & Controls`, `Godot 4 Tech Plan` |

---

## 3. AUTO-SAVE, CHECKPOINT & BACKUP ARCHITECTURE

### A. Atomic Single-Snapshot Save Design *(Eliminates Wilds Gear Duplication!)*
Per Profile Slot (`user://saves/slot_0X/`):
1. **`live_save.json`** *(Single Atomic Commit — Monotonic `commit_version`)* — Holds **the ENTIRE live character and current Seed state together** so a crash between auto-saves can **never** duplicate a swapped chest piece or erase a newly equipped item:
   * **Character State:** `16` Equipped Gear · `11` Body Implants · Unlimited Weapon Mastery XP · Culinary Mastery · Learned Recipes · Active Buffs · Current `HP / MP / ST / CHR`.
   * **Split Inventory:** **Field Bag (`36–48` slots)** for exploration/crafting + curated **Migration Pack (`12–24` slots)** + non-nesting **Data-Cubes (`Mk. I–IV`)**.
   * **Active Seed World:** `seed_id`, **`12–16 km`** modified voxel chunk deltas, local chests & bases, town standing, loose currency, `Unseen-Sun` clock phase, active **Displaced Weather**, cleared holds/gates, **Vendor `Buyback` buffer (last `20` sold items)**, **NPC Warmth / Gossip deck**, and current position/checkpoint.
2. **`meta_archive.json`** *(Promoted ONLY at Seed Migration!)* — Permanent cross-loop record updated atomically *after* locking `pre_migration_autosave`: **Loop Count**, **Carryover Snapshot**, **Highest Vehicle Core**, **Transmog Wardrobe Archive**, **Codex / Rumor Discoveries**, **Seed Archive Keepsakes**, **`Anchor Terrace` Core + Anchored Heirlooms (Loop 3+)**, **`PetMenagerie` Bond XP**, **Time-Echo Ruin Blueprint** (your previous loop's base!), and **`countess_awakened`** flag.
3. **`pre_migration_autosave/`** *(Locked Recovery Snapshot!)* — Frozen byte-copy of **`live_save.json` + `meta_archive.json`** captured the exact second *Echo-Vex* is defeated / before the **Seed Migration** warning opens. **Read-only until the player explicitly launches the next Seed AND saves at least once inside it** — guaranteeing nobody ever loses an heirloom item to a misclick or panic!
4. **`backups/` (Rolling 3-Copy Ring)** — Atomic temp-file write (`.tmp` → checksum → rename) keeping the last 3 clean snapshots per profile so a sudden power cut can never brick a file.
5. **`settings.json`** *(Global, Outside Slots)* — All 5-tab Options menu preferences (including `Safe Packing Mode` and `P.I.P. Dwell`), synced cleanly across profiles and friendly to **Steam Cloud**.

### B. Exact Auto-Save Trigger Matrix *(Quiet Corner Emblem — Zero Gameplay Interruption)*
| Event Trigger | What Saves | Sanity Check / Anti-Spam Rule | Quiet UI Feedback |
| :--- | :--- | :--- | :--- |
| **Periodic Wilds Interval** *(every **`10 min`** in the wilds)* | **`live_save.json`** *(FULL character + world — zero split drift!)* | Resets whenever any other auto-save fires; skips if idle/paused, mid-attack lethal hit, or `dirty_state == false` | Small amber brass gear pulse (`1.2s`) |
| **Entering a Town or Safe Zone** *(incl. camps & instanced hubs)* | `live_save.json` | **Skip if saved within last `45–60s`** (prevents door-hopping spam!) | Silent micro-pulse |
| **Entering a Dungeon** *(passing gate threshold)* | `live_save.json` | Runs once per entry; skipped if re-saving within `30s` of gate setup save | Subtle bottom-right save stamp |
| **Reaching a Mini-Boss** *(pre-room threshold)* | `live_save.json` | Fires once per mini-boss room (`saved_encounter_id` flag); only when not already in lethal hazard | Silent micro-pulse |
| **After Buying or Selling at a Shop** *(any vendor/trader)* | `live_save.json` | **Debounced / batched** (`1.5s` idle after last click or on closing shop UI) so bulk trades make **1** write, never spam! | Micro-pulse beside corner |
| **Reaching a Dungeon Boss** *(pre-arena threshold)* | `live_save.json` | Fires once per boss door (`saved_encounter_id`); restores safely outside arena fog/lock | Subtle bottom-right save stamp |
| **Before Engaging a World Boss** *(outer warning ring)* | `live_save.json` | Fires **before aggro/pull** (never mid-slam); cooldown `2 min` per boss ring to prevent edge-dance spam | Quiet brass/steel pulse |
| **Exiting a Dungeon** *(back to exterior wilds)* | `live_save.json` | Coalesces with nearby Town Entry if teleporting straight to a Hearth | Subtle bottom-right save stamp |
| **Lighting a Way-Lantern / Resting / Forge / Implant / Appraisal / Rare Drop** | `live_save.json` | Batched on action completion (`2s` debounce); resets the `10 min` wilds timer | Soft lantern shimmer / micro-pulse |
| **First-Time Defeat of *Echo-Vex* / Migration Console** | **Writes LOCKED `pre_migration_autosave` + promotes `meta_archive.json`!** | Always bypasses cooldown — unconditional safety snapshot | Prominent emerald **`✓ AUTO-SAVED`** badge |
| **Quit to Title / Exit Game** | Clean flush of active `live_save.json` | Instant confirmation prompt if mid-boss | Clean flush check |

### B2. Core Auto-Save Sanity Checks *(Anti-Spam & Anti-Corruption Guardrails)*
1. **Shared `10 min` Timer Reset:** Every logical checkpoint auto-save resets the `10 min` wilds timer so you don't get hit with a periodic save seconds after exiting a dungeon or town.
2. **Global Cooldown & Door-Hop Debounce:** Standard triggers enforce a **`45–60s` minimum spacing** (and per-encounter once-only flags for mini-boss / dungeon boss / world boss pull zones) so stepping back and forth across a town line or boss ring never spam-writes.
3. **Shop Transaction Coalescing:** Buying 12 potions or clearing junk only fires **one clean auto-save** (`1.5s` idle debounce or immediately on vendor close), preserving both the new balance and the **Buyback tab** buffer.
4. **Hazard & State Safety Gate:** Saves never overwrite the latest healthy slot while `HP <= 0`, mid-fall over a void, inside an active death rescue, or mid-corrupted chunk load.
5. **Dirty-State & Atomic Single-File Write:** Skips redundant writes when nothing changed since the last snapshot; increments `commit_version`, writes `live_save.json.tmp` → verifies checksum → swaps atomically into the rolling `3`-copy backup ring.

### B3. Shop & Vendor `Buyback` Tab *(Accident Protection)*
* Every vendor across all Acts (*Pick & Cloak Outfitters*, *Lux & Scrap Emporium*, *The Archive Exchange*, plus side-town & camp traders) includes a dedicated **`Buyback`** tab right beside `Buy` and `Sell`.
* **Exact `100%` Price Refund:** Re-buy accidentally sold gear, ingredients, or relics for the **exact same `SM` / `CC` / `PS`** you received—zero "oops tax."
* **Rolling Recovery Buffer:** Holds the last **`20` sold items** (persisted inside `live_save.json` so you don't lose the safety net if you pause, quit, or auto-save right after selling!). Preserves exact affixes, sockets, dyes, and *Honed Polish* wear.
* **Instant `Undo Last Sale` + High-Rarity Guard:** Shows a brief one-click **`Undo`** button right after selling, and requires a short hold-to-sell guard (or Favorite lock) for **`Unique` / `Sovereign` / `Anchored`** gear.


### C. Safe Quit-Resume Edge Cases
* **Quitting Inside a Procedural Dungeon:** Saves exact cleared floor state & backpack loot; resuming places the player safely at the **current floor entry landing** (never mid-swing inside a monster hitbox!).
* **Quitting Outside a Boss / World Boss:** Resumes cleanly at the **pre-engagement threshold / outer ring** written by that boss trigger.
* **Quitting During the Migration Console:** Resumes right back at the **paused Migration Console** with the **`pre_migration_autosave`** intact—zero accidental loss!
* **Anti-Frustration Rollback Option:** Inside **Seed Archive → Recovery**, players can explicitly view/restore their **Locked `pre_migration_autosave`** if they ever want to re-pack before launching the next Seed *(clearly labeled `"Restore Pre-Migration Checkpoint"` — zero shame in a single-player game!)*.

---

## 4. FIRST-TIME PRE-MIGRATION WARNING GATE (EXACT FLOW)

1. Player clears *Echo-Vex* and activates the **Migration Console**.
2. **`pre_migration_autosave`** completes silently → green **`✓ AUTO-SAVED`** lock icon illuminates.
3. **Hard Pause Before Countdown (Loop 1 First Completion):**
   * Title: **`Before You Cross the Gate`**
   * Body: *"Your progress has been **Auto-Saved**. Crossing into **Seed #002** resets this world, its chests, and un-anchored bases. You keep **all Equipped Gear, Body Implants, Vehicle Core, Learned Recipes, Mastery XP, Transmog Look**, and anything tucked inside your **Active Backpack** and **Data-Cubes**."*
   * Inline Controls:
     * Toggle: **`Safe Packing Mode (Pause 60s Countdown)`** — *mirrors directly into Options → Gameplay & Safety!*
     * Button A: **`Pack Now`** *(starts `60s` countdown — or paused calmly if Safe Packing Mode is enabled!)*
     * Button B: **`Open Full Options`**
4. On **Loop 2+**, the hard pause skips straight to the console *unless* the player keeps `"Always Show Reset Warning"` enabled—while **`pre_migration_autosave`** STILL runs every single time!

---

## 4B. REPLAY, PLATFORM & STEAM INFRASTRUCTURE *(Wave 3 Locked)*

* **Shareable / Pasteable Seed Codes (`New Seed` + Pause Footer):** Human-readable deterministic string (e.g., **`QUIET-WEIR-402`**) players can **Copy** or **Paste** before starting a new Seed—reproduces identical terrain, side towns, gates, and initial rumor links for friends and community runs!
* **In-Game Medal / Achievement Ledger (`Seed Archive → Medals`):** Mirrors 1:1 to Steam Achievements later, featuring warm, spoil-free lore titles:
  * *First Lantern* (Light first Way-Lantern) · *Cold-Iron Friend* (Free 50% patch) · *Locked In!* (First Town Kitchen timing hit) · *Heard All Four Notes* (`D4–A4–F#4–E4` across eras) · *No Oops Tax* (First Buyback rescue) · *Unbound* (Enter Loop 6+ *White Atrium*) · *…Who Woke Up?* (Loop 10+ *Countess* stinger).
* **Lifetime Stats Sheet (`Seed Archive → Chronicle`):** Total Playtime · Seeds Completed · Current Loop · Favorite Weapon Family · Bosses & World Bosses Cleared · Unique / Sovereign Loot Discovered · Best *Vex* Race Split · Total Meals *Locked In* · *Pre-Migration Rescues Used* (playful, judgment-free badge!).
* **Jukebox / Sound Test (*The Flagon* Gramophone & `Seed Archive`):** Unlocks tracks automatically as you visit zones—play any Act I / II / III **5-stem adaptive cue** *(toggle stems live!)* and compare *Toby's* `D4–A4–F#4–E4` across all 3 eras.
* **Steam Deck Sleep / Resume & Steam Cloud Sync Audit:**
  * On OS suspend/wake: cleanly mute-fade and re-sync audio stream buffers (no crackle!), **pause `10 min` wilds auto-save timer** and *Unseen-Sun* clock drift while suspended, and flush atomic writes on sleep trigger.
  * **Steam Cloud Target Paths:** Sync `settings.json`, `live_save.json`, `meta_archive.json`, and `pre_migration_autosave/` safely per slot (skipping bloated transient caches).

---

## 5. REMAINING IN-GAME UI ITEMS *(COMPLETED — See `seed_walker_ui_micro_specs_and_endless_balance.md`)*

* [x] **Rival Ghost Race Split HUD** (*Vex* split timer, checkpoint flag flash, `45%` ghost fade, post-race horn card).
* [x] **Gentle `0 HP` Rescue Vignette Overlay** (warm `2.5s` rotating rescue card showing kept vs. `−15%` loose SM / `0%` in *Story Warmth*).
* [x] **Snapshot / Photo Mode & `P.I.P.` Codex Viewer** (`P` / `Hold L3+R3`, `60`-shot cap, auto-tags, *Anchor Terrace* porch frames).
* [x] **Loop 10+ *Countess* Stinger & Credits Replay UI** (`Seed Archive → Echoes`, hidden until `countess_awakened == true`).
* [x] **Gamepad / Steam Deck Focus Ring Audit** (`2 px` skin-matched halo, `LB/RB` tab cycling, mouse-free radial parity).

---

## 6. FULL UI MOCKUP GALLERY INDEX (`UI-1` → `UI-10`)

All 10 concept UI renders are linked inside the Workspace under **Concept Art → UI Mockups** *(small baked AI labels are illustrative only)*:

| Code | Title | Covers |
| :--- | :--- | :--- |
| **`UI-1`** | Wide Wilds HUD & P.I.P. Lantern-Line Guide | Hybrid A+B HUD, 4 pools, Hearth-Spool, quick-tabs, P.I.P. ribbon + ▲ arc |
| **`UI-2`** | 14+2 Gear, Hand Polarity & 11 Implants | Live Paper-Doll Stage, Anchor checkmarks, sockets, Pack, Data-Cubes, Resonance |
| **`UI-3`** | Amber Flagon Cooking & Narration Grammar | Town Kitchen (`Lock In` vs `Let It Cool`), Cooking Pot, Three-Voice ribbon |
| **`UI-4`** | Seed Migration Lockdown Console | Act III ceramic skin, `AUTO-SAVED`, `Safe Packing Pause`, 3-column packing |
| **`UI-5`** | Dual-Tab `24 km` Atlas & Rumor Ledger | Basin map, Way-Lanterns, side towns, gates, *Outer Wilds*-style clue corkboard |
| **`UI-6`** | Monumental Dungeon Gate Run-Setup Console | `G-A` *The Basalt Maw* + 4-knob console, loot odds, `CLIMB` chevron |
| **`UI-7`** | Field Codex: Wilds & Unique Dungeon Variants | *Tunic*-style bestiary: Benign/Hostile wilds + *Survey-Tagged / Damp-Swollen / Over-Indexed* |
| **`UI-8`** | Mini-Boss / Boss HUD & *Chrono-Pause* Queue | *Foreman Grate*, stagger bar, intent icon, 3-slot queue ring, *Golden Spectacles* glint |
| **`UI-9`** | World Boss & "Be the Vehicle" Morph HUD | *Core-Wyrm* vs. *Drill-Tank*, 3-phase bar, Break-Bar, morphed chassis gauges |
| **`UI-10`** | Out-of-Game Title, Options & Save Safety | Living *Geode-Hearth* diorama, menu stack, safety toggles, `pre_migration_autosave` slot |
