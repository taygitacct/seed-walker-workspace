# Seed-Walker Design Review Remediation Plan

A complete, phased remediation plan covering every blocker, player-expectation gap, design risk, and "Punch It Up" opportunity in **Seed-Walker design review.md**, aligned across all design specifications, canon references, interactive workspace simulators, and automated integrity tests.

> [!IMPORTANT]
> **Confirmed Decisions & Remaining Choice Gate**
>
> - **Confirmed — Full-Scope Pass:** Address every review item across design specs, interactive workspace calculators/views, and automated tests (no Godot client scaffolding yet; this prepares a rock-solid pre-M0 contract).
> - **Confirmed — All Systems Active from Act I + Grinder Freedom:** Keep all 16 equipped slots, 11 body implants, 4 separated resource pools (`HP / MP / ST / CHR`), durability/patch-polish, sockets, ring polarity, cooking, and Era-Shift available from Act I, with bonuses scaling smoothly alongside progression. Grinding hard in a tier is explicitly allowed to feel overpowering ("god-tier") inside that tier, rather than artificially rubber-banded down.
> - **Confirmed — Four Spec Clashes Resolved:** Raw material stack cap = **`999`** (food/consumables `99`, gear `1`); swapping a gem in the wilds = **returns old gem to pack** (non-destructive); Static Tempest unlock = **`Loop 4+`** (or `>125%` Beacon Resonance); Options menu = **`5 tabs`**.
> - **Open Choice — World Density & Hero Rendering (see decision table below):** Pending your reply on whether to keep **`24 km` as a sparse/vista-framed outer basin with a dense `4–6 km` inner core** (recommended compromise preserving your 24 km vision without empty travel) and whether the hero switches to a **3D voxel model with a pixel-style shader** (recommended) vs. **5-view mirrored sprites**.

---

## 1. Overview & Core Concept

**What It Does:** Elevates the *Seed-Walker* pre-production workspace from "polished menus & QoL" to a mathematically verified, input-complete, save-safe, scope-realistic blueprint ready for Godot **M0**.

**Target Audience:** Project owner, writers, designers, artists, and engineers building *Seed-Walker* and reviewing its live web design workspace.

