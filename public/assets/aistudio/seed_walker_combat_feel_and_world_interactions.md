# PROJECT: SEED-WALKER — WAVE 2: COMBAT FEEL, STATUS BIBLE, WORLD INTERACTIONS, FAST-TRAVEL & LOADOUTS

**Document Type:** Locked Pre-Godot Specification (`Wave 2` of `seed_walker_pre_godot_todo_and_staples_plan.md`)  
**Pairs With:** `seed_walker_combat_and_mastery_system.md`, `seed_walker_core_qol_and_controls_spec.md`, `seed_walker_buff_aura_vfx_system.md`, `seed_walker_godot4_technical_plan.md`, `seed_walker_ui_cross_act_matrix.md`  
**Core Mandate:** Make every swing, jump, puddle, cracked wall, lantern warp, and build swap feel tactile, responsive, and fair—so *Seed-Walker*'s `M1–M2` Vertical Slice plays crisply from minute one.  
**Status:** Locked Blueprint v1.0 *(Wave 2 Complete · Wave 3 Next)*

---

## 1. COMBAT "GAME FEEL" TUNING TABLE *(Snappy Action, Zero Mushiness)*

These exact baseline constants plug straight into `PlayerController` & `CombatFeelManager`:

| Feel Lever | Baseline Value | Player Experience & Accessibility Option |
| :--- | :--- | :--- |
| **Hitstop *(Impact Freeze-Frames)*** | Light strike: **`24 ms`** · Heavy / Crit / Parry: **`55–80 ms`** · Boss Break-Bar Shatter: **`120 ms`** | Gives melee hits *crunchy weight* without stalling flow; **`Screen Shake & Hitstop`** slider in Options (`0–100%`) |
| **Input Buffer** | **`140 ms`** *(skills, dodge, attack cancel, jump)* | Pressing dodge or *Hearth-Spool* a hair before recovery finishes fires **on the exact first legal frame** |
| **Coyote Time** | **`120 ms`** *(walked off a cliff / dungeon catwalk)* | Forgiving jump window over ravines and stacked voxel ledges |
| **Gentle Ledge-Mantle** | Auto-vaults waist/chest edges up to **`1.35 m`** above feet | Eliminates clunky pixel-clipping during climbs & vertical combat |
| **Dodge / Step-Dash** | **`220 ms` i-frames** (`280 ms` w/ *Dual Dagger* Mastery perk) · clean dash trail | Responsive evasion synced to readable amber/crimson ground telegraphs |
| **Parry / Perfect Guard** | **`200 ms`** standard window (`260 ms` w/ *Shield / Era-Lantern* perk) | Refunds **`+18%` Chrono-Charge** + bright brass/cyan *clang* ring |
| **Floating Combat Text** | Damage (cream/gold Crit) · Heal (emerald) · **Hearth-Spool Rewind** (pearl chime) · Status procs (shape + word) | Options toggle: **`Full`** *(default)* · **`Crits & Heals Only`** · **`Off`** *(size `85%–130%`)* |
| **Safe Fall Cushion *(Locked Sync)*** | **`P.I.P.`** wind-cushion deploys past **`14 m`** | Zero cheap fall deaths—converts massive canyon drops into thrilling dust-puff landings! |

---

## 2. CANONICAL STATUS-EFFECT BIBLE *(Colorblind-Safe Shape + Clear Cleanse)*

Every status pairs **Color + Distinct Geometric Shape + Audio Tick** across all 3 Acts and *Track B* HUD icons (`seed_walker_buff_aura_vfx_system.md`):

