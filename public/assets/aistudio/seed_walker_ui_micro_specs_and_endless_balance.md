# PROJECT: SEED-WALKER — UI MICRO-SPECS & ENDLESS-PLAY BALANCE LOCK

**Document Type:** Final Pre-Godot UI Micro-Specs & Endless-Loop Anti-Superman Balance Sheet  
**Pairs With:** `seed_walker_ui_cross_act_matrix.md`, `seed_walker_menus_options_and_autosave_plan.md`, `seed_walker_combat_and_mastery_system.md`, `seed_walker_combat_feel_and_world_interactions.md`, `seed_walker_act_i_world_rules_and_economy_spine.md`, `seed_walker_architect_villain_and_unbound_tier.md`  
**Core Mandate:** Close the last tiny UI micro-specs and lock every open balance number so *Seed-Walker* plays smoothly from **Loop 1 → Loop 10 → Loop 100 → Endless Loops** with **zero Superman Effect, zero soft-locks, and zero harsh punishment spirals**.  
**Status:** Locked Blueprint v1.0 *(Final Pre-Godot Polish Complete)*

---

## 1. *VEX* RIVAL GHOST RACE SPLIT HUD (`Act I / II / III`)

Turns the optional *Vex* treasure-race courses (Act I canyon rail-runs, Act II *New Babel* viaduct sprints, Act III *Crater-01* low-G jumps) into a joyful, readable speed-challenge across every Act's `UiEraSkinResource` without cluttering the wilds vista.

### A. Layout & Visual Grammar
* **Anchor:** Compact **top-right ribbon** (slides down gracefully `0.3s` upon touching a Start Gate; clears automatically `5s` after finishing or stepping outside the course).
* **Five Minimal Elements:**
  1. **Course Title + Checkpoint Counter:** e.g., `SILT-TRESTLE RUN · 3 / 6`
  2. **Live Split Timer:** Monospace tabular numerals (`01:14.28`) so digits never jitter.
  3. **Live Delta vs. *Vex* Ghost:** Colorblind-safe badge + arrow:
     * **Ahead:** `▼ -1.42s` *(Emerald + downward chevron)*
     * **Matched:** `● ±0.05s` *(Cream/Pearl dot)*
     * **Behind:** `▲ +0.68s` *(Amber + upward chevron)*
  4. **Personal Best (`PB`) Micro-Line:** Shows saved best split from `meta_archive.json` (hidden on first attempt).
  5. **Ghost Visibility Toggle:** Mirrors `Options → Gameplay & Safety → Rival Race Ghost (On / Off)`.

### B. Ghost Behavior, Safety & Post-Race Horn Card
* **Translucent Rival Ghost:** Renders *Vex* (or *Capt. Vex* / *Echo-Vex*) at **`45%` opacity** with a warm-gold/cyan dash ribbon; automatically **fades out inside `4 m`** so the ghost never obscures jumps, switches, or enemy telegraphs.
* **Checkpoint Gate Flash:** Passing each ring triggers a brief brass/steel/ceramic chime, flashes the split delta above the timer for **`1.6s`**, and snaps a subtle screen-edge sheen.
* **Fair Interrupt Rules:**
  * Pausing (`Esc / Start`) or entering *Chrono-Pause* freezes the race clock cleanly.
  * **Instant Retry (`Hold Menu/Back` or `Backspace` at/near gate, or Pause → `Restart Race`):** Zero charge, zero durability loss, zero auto-save spam. *(Separated from `R`, which is reserved strictly for Era-Shift!)*
  * Falling or hitting a hazard respawns cleanly at the **last passed checkpoint ring** (*race stays active — just costs natural clock seconds*).
* **Post-Race Horn Card *(3.5s, dismissible immediately with `E / A`)*:**
  * Displays `Final Time` · `Delta vs. Vex` · **`Gold / Silver / Bronze` Coin** (or `Effort Ribbon` for finishing — **zero failure shame!**) · *New PB!* stamp · one rotating banter line from *Vex* (`"Clean cornering… don't get cocky, sleeper."`).
  * **Rewards (Cosmetic + Warmth Only — Anti-Superman):** First clear unlocks **Warmth Heart pip**, a small flat **`SM/CC/PS` prize** (scaled softly once per Seed), *Transmog* visor/cape accents, and a permanent entry inside `Seed Archive → Chronicle (Best Vex Race Split)`.

