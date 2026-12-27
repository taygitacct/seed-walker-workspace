# PROJECT: SEED-WALKER — COMBAT, CHRONO-PAUSE & UNLIMITED MASTERY SPEC

**Document Type:** Combat Design, Targeting Modes, Mastery Progression & Anti-Superman Scaling  
**Core Model:** Real-Time *AQ3D*-Style Core + Optional *Chrono-Pause* Tactical Beat  
**Targeting:** Classic *AQ3D* Soft Lock-On *(Default)* + Free Action Mode *(Optional Toggle)*  
**Progression Rule:** Unlimited Persistent Weapon Mastery + Sub-Linear Anti-Superman Scaling  
**Status:** Locked Blueprint (Pre-Production)

---

## 1. HYBRID COMBAT MODEL (*AQ3D* CORE + *CHRONO-PAUSE*)

*Seed-Walker* blends **80% snappy real-time action** with **20% optional tactical time-freeze**, keeping dungeon dives fast and responsive while rewarding players who master their tools and time-travel gear:

### A. Real-Time Core (Always On)
* **Approachable 4–6 Skill Hotbar:** Left/right weapon strikes plus 4 active toolset skills on crisp, short cooldowns—matching *AQ3D*'s readable rhythm across both **on-foot combat** and **vehicle forms** (*Drill-Tank*, *Hydro-Sub / Airship*, *Starfighter / Mech*).
* **Readable Ground Telegraphs:** Enemies project crisp amber/crimson floor shapes over wet voxel stone (e.g., *Shard-Mantis* double-slash line, *Spore-Hulk* toxic ring, *Rail-Burrower* erupting circle, *Ruin-Sentinel* halberd arc).
* **Lightweight Mobility:** Responsive step-dodge, cancel windows, and vertical ledge hops suited to the cast's breathable warm-weather silhouettes.