| Status ID | Icon Shape | Duration / Max Stacks | Effect Summary | Natural Cleanse / Counter |
| :--- | :--- | :--- | :--- | :--- |
| **`bleed`** | *Split Drop* (Crimson) | `6s` · **`5` stacks** | Physical DoT; ticks stronger while sprinting | Bandage / *Hearth-Spool* `Draw` / calm stand |
| **`spore_poison`** | *Bubbling Hex* (Seafoam) | `8s` · **`4` stacks** | Steady toxic tick + subtle spore haze *(boosted in Loop 2+ Monsoon!)* | Herb tea / *Spore-Cap* tonic / Town Rest |
| **`damp_chill`** | *Frost Triangle* (Pale Cyan) | `6s` · **`1` (refreshes)** | `−18%` Stamina regen & `−12%` move speed *(never freezes player solid!)* | Torch/Lantern warmth / *Cinder* food / `Past` Era-Shift |
| **`shock_overload`** | *Jagged Bolt* (Electric Amber) | `4s` · **`3` stacks** | Interrupts casts at `3` stacks + brief arc jump to nearby foe | Rubber/Alloy grounding / *Dry* dash |
| **`cinder_burn`** | *Twin Flame* (Ember Orange) | `5s` · **`3` stacks** | Fast ember DoT + weakens heavy armor slightly (`−10%`) | Water puddle / Dodge roll ×1 / *Cool* brew |
| **`stagger_break`** | *Cracked Diamond* (Gold) | `2.5s` *(bosses: `4.5s`)* | Interrupts enemy action; **`+35%`** incoming damage window | Enemies recover w/ poise flash *(never infinite stunlock!)* |
| **`static_glitch`** | *Offset Square* (Violet-Cyan) | `3.5s` · **`1`** | Slightly scrambles **1** hotbar icon position visual / P.I.P. needle wobble *(Loop 2+ Static Tempest)* | *Chrono-Pause* pulse / *Tri-Circle* ward charm |
| **`era_weak`** | *Hollow Clock* (Era Hue) | `8s` · **`1` per Era** | **`+25%`** damage from matching *Past / Present / Future* strike | Forces fun mid-combo **`[R]` Era-Shift** swaps! |
| **`corrected_bind`** *(L4+)* | *Golden Bracket* (White-Gold) | `1.5s–2.5s` | *Calder Vail* signature snare / `1` locked *Chrono-Pause* slot | Instant burst break via *Winds*, *Unbound* trinket, or heavy strike |

*Balance Rule:* **Zero permanent-loss or hard-lock debuffs.** Player debuffs always have at least one fast active counter (*dodge, Era-Shift, Spool Draw, or nearby lantern/water*).

---

## 3. TOWN TRAINING DUMMY & SPARRING POST *(Build Playground)*