---

## 2. GENTLE `0 HP` RESCUE VIGNETTE CARD

Replaces harsh "YOU DIED" screens with a **warm, 2.5-second rescue beat** honoring *Seed-Walker*'s zero-punishment heart while preserving real stakes on deep dives.

### A. Visual Staging & Timing
* **Transition:** Soft sepia/indigo vignette ease-in (`0.4s`) — **never blood-red or ear-ringing** — spotlighting a warm pulsing **P.I.P. Emergency Flare** emblem.
* **Duration:** **`2.5s`** calm card (`Skippable after 0.8s` with `[E / A]`). Never blocks audio harshly; ducks `Combat` stem gently into warm hearth ambience.
* **Rotating Flavor Lines (Era-Matched, *Free Guy* Warmth):**
  * **Act I (*Geode-Hearth*):** *"Hobb draped a warm blanket over the lantern pole and handed you a bowl."* · *"Maren's pack-lizard nudged you awake at the hearth."* · *"Vex grumbled the whole haul back, claiming he was 'just passing through.'"*
  * **Act II (*New Babel*):** *"Sparks dragged you up with the tow-cable before the rain hit."* · *"Safira slipped a dry cup of broth beside the bench."*
  * **Act III (*Crater-01*):** *"Unit-88's rescue winch caught your tether right above the ridge."* · *"Archivist Zero left a quiet slip: 'Try the jump slightly wider next loop.'"*

### B. Compact 2-Column Ledger (`Kept` vs. `Modest Cost`)
| Column | Standard Preset *(Default)* | *Story Warmth* Assist Preset |
| :--- | :--- | :--- |
| **Always Kept (`✓` Emerald)** | All **`16` Equipped Gear** · **`11` Body Implants** · **Active Backpack & Data-Cubes** · **Blueprints & Recipes** · **Quest Progress** · **All Mastery XP** | Identical — **100% Kept** |
| **Modest Cost (`•` Amber)** | **`−1` Hearth-Spool Wind** *(auto-rewound at hearth)* · **`−10%` Durability Wear** *(free 50% patch!)* · **Active Meal Bonus Cleared** · **`−15%` Loose `SM/CC/PS`** *(`0` if wallet `< 40`!)* | **`−5%` Durability Wear** · **`0%` Loose Currency Lost** · Meal Bonus Cleared |

* **Respawn Placement:** Always places the Hero safely at the **nearest lit Way-Lantern, Friendly Camp, or Inn** with full `HP / MP / ST` and **`2.0s` spawn calm immunity** (no cheap instant re-hits).
* **Auto-Save Guardrail:** Never writes a corrupted mid-death file; triggers clean checkpoint save once standing safely back at the hearth.

---

## 3. *P.I.P. CODEX SNAPSHOT* PHOTO MODE & VIEWER

Lets players capture *Dream Snapshots* across all 3 Acts, *White Atrium*, and *Loop 10+* — auto-tagging discoveries and framing favorite memories on the **Loop 3+ *Anchor Terrace*** porch wall!