### B. Optional *Chrono-Pause* Tactical Beat (The Turn-Based Mix)
* Spending **Chrono-Charge** (kept **separate** from **Health**, **Mana**, and **Stamina** so single-stat combos cannot break combat balance; see `seed_walker_healing_cooking_and_rng_scaling.md`) lets the player tap a single button to **freeze or dramatically slow time** (inspired by *FF7 Remake*'s Tactical Mode and *V.A.T.S.*).
* Inside a *Chrono-Pause* beat, players can:
  * **Queue a Multi-Step Combo:** Chain 2–3 skills across weapon swaps or **Era-Shift** triggers (*Past* root → *Future* shock).
  * **Command P.I.P. Directly:** Scan an unidentified threat, interrupt a glowing telegraph, or drop a localized **Era-Shift** pulse.
  * **Target Precision Weak Points:** Line up shots on phasing *Leak-Wraiths*, *Ruin-Sentinel* eye slits, or World Boss armor cracks.
* **Never Mandatory for Trash Mobs:** Fast players can clear standard packs purely in real time without pausing once; tactical players can pause frequently to outsmart lethal *Apex* encounters and **Architect Trials**.
* **Loop 4+ Villain Twist:** In late Loops, **Calder Vail (*The Architect*)** can politely *un-pause* or step *inside* your *Chrono-Pause* frame with his glass pause chime.

---

## 2. DUAL TARGETING MODES (PLAYER CHOICE)

Switchable anytime from settings or a quick toggle—both share identical loot, damage balance, and Mastery XP:

| Mode | Status | How It Feels | Best For |
| :--- | :--- | :--- | :--- |
| **Classic Soft Lock-On (*AQ3D* Style)** | **Default** | Auto-attaches to the nearest threat in front, lets you cycle targets cleanly (`Tab` / click), and steers melee swings and projectiles gently toward the locked target while you dodge telegraphs. | Relaxed dungeon loops, learning new weapon kits, controller/casual play, readable *Chrono-Pause* queuing. |
| **Action Aim Mode (Optional)** | **Optional Toggle** | Free cursor/facing directional swings, manual projectile leading, and positional cone cleaves—rewarding skilled spacing with crisp bonus **Chrono-Charge** on clean weak-point or multi-target hits. | *Diablo*/*Terraria* veterans seeking tighter twitch control and skill-expressive clears. |

---

## 3. GEAR-AS-CLASS & UNLIMITED WEAPON MASTERY

Instead of locking players into permanent rigid classes, **your 16 equipped carryover slots (plus 11 body implants) define your build**—and every weapon family levels up **permanently with no hard level cap** across endless Seed Loops.

### Weapon Families (All Persist Across Seed Migration)
| Family | Role & Rhythm | Signature Mastery Unlock Flavors | Vehicle Hotbar Echo |
| :--- | :--- | :--- | :--- |
| **Heavy Blade / Pick-Axe** | Wide cleaves, stagger, ore-breaking armor shred | Wider telegraph-interrupt window, shockwave slam, faster recovery cancels | *Drill-Tank* ramming bore & shock slam |
| **Dual Daggers / Shard-Blades** | Rapid bleed/crit chains, agile side-steps | Longer dodge i-frames, stacked combo speed, bonus *Chrono* per crit | *Starfighter* rapid twin-blasters |
| **Polearm / Halberd** | Sweeping control, keep-away reach, poise breaks | Piercing lunges, multi-target knockback arcs, bonus vs. lunging foes | *Hydro-Sub* harpoon & sweep pulse |
| **Tool-Wrench / Blunt Hammer** | Turrets, shield-breaks, *Micro-Rewind* utility | Faster gadget placement, stun extension, temporary bridge/shield patches | *Drill-Tank* repair pulse & seismic thump |
| **Crystal Focus / Staff** | Elemental/Spore range, P.I.P. tether amplifiers | Extra *Chrono-Pause* queue slot, status-burst priming, beam splits | *Airship / Starfighter* lock-on plasma volleys |
| **Shield / Era-Lantern (Off-Hand)** | Parry windows, *Past/Present/Future* combat pulses | Wider perfect-guard window, era-combo primer bursts, reflective arcs | Vehicle energy deflector & Era pulse |

### Unlimited Mastery Progression (Persists in `meta_save.json`)
* **Never Wiped:** While bases and chests reset during the Act III **Seed Migration**, **all Weapon Mastery XP & ranks carry forward permanently**.
* **No Hard Level Cap:** Players can take a beloved family to Mastery 10, 50, 120, 300+ across dozens of playthroughs—always earning something tangible without breaking game balance.
* **Horizontal Over Vertical:** Past early foundational ranks, Mastery rewards lean into **mastery feel & expression**:
  * Shorter animation-cancel windows & snappier combo chains
  * Extra *Chrono-Pause* queue slots & partial Chrono-Charge refunds on perfect interrupts
  * Higher synergy with **Era-Shift** swaps & **Loom-Weave** *Sovereign* relics
  * Prestige cosmetics: subtle weapon-trail glints, stance flourishes, and *tri-circle* mastery sigils visible on your Hybrid 2.5D sprite

---

## 4. ANTI-"SUPERMAN EFFECT" SCALING PHILOSOPHY

Because *Seed-Walker* is designed for **nearly unlimited replays**, naive linear scaling (`+10% damage per level forever`) would quickly let veterans vaporize every dungeon and get bored. Instead, four interlocking guardrails keep Loop 10, Loop 25, and Loop 100+ feeling **rewarding, stylish, and dangerous**:

### Pillar 1 — Logarithmic Raw Stat Curve (Sub-Linear Growth)
Every single Mastery level strictly increases raw power, **never hitting a dead cap**, but the marginal gain tapers smoothly:

```
Raw Power Bonus (%) = 65 * ln(1 + level / 8)
```

* **Level 1:** `+8%` — noticeable first-step reward
* **Level 10:** `+53%` — feels confident and tuned
* **Level 50:** `+129%` — true veteran poise
* **Level 100:** `+169%` — strong, *not* godlike
* **Level 300:** `+238%` — enduring climb without breaking the math (`+3000%` linear Superman bloat is impossible!)

### Pillar 2 — Loop-Matched *Wax & Wane* Scaling (All Enemies)
Rather than flat rubber-banding, **all enemies** ride a **rhythmic *Wax & Wane* plateau wave** synced to your current **Seed Loop**, **Zone/Dungeon Tier**, and **Gear Progress**:

```
LoopBase              = 1 + 0.52 * ln(1 + (loop - 1) * 0.9)
WaveOffset            = -0.26 * tanh(1.5 * (player_tier_progress - target_zone_tier))
NormalMobThreat       = clamp(LoopBase + WaveOffset - 0.12, 0.55, 99.0)
```

* **Climb Phases (*"Need More Gear"*):** Pushing into a new ring, gate, Era-Shift, or Loop lifts enemies slightly ahead (`0.78×–0.92×` Hero ÷ Threat)—spurring mining, forging, cooking, and upgrades.
* **Plateau Payoffs (*"Overpower Normal Mobs!"*):** Right after completing a new gear tier or mastery spike, **normal enemies fall cleanly below you (`1.45×–2.20×`)**, letting you genuinely sweep patrols and celebrate your work—while **Elites, Bosses, and *Calder Vail*** (scaled personally via his **Golden Spectacles** telemetry) stay sharp and tactical! See `seed_walker_architect_villain_and_unbound_tier.md`.

### Pillar 3 — Behavioral Escalation Over Pure HP Sponges
Higher Loops add **new mechanics**, not just thicker health bars:
* **Loop 1:** Clean single telegraphs, calm lighting, zero weather drift.
* **Loop 2+:** **Displaced Weather** buffs (*Spore-Hulks* swell in Monsoon, *Leak-Wraiths* spike in Static Tempest) + faster telegraph recovery.
* **Loop 3+:** Enemy packs mix **Era-Shift resistances** (encouraging mid-combo *Past / Present / Future* swaps) and double-step feints.
* **Loop 4–6+:** **Calder Vail's** *Corrected Champions* gain brief shield phases and **Chrono-Pause** resistance—turning veteran combat into genuine skill duels.

### Pillar 4 — Switching Styles Stays Fun
Trying a fresh Level 1 weapon on Loop 15 never feels hopeless because **veteran armor, *Chrono* fundamentals, and P.I.P. upgrades** protect you while your new weapon catches up rapidly via **cross-family catch-up XP** (higher loops grant richer Mastery XP per kill).

---

## 5. GODOT 4 IMPLEMENTATION NOTES

* **`TargetingController` (`Node`):** Supports instant swap between `SOFT_LOCK_AQ3D` (cone + distance scorer + `Tab` cycling) and `ACTION_AIM` (raycast ground plane cursor / facing vector).
* **`ChronoPauseManager` (`Autoload`):** Drives smooth `Engine.time_scale` ramp (`1.0 → 0.08` tactical slow or `0.0` freeze), applies a subtle low-pass audio filter & **polite glass shimmer** on the `Music`/`Ambience` buses (matching the Soundscape plan), stores the queued command buffer, and allows **The Architect** boss state machine to emit an `override_pause()` signal in Loop 4+.
* **`MasteryProfile` (`Resource` inside `meta_save.json`):** Stores unlimited integer XP/level per weapon family, unlocked horizontal perk IDs, and equipped prestige trail tints so Seed Migration preserves every hour of mastery.
* **`ScalingCalculator` (pure helper script):** Single source of truth computing `raw_power_bonus`, `chrono_refund`, `enemy_threat_mult`, and behavioral affix pools from `(mastery_level, loop_count, dungeon_depth, gate_difficulty)`.