**Key Value:**
1. Eliminates every pre-M0 bug before a single line of gameplay code is written (broken balance table, missing combat/building bindings, save-duplication race, impossible 30-minute tutorial distance, unverified C# + voxel assumption).
2. Preserves your creative intent—full systems from Act I, joyful over-leveling for grinders, and big-world wonder—while resolving real player-pain points (bag juggling, building/digging rules, ranged combat, run length, Steam Deck readability).
3. Upgrades the game's signature hooks ("Punch It Up") without adding a single new core pillar.

---

## 2. User Experience & Visual Design

Because this is a pre-production **design workspace + living spec repo**, visual changes focus on clarity and interactive verification inside the existing workspace aesthetic (dark brass/parchment Act I editorial shell, crisp tables, and interactive calculators—zero restyling of unrelated views):

- **Interactive Combat & Endless Balance Simulator:** Update to show **Hero Power (Mastery × Gear Bonus Pool)** alongside Enemy Threat, explicit **base HP / damage / Time-to-Kill (TTK) targets**, and an optional **"Over-Leveled Grinder" toggle** verifying how grinding in a tier lets a player stomp that tier while normal progression stays inside documented ratios.
- **Full Single-Page Input & Controller Map:** Add a visual, conflict-free controller and keyboard/mouse binding matrix covering Block/Parry, Heavy Attack, Off-Hand, Block Place/Remove, Quick Food/Tonic, Skill Modifier Layer, Interact (`A/X` option vs. `Y`), and Race Restart (separated from Era-Shift).
- **Frontier Seed Atlas & First-30-Minute Route:** Display the revised **early training dungeon (`G-0` / relocated `G-A` at 2–3 km)** and clearly distinguish the **dense playable core** from outer vista rings so pacing reads honestly at a glance.
- **Clean Typography & Steam Deck Readability Audit:** Document a minimum `12 px` (`9 px` hard floor) text-size invariant at `1280 × 800` for the paper-doll sheet and HUD specs.
- **Zero-Disruption Invariants:** Every existing canon rule stays protected—`Geode-Hearth` naming (never `Geode-Haven`), byte-identical novel mirror sync, all registered documents and concept/storyboard images intact, and the existing test suite passing cleanly (expanded with new assertions).

---

## 3. Key Product Decisions & Trade-Offs

### A. Pre-M0 Blockers *(Execute First)*

| Area | Fix & Design Approach | Why |
| :--- | :--- | :--- |
| **1. Balance Math & TTK Targets** | Derive enemy threat directly from `ExpectedHeroPower(mastery × expectedGear) ÷ TargetRatio`, then layer an additive zone-tier delta so **normal progression matches the documented table** (`0.88×–1.85×` normal mobs, `0.90×–1.26×` bosses across Loops 1–1,000), while **grinding beyond expected mastery/gear within a tier visibly pays off** with faster TTK. Add explicit **base HP, base damage, and TTK targets** (e.g., Normal 4–7s, Elite 14–22s, Boss 60–110s). Expand automated tests to assert the *actual documented table* including gear bonus pool. | Fixes the broken 1.55×–2.84× drift and honors your rule that grinders can become "god-tier" for a level or zone. |
| **2. Single-Page Controls & Controller Layout** | Assign every missing verb: **Block / Parry**, **Heavy Attack**, **Off-Hand / Era-Lantern**, **Place / Remove Block**, **Eat Food / Use Tonic**. Replace conflicting `Y/B` skill combos with a **modifier trigger layer (`LT` / `LB` hold + face buttons)**, move **Interact** to the standard bottom/left face button (`A` / `X` — configurable), and separate **Race Restart** (hold Menu/Back or distinct key) from **`R` Era-Shift**. Update the canonical keybind invariant across all specs and glossary docs. | Eliminates missing core combat verbs and input collisions before `InputRouter` is built. |
| **3. Atomic Live Character Save (Anti-Duplication)** | Consolidate **all live character state** (equipped 16 slots, 11 implants, mastery XP, active field bag, migration pack, buyback buffer, town standing) into **one atomically committed snapshot / matching version number**. Promote/copy eligible carryover to long-term loop history only at **Seed Migration** (after writing the locked `pre_migration_autosave`). | Completely eliminates the wilds-autosave crash window that could duplicate an old item and delete a newly equipped one. |
| **4. First 30 Minutes Pacing** | Add a compact **training vault (`2–3 km` out from `Geode-Hearth`)** or pull `G-A` closer so the **minute-22 dungeon beat** happens naturally on foot (at ~9.5 m/s sprint or brisk walk + landmarks), keeping longer vistas for later mount/Drill-Tank exploration. | Makes the tutorial timeline physically possible without teleporting or cutting beats. |
| **5. Exact Godot Pin & C# + Voxel Spike** | Replace vague `"4.3+"` wording with a **single pinned Godot `.NET` LTS target** (validated at M0 kickoff against every addon), remove the `"100% plug-and-play"` claim for C# + C++ voxel GDExtension, and add **Spike 0 (Day 1 of M0):** prove terrain read/write/collision from C# before coding gameplay—with pre-written fallback tiers (GDScript voxel wrapper → thin bridge → custom build). | De-risks the single biggest technical unknown before sinking weeks into C# world code. |
| **6. Resolve Four Spec Contradictions** | Standardize every doc & data catalog on: **`999`** raw stack (`99` food/consumables, `1` gear), **wilds gem swap returns old gem to pack**, **Static Tempest unlocks at `Loop 4+`** (or `>125%` Beacon Resonance), and **`5-tab` Options menu**. | Restores single-source-of-truth integrity across all 46 design docs. |

### B. World Size & Hero Rendering Decision Guide

| Option | Trade-Off | Recommendation |
| :--- | :--- | :--- |
| **World Scale — Hybrid `24 km` Horizon + `4–6 km` Dense Playable Core** | Keeps your `24 km` scale lore and sweeping underground basin feel, while packing side towns, camps, holds, and rewards tightly inside a `4–6 km` playable core (<60s between points of interest) and reserving outer rings for vehicle/fast-travel vistas or future acts. | **Recommended** (alternatives: pure `4–6 km` with no origin shifting, or full `24 km` requiring massive empty-space fill or longer mounts). |
| **Hero Rendering — 3D Voxel Hero + Pixel-Style Shader** | Eliminates ~32,000+ animation frames per armor set and ~133 MB/set RAM cost, matches the `.glb` vehicles seamlessly, supports all 16 visible gear/cosmetic slots effortlessly, and makes character creator choices cheap. | **Recommended** (alternative: keep 2D `Sprite3D` restricted to 4 visible slots + 5 mirrored views, validated on 1 full outfit before M1). |

### C. Player Expectations & Missing Core Systems

Add concise, M0–M2-actionable specifications (without bloating Act I lore) for every expectation flagged in the review:

1. **Simple Act I Building Mode:** 10–15 starter placeable blocks, block palette bar, rotation, placement ghost, and single-step undo.
2. **Digging & Navigation Rules:** Protected zones (towns, gates, puzzle chambers, story frames) cannot be excavated; enemies re-path cleanly around terrain edits using chunk-local nav updates so fights/puzzles cannot be trivially cheesed.
3. **7th Weapon Family — Ranged (Bow / Bolt-Launcher / Thrown):** Full weapon family spec, mastery perks, vehicle echo, and update to combat data & tests (6 → 7 families).
4. **Split Bag Architecture:** **Large Field Bag (`36–48` slots)** during normal exploration & crafting to eliminate inventory juggling, while preserving the iconic **`12–24` slot Migration Pack** strictly for Seed Migration carryover.
5. **Act I Cozy Home Base Before Loop 3:** Rented room in `Geode-Hearth` + two planter boxes + personal storage chest right in Act I; `Anchor Terrace` stays the major multi-loop upgrade.
6. **Minimum Viable Data Tables (M0–M2 Scope Only):** Structured starter tables for **Act I enemies** (HP, damage, speed, detection/leash radius, respawn rule, simultaneous-attacker cap, drop table) and **Act I items & recipes** (real IDs, stats, stacks, crafting inputs) so engineers can build from real data instead of examples.
7. **Clear Product Commitments (1-Page Locks):**
   - **Solo-Only Statement:** Explicitly document *Solo game* (due to global `Chrono-Pause` time dilation) so players never expect late co-op.
   - **Character Creator Scope:** Define compact starter options matched to the chosen hero renderer (face/hair/skin/voice bark pitch) so asset math stays locked.
   - **Voice Acting:** Lock **text + short expressive barks** (affordable, warm, matches tone).
   - **Localization Readiness:** Externalize dialogue/UI into string-key tables from line 1 (protects 3 narration voices and era fonts).
   - **Run Length & Countess Pacing:** Target **Loop 1 ≈ 6–8 hrs**, repeat loops **2–4 hrs** (abridged echo pacing), and add a **direct Loop Milestone / Echo shortcut** option so seeing *The Countess* doesn't demand 100 grind hours.

### D. Design Risks, IP Safety & Release Readiness

- **P.I.P. Originality Pass:** Remove public references to *Butters / South Park* across design docs and canon glossary; replace recognizable *"aw geez"* phrasing with P.I.P.'s own earnest verbal tics while keeping its sweet-natured warmth.
- **Countess Bible & Art-Prompt Safety Pass:** Explicitly establish her as an **adult** with mature aristocratic features and remove overly anatomical body-part phrasing so art prompts protect rating, store review, and image-model drift.
- **Milestone Resequencing:** Add **one Basalt Stalker enemy** directly into **M0 ("first playable minute")** so combat feel is tested immediately; treat week estimates as planning targets until Spike 0 + M0 clear.
- **Hold New Late-Game Lore:** Freeze new Act II/III lore expansions and Loop 10 content additions until the first playable minute feels genuinely great.
- **Release-Readiness Tracking:** Add an **Asset Origin & AI-Disclosure ledger** template (for Steam disclosure), **Steam Deck `12 px` text-size check (`9 px` minimum)**, **5-player blind playtest after M2**, **public demo cutline** ending on the first vehicle transformation, and a reminder note to run a formal **trademark search** on *Seed-Walker*.

### E. "Punch It Up" Integration *(High-Value Hooks Built on Existing Pillars)*

Fold all six signature upgrades directly into the existing specs:
1. **Your Old Base Becomes Your Dungeon:** Guaranteed **Time-Echo Ruin** generated from your previous loop's base layout, housing your left-behind items as treasure.
2. **Echo-Vex Wears Your Hoard:** Final rival encounter dynamically equips and hurls gear you left behind in storage, turning the "pack light" theme into visceral boss storytelling.
3. **Era-Shift as a Puzzle Verb:** Past/Present/Future physically reshape world geometry (intact bridge in Past, powered door in Future) for puzzle rooms and trailer moments.
4. **Playable 4-Note Melody (`D4–A4–F#4–E4`):** Give players the motif as an active in-world instrument that opens shortcuts, calls pets, and triggers era-cast reactions.
5. **Weekly Seed + Vex Ghost Exchange:** Shareable deterministic seed code + lightweight ghost replay file—zero servers required.
6. **First-Hour Drill-Tank Taste:** Borrow a loaner Drill-Tank for a thrilling 2-minute segment inside the first hour before losing it and earning your own at Act I's climax.

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

```text
┌────────────────────────────────────────────────────────────────────────┐
│                    DESIGN REVIEW REMEDIATION FLOW                      │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│  ┌──────────────────────┐    sync     ┌────────────────────────────┐   │
│  │  Canonical Rulebook  │ ──────────► │   Spec & Lore Corpus       │   │
│  │  • Canon Glossary    │             │   • Controls (1-page pad)  │   │
│  │  • Core Invariants   │             │   • Balance & TTK Targets  │   │
│  │  • Asset/IP Ledger   │             │   • Atomic Save Contract   │   │
│  └──────────┬───────────┘             │   • Building / Dig / AI    │   │
│             │                         │   • M0–M2 Item/Enemy Tables│   │
│             ▼                         │   • P.I.P. / Countess Fix  │   │
│  ┌──────────────────────┐             │   • 6 Punch-It-Up Hooks    │   │
│  │  Pure Sim Logic      │             └────────────────────────────┘   │
│  │  • Hero Power & TTK  │                                              │
│  │  • 7 Weapon Families │    drives   ┌────────────────────────────┐   │
│  │  • Split Bag Rules   │ ──────────► │   Interactive Workspace UI │   │
│  │  • Training Gate Map │             │   • Balance + Grinder View │   │
│  └──────────┬───────────┘             │   • Controls Sheet View    │   │
│             │                         │   • Frontier Atlas / Route │   │
│             ▼                         └────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │  Automated Integrity & Math Verification Suite                   │  │
│  │  • Asserts documented balance table WITH gear bonus pool         │  │
│  │  • Verifies TTK bounds & intentional grinder payoff              │  │
│  │  • Enforces 999 stack, gem return, Loop 4+ Tempest, 5-tab Opts   │  │
│  │  • Checks Geode-Hearth canon, doc/image counts, novel mirror     │  │
│  └──────────────────────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────────────────────┘
```

### Data Model & Simulation Strategy

- **Unified Balance Model:**
  - `ExpectedGearBonus(loop, tierProgress)` models typical equipped + socket + food + pet contribution inside the compressed bonus pool.
  - `TargetRatio(rank, tierDelta)` encodes the documented *Wax & Wane* curves (`Climb` vs. `Matched` vs. `Plateau` vs. `Boss`).
  - `EnemyThreat = ExpectedHeroPower(loop, expectedLevel, expectedGear) ÷ TargetRatio`, guaranteeing **zero drift** between the documented table and live formulas—while letting a player who grinds *above* `expectedLevel` or `expectedGear` legitimately overpower that tier!
  - `CombatFeelTargets` adds explicit base HP, base hit damage, and expected TTK ranges per enemy rank (Normal / Elite / Boss).
- **Atomic Save Envelope:** One `live_character_snapshot` with a monotonic `schema_version` + `commit_id`, written atomically on every autosave trigger. Seed Migration freezes a read-only `pre_migration_autosave` *first*, then promotes eligible carryover fields (`16` equipped slots, `11` implants, mastery XP, `12–24` migration pack, unlocked archive metadata).
- **Split Inventory State:** `fieldBag` (`36–48` slots, active exploration & crafting) vs. `migrationPack` (`12–24` slots, curated carryover subset at Act III finale).
- **Expanded Weapon Catalog:** Adds **Ranged (Bow / Bolt-Launcher / Thrown)** as the **7th** weapon family with full mastery perks, off-hand interaction rules, and vehicle echo.

### Execution Phases (Ordered for Zero Regressions)

1. **Phase 1 — Truth & Math Locks:** Fix balance formulas + add TTK targets + update simulator UI; resolve all 4 spec contradictions; rewrite P.I.P. & Countess references safely; update `Geode-Hearth` & canon glossary invariants.
2. **Phase 2 — Core Gameplay Contracts:** Publish the single-page controller/keyboard layout (zero clashes, all verbs mapped); lock atomic single-file save design; adjust tutorial first-30-minutes distance (`G-0` / relocated `G-A`); pin Godot `.NET` version & add Spike 0 C# + voxel proof test + fallback plan.
3. **Phase 3 — Player Expectations & M0–M2 Tables:** Add building mode, digging/nav protection rules, 7th ranged weapon family, split field-bag + migration-pack model, Act I rented room + planters, solo/voice/localization/creator/run-length locks, and M0–M2 starter enemy/item/recipe data tables.
4. **Phase 4 — Punch It Up & Release Readiness:** Fold the 6 signature hooks into the relevant specs, resequence M0 to include one Basalt Stalker, add Steam AI-disclosure ledger, Steam Deck `12 px` audit, blind playtest & demo cutline, and update changelog.
5. **Phase 5 — Automated Verification:** Expand tests to validate the *entire* balance table (including gear bonuses), TTK targets, grinder over-leveling payoff, 7 weapon families, split bag limits, spec-clash consistency, zero `Geode-Haven`, zero `Butters` references, exact novel mirror sync, clean TypeScript lint, and production build.