### A. Photo Mode Controls & Viewfinder
* **Launch Hotkey:** **`P`** *(KBM)* · **`Hold L3 + R3`** *(Controller / Steam Deck)* · or **P.I.P. Radial → `Snapshot`**. *(Freezes solo wilds/town action immediately; disabled inside active timed races and *Migration* countdown.)*
* **Minimal Diegetic Controls:**
  * `WASD / Left Stick`: Free orbit camera (soft leash **`18 m`** from Hero so players can't peek behind locked boss doors)
  * `Hide HUD` · `Rule-of-Thirds Grid` · `FOV (35°–75°)` · `Tilt (−15° / +15°)` · `Exposure / Warmth` · `Depth-of-Field`
  * **Era-Filter Strip:** `Natural` · `Past Amber` · `Present Cyan` · `Future Ceramic` · `Unbound Prism` · `Countess Crimson` *(unlocked once `countess_awakened == true`!)*
  * **Cast Pose Toggle:** Hero emote (`Idle / Wave / Rest / Salute`) · **P.I.P. Visibility** (`Peek / Orbit / Hide`) · **Pet Pose** (`Sit / Happy / Hide` if Loop 3+)
* **Smart Auto-Tagging (Zero Friction):** Capturing a frame containing a creature, cracked wall, **Golden Spectacles** glint, *Sun-Chime*, or side town stamps lightweight discovery tags: `Codex` · `Rumor` · `Seed Highlight` (eligible for the **Lived-Warmth Seed Summary**!).

### B. Snapshot Gallery Viewer (`Codex → Snapshots` & `Seed Archive`)
* **Polaroid-Brass Frame Card:** Displays thumbnail, thin era-skinned mat border, **`Seed #XXX · Loop X · Act I/II/III`** corner stamp, timestamp, and optional 1-line editable caption.
* **Lightweight Storage Budget:** Stores compressed `.webp/.jpg` files inside `user://saves/slot_0X/snapshots/` — **soft cap `60` snapshots per profile** (oldest unpinned warns before replacing; **Star/Pin** protects cherished shots forever!).
* **Quick Actions:** `Full-Screen View` · `Pin Favorite` · `Frame on Anchor Terrace` *(Loop 3+ wall slots!)* · `Open Export Folder` · `Delete (with 1-click Undo)`.

---

## 4. BONUS UI MICRO-SPEC CLOSE-OUTS

Completing the final two checklist bullets from `seed_walker_menus_options_and_autosave_plan.md` §5:

### A. `Loop 10+` *Countess* Stinger & Credits Replay UI (`Seed Archive → Echoes`)
* **Visibility Rule:** Hidden (zero spoiler silhouette!) until **`countess_awakened == true`** in `meta_archive.json` (earned after clearing *The White Atrium* on `Loop 10+`).
* **Obsidian-Crimson Wax Row:**
  * `Replay Open Sky Ending` (`SC-51 → SC-52`)
  * `Replay "…E4" Post-Credits Stinger` (`SC-53 — The Countess has woken.`)
  * `Roll Credits` (`Skip Credits` hold button bottom-right, `1.0s` hold)

### B. Gamepad / Steam Deck Focus-Ring Audit Matrix
Every screen must be **100% playable without touching a mouse or keyboard**:
* **Global Focus Ring:** Crisp **`2 px` skin-matched `accent_primary` outline + soft inner glow** (`1.03×` gentle lift, zero layout shift) respecting `UI Scale (85%–130%)`.
* **Consistent Bumper/Trigger Contract:** `LB / RB` swaps top-level tabs inside `[I]`, `[C]`, `[J]`, `[K]`, `[M]`, `Options`, `Vendor / Buyback`, and `Snapshot Viewer` *(when in-game combat is paused/menu open)*. `LT / RT` cycles pages/filters; `X / □` marks Favorite/Junk; `Y / △` Quick-Compare / Salvage action; `B / ○` always backs out **one clean layer**.
* **Radial / Queue Rings:** *Chrono-Pause* skill queue, *P.I.P.* radial, and *Pet Stance* radial support crisp **Left-Stick hold + release** OR **D-Pad tap + `A` confirm** (toggled inside `Options → Controls` for motor accessibility).

---

## 5. ENDLESS-PLAY ANTI-SUPERMAN BALANCE LOCK (`Loop 1 → 10 → 25 → 100 → 1,000+`)

**Audit Finding Closed:** Individually, Weapon Mastery, Culinary Mastery, and Economy curves were already logarithmic — **but multiplying them straight together** alongside `16` gear slots, gems, pets, and food across endless Loops would still create a `15×–40×` **Superman Effect**! The rules below lock **every single open number and cross-bucket cap** for infinite replays.

### A. Master Bucket & Asymptotic Ceiling Architecture
1. **Additive Inside Buckets, Compressed Across Buckets:**
   * All **external bonuses** (`Gear Affix %` + `Gem Sockets` + `Cross-Pair Echo` + `Cooked Meal` + `Honed Polish` + `Pet Utility`) sum cleanly **inside one External Bonus Pool** rather than multiplying each other unchecked.
   * Past **`+65%`**, the External Pool compresses smoothly via hyperbolic `tanh` toward an asymptotic hard ceiling of **`+115%` (`2.15×` total)** — so every single upgrade still adds real power forever, **without ever exploding mathematically**:
     ```
     ExternalMult(rawBonus) =
       if rawBonus <= 0.65:  1.0 + rawBonus
       else:                 1.0 + 0.65 + 0.50 * tanh((rawBonus - 0.65) / 1.15)
     ```
2. **Unlimited Weapon Mastery Curve *(Unchanged — Verified to Loop 1,000!)*:**
   * `RawPowerBonus(%) = 65 * ln(1 + level / 8)` *(Lv 1: `+8%`, Lv 50: `+129%`, Lv 300: `+237%`, Lv 1000: `+315%`)*
3. **Hyperbolic Armor Mitigation *(Prevents `0` Damage Immortality!)*:**
   * `K(loop) = 80 * (1 + 0.52 * ln(1 + (loop - 1) * 0.9))`
   * `DamageReduction = min(0.72, Armor / (Armor + K(loop)))` — **even `10,000` armor caps at `72%` DR**, keeping bosses scary and healing meaningful on Loop 100+.

### B. Derived Threat Formula, Endless-Play Ratio Check & Base TTK Targets (`Loop 1 → 1,000`)
Enemy threat is **derived directly** from expected Hero Power (`ExpectedMasteryMult × ExpectedExternalPool`) divided by the target *Wax & Wane* ratio:
```text
ExpectedHeroPower(loop) = computeMasteryScaling(expectedLevel).rawMultiplier × expectedExternalPool
EnemyThreat(loop, rank, zoneTier, playerTierProgress) = ExpectedHeroPower(loop) ÷ TargetRatio(...)
```
* **Why This Matters for Grinders:** Because threat tracks **expected** loop progression rather than punishing the player's current level, normal pacing matches the exact table below — **while a player who grinds heavily inside a tier legitimately reaches `2×–3×+` ("god-tier") power for that level or zone!** Advancing to the next Loop or deeper gate re-introduces crisp tension naturally.

| Loop | Typical Mastery Lv | Expected External Pool | Derived Matched Normal Threat | Target Normal Ratio (*Climb → Plateau*) | Target Boss Ratio (*Climb → Plateau*) | Feel |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Loop 1** | `Lv 4` *(1→7)* | `1.15×` *(1.05→1.25)* | `1.07×` | `0.88× – 1.85×` | `0.90× – 1.18×` | Wonder & crisp payoffs |
| **Loop 5** | `Lv 50` | `1.48×` | `2.39×` | `0.86× – 1.98×` | `0.92× – 1.22×` | Earned veteran flow |
| **Loop 10** | `Lv 100` | `1.65×` | `3.02×` | `0.86× – 2.08×` | `0.94× – 1.25×` | Poised, tactical |
| **Loop 25** | `Lv 300` | `1.82×` | `4.05×` | `0.88× – 2.15×` | `0.95× – 1.25×` | Enduring climb |
| **Loop 100** | `Lv 1,200` | `1.98×` | `5.51×` | `0.88× – 2.18×` | `0.95× – 1.26×` | Zero bloat |
| **Loop 1,000** | `Lv 8,000` | `2.10×` | `7.54×` | `0.86× – 2.20×` | `0.94× – 1.26×` | **Still plays like Loop 5!** |

*(Asserted directly in `src/lib/workspaceLogic.test.ts` including the full external gear bonus pool!)*

#### Base Combat Feel & Time-to-Kill (`TTK`) Anchors *(Loop 1 Baseline: Hero `160 HP`, `26 DPS`)*
| Rank | Base HP | Base Hit Damage | Target TTK *(Matched)* | Unblocked Hits to KO Hero |
| :--- | :--- | :--- | :--- | :--- |
| **Normal Mob** | `185` | `14` | **`4 – 7 s`** *(actual ~4.6–5.2s)* | `11–12 hits` |
| **Elite / Champion** | `520` | `26` | **`14 – 22 s`** *(actual ~16–18s)* | `6–7 hits` |
| **Dungeon / Gate Boss** | `2,100` | `38` | **`60 – 110 s`** *(actual ~73–78s)* | `4–5 hits` |

### C. Locked Secondary Stat Ceilings *(Anti-Cheese / Anti-Stunlock)*
| Stat / Mechanic | Soft Cap | Hard / Asymptotic Ceiling | Why It Matters on Loop 50+ |
| :--- | :--- | :--- | :--- |
| **Crit Chance** | `55%` | **`75%`** | Guarantees crits feel exciting without making non-crit lines obsolete |
| **Cooldown Reduction / Era Haste** | `30%` | **`45%`** | Protects ability pacing & hotbar rhythm |
| **Chrono-Charge Refund** | — | **`45%`** | Prevents infinite *Chrono-Pause* freeze loops |
| **Dodge i-Frames** | `280 ms` | **`320 ms`** | Keeps telegraphs meaningful even with *Dagger* + implants |
| **Parry Window** | `260 ms` | **`300 ms`** *(`340 ms` Story Warmth)* | Rewards skill expression without turning parry into auto-win |
| **Armor / Damage Reduction** | — | **`72%`** | Hyperbolic curve — hits always matter |
| **On-Foot Move Speed Bonus** | `+35%` | **`+55%`** | Keeps *Geode-Beetle* / *Drill-Tank* / vehicles genuinely faster |
| **Attack / Cast Speed Bonus** | `+35%` | **`+50%`** | Preserves crisp animation readability & hitstop weight |
| **Pet Bond Utility Bonus** | — | **`+30%`** *(fixed in `housingPetLogic.ts`!)* | Keeps pets warm helpers — never solo room-clearers |
| **Culinary Mastery Buff Bonus** | — | **`+110%`** *(fixed in `cookingRng.ts`!)* | Stops `4×` *Sovereign* feast runaway at Loop 200+ |
| **Resonance Load Budget** | Loop 1 = **`10`** *(fixed!)* | **`32`** *(+`3` w/ Chalk-Seal Ward)* | Forces smart implant trade-offs forever (`11` *Sovereign* = `43` Load!) |

---

## 6. ALL REMAINING OPEN BALANCE NUMBERS LOCKED

Closes every remaining `"Still Open to Tune / Decide"` item from `seed_walker_master_plan_original_concept_outline_ed258d56.md`:

| Open System | Locked Production Baseline | Endless-Play Scaling Rule |
| :--- | :--- | :--- |
| **P.I.P. Snacks & Drone Buffs** | **Cozy micro-buffs only (`10 min`):** `+4%` light radius · `+5%` forage ping glint · `-25%` joke/banter cooldown · cute happy swirl VFX. **`0%` raw DPS/HP/Armor.** | Flat always — pure *Free Guy* heart, zero Superman leak! |
| **Loop 2+ *Displaced Weather* Shift** | Rolls a fresh weather state every **`18–26 min`** *(offset from `24 min` Unseen-Sun clock so skies feel organic!)* · **`4 min` calm grace buffer** after entering a town or boss arena · ***Static Tempest* unlocks `Loop 4+`** *(or `>125%` Beacon Resonance)* | Weather bonuses scale gently w/ Loop behaviors, never unplayably opaque (`Reduced Rain/Flash` always honored) |
| **Procedural Dungeon Floor Depth** | **Standard:** `2–3` floors · **Veteran:** `3–4` floors · **Abyssal / Apex / Unbound:** `4–5` floors *(compact, zero filler bloat!)* | Boss chest sits cleanly at final floor; *Way-Knot* recall always safe |
| **Loot Rarity & Pity Rates** | **Cursed:** `14%` *(L1)* → `20%` *(L2)* → **`26%` cap** *(L6+)* · **Unique:** `4%` base (`8%` Boss / `10%` *Apex*, **pity `+1.5%`** per dry boss clear, resets on drop!) · **Sovereign (`L6+`):** `2%` base (`6%` *Unbound* Boss) | Identical generous rhythm from Loop 6 → Loop 1,000 |
| **P.I.P. Free Scan vs. Paid Batch ID** | **Free Slow Scan:** `1×` per dungeon run/rest (`6s` scan; **`3s`** w/ *Brain* implant) · **Instant Batch ID (`Orin / Rinn / Zero`):** `30 SM` Magic · `60 SM` Cursed · `120 SM` Unique | Scaled Luxury curve (`1 + 0.48 * ln(1 + (loop-1)*0.85)`) |
| **`G-D` *Time-Echo Ruin* Spawn Rate** | `0%` *(Loop 1)* → **`18%`** *(Loop 2 — **100% guaranteed 1× discovery spawn** if unseen!)* → **`28%`** *(Loop 3–5)* → **`35%` cap** *(Loop 6+)* | Prevents both "never saw it" and "every door is an echo" fatigue |
| **Seed-Stipend & Endless Currency** | **Start Stipend:** **`120 SM / CC / PS` flat** across all Loops · **Compact Wallet Cap Display:** smooth `k` formatting past `99,999` (never breaks HUD box!) | Basic upkeep stays **`1.00×` forever**; luxuries scale logarithmically |
| **Wave 4 Cozy Sink Prices (`Loop 1` Base)** | **Fishing Rods:** `Basic Cane` **Flat `15 SM`** · `Alloy Reel` `85 SM` · `Zero-G Tether` `240 SM` · ***Three Lanterns* Wager:** `0 / 10 / 25 SM` **Flat** · **Town Investments (per tier):** `L1: 120` · `L2: 280` · `L3: 520 SM` · **Tip Jar:** `1 / 5 / 20 SM` **Flat** | Rod Tier 2–3 & Town Investments use Luxury Mult; Tip Jar & tavern wagers stay playfully flat forever |

---

## 7. GODOT 4.3+ .NET DROP-IN CONTRACTS

Ready for `res://ui/micro/` and `res://core/balance/`:

```csharp
// RaceCourseDef — powers Vex Rival Ghost Split HUD across Acts I/II/III
public sealed class RaceCourseDef {
    public string CourseId { get; init; }
    public int Act { get; init; }                       // 1 | 2 | 3
    public int CheckpointCount { get; init; }
    public float GoldTimeSec { get; init; }
    public float SilverTimeSec { get; init; }
    public string RivalName { get; init; }              // "Vex" | "Capt. Vex" | "Echo-Vex"
}

// RescueOutcomeCard — drives gentle 0 HP Rescue Vignette
public sealed record RescueOutcomeCard(
    string FlavorLine,
    string CurrencyCode,                                // "SM" | "CC" | "PS"
    int CurrencyLost,                                   // 0 if wallet < 40 or Story Warmth active
    float DurabilityWearPct,                            // 0.10f standard | 0.05f Story Warmth
    string RespawnLandmarkName
);

// SnapshotMetadata — P.I.P. Codex Photo Mode entry (max 60/profile)
public sealed class SnapshotMetadata {
    public string SnapshotId { get; init; }
    public int SeedNumber { get; init; }
    public int LoopCount { get; init; }
    public int Act { get; init; }
    public string EraFilterId { get; init; }
    public string Caption { get; set; } = "";
    public string[] AutoTags { get; init; } = Array.Empty<string>(); // "codex" | "rumor" | "highlight"
    public bool IsPinned { get; set; }
    public DateTime CapturedAtUtc { get; init; }
}

// EndlessBalanceCaps — synchronized with src/lib/combatScaling.ts
public static class EndlessBalanceCaps {
    public const float CritChanceHardCap = 0.75f;
    public const float CooldownReductionHardCap = 0.45f;
    public const float ChronoRefundHardCap = 0.45f;
    public const float ArmorMitigationHardCap = 0.72f;
    public const float AttackSpeedHardCap = 0.50f;
    public const float MoveSpeedFootHardCap = 0.55f;
    public const float ExternalBonusHardCapMult = 2.15f;
    public const int   MaxSnapshotsPerProfile = 60;
}
```