Placed quietly in a dedicated corner of each main Vehicle/Smithy yard (**Act I:** outside *Bram*'s yard in *Geode-Hearth* · **Act II:** *"Sparks" & Under-Bridge Customs* in *New Babel* · **Act III:** *Bay-88 Orbital Rig* in *Crater-01* · plus optional ***Anchor Terrace*** yard in Loop 3+):
* **Three Selectable Modes (`[E]` Toggle Sign):**
  1. **`Standard Dummy`:** Calm target showing instant **Damage / Crit / Status / Hit-Count** card (`10s` rolling average; resets cleanly after `4s` idle).
  2. **`Armored / Era-Tagged Dummy`:** Cycles *Past / Present / Future* shells + **Stagger Break-Bar** to test **Era-Shift**, **Hand Polarity rings**, and **Gem Sockets**.
  3. **`Parry Bell Post`:** Rings a steady amber telegraph swing so players can practice **Parry timing** and **`Chrono-Pause`** combo queues stress-free!
* **Safety Guarantee:** Hitting a dummy **never consumes Durability, *Hearth-Spool* Winds, or Food durations** *(refunds cooldowns gently on reset)*.

---

## 4. WORLD INTERACTIVITY & ENVIRONMENTAL PUZZLE TAXONOMY

Every interactable prop obeys one visual language across *Underworld → Overworld → Moon*:

| Prop / System | Visual Signifier | Interaction & Reward Rules |
| :--- | :--- | :--- |
| **Breakables *(Crates / Pots / Barrels)*** | Loose wood / cracked glazed ceramic / rattling ore-kegs | Break with any strike, dodge-slam, or vehicle bumper → drops small `SM/CC/PS`, basic forage, spark dust, or rare *Torn Recipe Slip* |
| **Cracked Secret Walls** | Distinct zig-zag mortar seam + soft dust drift *(**P.I.P.** gives a subtle lantern wink if **`Eyes` implant** or **`Pipe-Wisp`** is active!)* | Open with heavy Pick-Axe strike, **Satchel Charge / Bomb**, or **`Drill-Tank`** bore → reveals hidden chest, shortcut, or *Golden Spectacles* margin note |
| **Pressure Plates & Push Blocks** | Recessed brass/steel/ceramic floor bezel matching door lines | Drop a voxel crate, stand on plate, or park **Vehicle** weight to unlock gates / bridge gaps (*never soft-locks: Reset Levers sit beside every puzzle!*) |
| **4-Note Resonance Switches (`D4–A4–F#4–E4`)** | Hanging tuning chimes / glowing buoy rings emitting soft notes | Strike or ping in order (or use **`[R]` Era-Shift** chord clue in Act III!) → unlocks musical shortcut doors & *Soul-Thread* keepsakes |
| **Water, Swimming & Diving** | Clear foam tint distinguishing **Wade (`< 1.0 m`)** · **Swim (`1–3 m`)** · **Dive Zones *(Act II+ `Hydro-Sub` only!)*** | Shallow water puts out *Cinder-Burn* and refreshes *Cooling*! Swimming is stamina-friendly (**zero instant drown**: hitting `0 ST` gently buoys player back to last dry ledge with a sheepish P.I.P. bubble) |
| **Light Stealth & Ambush Openers** | Low crouch (`Ctrl` / `L3` hold optional) + crisp enemy awareness arc (`? → !`) | Landing an unseen opener grants a clean **`+40%` Ambush Strike + extra `Chrono-Charge`** — **never mandatory**; *Seed-Walker* is never a forced stealth game! |

---

## 5. FAST-TRAVEL, DUNGEON RECALL & `24 KM` ATLAS FOG-OF-WAR

### A. Way-Lantern Fast-Travel Matrix
* **Cost:** **`0 SM / CC / PS` (Always Free!)** — encouraging players to roam the `24 km` basin freely without taxing curiosity.
* **Allowed From:** Calm exterior wilds, towns, side-towns, friendly camps, and *Anchor Terrace*.
* **Blocked During:** Active boss/world-boss combat, mid-air fall, locked puzzle chamber, or mid-Migration Console *(displays plain tooltip: `"Finish encounter or step outside combat to travel."`)*.
* **Seamless Arrival:** Places player gently beside the lit **Way-Lantern Pylon** with a brief `1.5s` warm fade + soft chime *(never triggers spam auto-save — shares the `45–60s` town cooldown!)*.

### B. Dungeon Recall / Return Charm (`Way-Knot`)
* Every player starts with a reusable **`Brass Way-Knot`** (evolves cosmetically to *Transit Token → Orbital Tether*, zero charges/tax!).
* **Hold `2.0s` inside any Dungeon** (outside active boss lock): gently pulls Hero + **all packed dungeon loot & Data-Cubes** straight back to the **Gate Exterior Plaza** (runs normal dungeon-exit auto-save!).
* **Optional Toggle:** Right-clicking the *Way-Knot* lets you warp straight to your **nearest Hearth** instead.

### C. `24 km` Atlas Fog-of-War Rule *(Option A — Cartographer's Parchment)*
* **Starts Inked Yet Uncharted:** Major distant landmarks (**Geode-Hearth** silhouette, faint canyon rim, horizon tower) appear as delicate pencil contour outlines—keeping the world exciting without feeling like an empty black screen.
* **Sector Reveal (`1 km × 1 km`):** Entering a sector inks its rich voxel contours, rivers, and side roads permanently on that Seed's Atlas.
* **Way-Lantern Pulse:** Lighting a **Way-Lantern** clears the surrounding **`3×3` sector ring** instantly in one satisfying cartographic sweep (echoing *Breath of the Wild* towers, scaled gently for cozy exploration!).
* **Across Loops:** *Current Seed terrain* re-inks fresh each Seed (reflecting randomized side-towns/holds!), while the **Rumor Ledger** keeps every permanent mystery connection forever!

---

## 6. 1-CLICK BUILD LOADOUTS & SYNERGY SUMMARY (`Paper-Doll [C]`)

Going beyond cosmetic **Transmog Outfit Presets**, players get **5 Full Functional Build Loadouts** (stored per profile so favorite combos travel across Loops!):
* **Each Loadout Saves:** All **`16` equipped gear slots** + **`11` body implant toggles** *(only swaps owned items currently inside Pack/Equipment/Local Storage!)* + **`1–4` weapon hotbar skills** + optional linked **Transmog Look**.
* **Default Suggested Names (Editable!):** `1. Explorer / Miner` · `2. Dungeon Delve` · `3. Boss Duel` · `4. Vehicle Run` · `5. Free Slot`.
* **Safe Swap Rule:** Allowed in **Towns, Camps, *Anchor Terrace*, and Calm Wilds** (blocked mid-boss swing; warns cleanly if Pack lacks space for swapped-out pieces — never drops an item on the ground!).
* **Live Synergy Summary Strip (`Right Edge of [C]`):** Plain-English compact readout (no spreadsheet wall!):
  * `Power` · `Guard` · `Crit %` · `Move Speed` · `Active Era Bonus`
  * **`Resonance Load: X%`** *(Stable / Hum / Beacon)*
  * **`Active Cross-Pairs:`** e.g., `Sun-Band Echo (+12% Chrono)`
  * **`Zone Feel Badge:`** subtle *Wax & Wane* indicator (`▲ Climb` / `● Matched` / `▼ Plateau Payoff`).

---

## 7. GODOT 4.3+ .NET WAVE 2 DATA CONTRACTS

Ready for `res://core/combat/` and `res://core/world/`:

```csharp
// StatusEffectDef — single source of truth for buffs/debuffs across all 3 Acts
public sealed class StatusEffectDef {
    public string StatusId { get; init; }             // "bleed" | "spore_poison" | "damp_chill" | ...
    public string IconShape { get; init; }            // Colorblind-safe shape token
    public float BaseDurationSec { get; init; }
    public int MaxStacks { get; init; }
    public bool IsPlayerCleanseable { get; init; }
    public string CounterHint { get; init; }
}

// CombatFeelConfig — crisp timing constants (exposed partially to Options comfort sliders)
public sealed class CombatFeelConfig {
    public int LightHitstopMs { get; init; } = 24;
    public int HeavyHitstopMs { get; init; } = 65;
    public int BreakBarHitstopMs { get; init; } = 120;
    public int InputBufferMs { get; init; } = 140;
    public int CoyoteTimeMs { get; init; } = 120;
    public float LedgeMantleHeightM { get; init; } = 1.35f;
    public float BaseDodgeIFrameSec { get; init; } = 0.22f;
    public float BaseParryWindowSec { get; init; } = 0.20f;
}

// BuildLoadoutPreset — 1-click functional swap (16 gear + 11 implants + skills)
public sealed class BuildLoadoutPreset {
    public int SlotIndex { get; init; }               // 1..5
    public string Name { get; set; }
    public Dictionary<string, string> EquippedItemIds { get; init; } = new();
    public string[] ActiveImplantIds { get; init; } = Array.Empty<string>();
    public string[] SkillBarIds { get; init; } = new string[4];
    public string? LinkedTransmogPresetId { get; set; }
}
```

---

## 8. WAVE 2 COMPLETION & NEXT WAVE
* [x] **Combat "Game Feel" Table** *(hitstop, input buffer, coyote time, mantle, i-frames, parry, floating text, safe fall)*
* [x] **Canonical Status-Effect Bible** *(9 colorblind-safe statuses, durations, stacks, counters)*
* [x] **Town Training Dummy & Sparring Post** *(3 modes, zero durability/Wind cost)*
* [x] **World Interactivity & Puzzle Taxonomy** *(breakables, cracked walls, plates, `D4–A4–F#4–E4` switches, water/dive, light stealth)*
* [x] **Fast-Travel, `Way-Knot` Dungeon Recall & Cartographer's Fog-of-War**
* [x] **5 One-Click Build Loadouts & Live Synergy Summary Strip**
* **Next Up → Wave 3:** Display/Graphics options, Closed Captions w/ speaker tags, Controller ergo & Assist Mode, Shareable Seed Codes, Medal/Achievement Ledger, Lifetime Stats, Jukebox/Sound Test & Steam Deck sleep/resume safety.
