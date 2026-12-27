# PROJECT: SEED-WALKER — VISIBLE BUFF, FOOD & AURA VFX SYSTEM

**Document Type:** Visual Readability Architecture, 6-Tier Buff VFX Ladder, Cross-System Mapping & Drop-In Godot 4 Template  
**Pairs With:** `seed_walker_healing_cooking_and_rng_scaling.md`, `seed_walker_era_shift_gear_food_recipes_supplement_b69e1945.md`, `seed_walker_gap_audit_gear_slots_and_implants.md`, `seed_walker_combat_and_mastery_system.md`, `seed_walker_architect_villain_and_unbound_tier.md`  
**Core Rule:** **Icon-First, Aura-Earned** — basic buffs stay clean in the HUD; stronger meals, resonances, shrines, and endgame states *earn* layered visual presence on the character without ever drowning combat telegraphs.  
**Status:** Active Blueprint (Pre-Production)

---

## 1. RESEARCH SYNTHESIS & DESIGN PILLARS

Across modern ARPGs, MMOs, and sandbox RPGs, **food and buff clutter** is one of the fastest ways to wreck combat readability. Combining industry benchmarks with *Seed-Walker*'s Hybrid 2.5D style produces five firm rules:

| Reference Game | What They Do Well | Trap We Avoid | *Seed-Walker* Takeaway |
| :--- | :--- | :--- | :--- |
| **Final Fantasy XIV** | Splits Enhancements / Enfeeblements cleanly; **zero passive food aura clutter** in raids; scalable HUD bars. | Passive food feels invisible in solo cozy hubs. | Separate **Long-Term** vs. **Dynamic** HUD tracks; keep *basic* food silent in-world. |
| **Terraria** | Crystal-clear tiered *"Well Fed"* icons (`Plain → Exquisitely Stuffed`) with exact timers & stat tooltips. | 2D icons alone rarely celebrate top-tier cooking mastery. | Use crisp **tier-framed icons** *plus* earned in-world VFX from `Vintage` upward. |
| **Monster Hunter** | Compact icons beside HP/Stamina + satisfying steam/weapon glow on major combat items. | Too many cryptic icons lacking fast hover descriptions. | Every icon displays **shape + tier pip + exact hover stats** (never guesswork!). |
| **Elden Ring** | Unforgettable golden/crimson body coats for consumables & *Physick* mixes—instant fantasy payoff. | Abstract icons with no timers or tooltip text. | Reserve full-body glows for **`Tier 4+`** *Sovereign / Volatile / Overclock* states—always paired with readable UI. |
| **Diablo IV / PoE / WoW** | Strict **render priority** (`Enemy Telegraph > Debuff > Skill > Aura`), grayscale contrast checks, and party opacity scaling. | Overlapping vortexes turning fights into neon soup. | Hard cap of **max 2 world aura layers per hero** (1 body + 1 foot decal), auto-dimmed near threats! |

### Five Golden Rules for *Seed-Walker*
1. **Icon-First, Aura-Earned:** `Plain` and `Hearty` food *never* spam constant full-body particles. A player has to earn visible glow through **Town `"Lock In"` cooking, Runic Sockets, Active Trinkets, Overclocking, or Endgame Relics**.
2. **Hard Cap — Max 2 World Aura Layers:** Even with 8 active buffs, the hero displays **at most 1 Body Aura/Rim + 1 Foot Decal**. Secondary buffs merge subtly into the tint or remain icon-only—never stacked spinning soup.
3. **Enemy Telegraphs Always Win:** Crimson/amber boss floor shapes, hard crowd-control alerts, and hostile debuffs **always render above** friendly buff rings and automatically dim player aura opacity to `35%`.
4. **Respect Breathable Hybrid 2.5D Silhouettes:** Because our cast's **faces, hands, hats, and AQ3D-style transmog outfits** are centerpiece art, passive effects anchor **at the feet, sprite outline rim, or tiny background orbit**—never hiding torso detail or expressions.
5. **Colorblind-Safe + Era-Adaptive:** Every stat family pairs **Hue + Motion Direction + Geometric Icon Frame** (matching our `Diamond / Circle / Hex / Tri-Circle` socket system!), and swaps texture flavor automatically across **Past (Act I)**, **Present (Act II)**, and **Future (Act III)**.

---

## 2. THE 6-TIER VISUAL ESCALATION LADDER (`TIER 0 → TIER 5`)

Every single buff—food, drink, *Hearth-Spool* Tin Blend, gem socket, shrine, implant, mastery flourish, or endgame power—maps cleanly to **one** visual tier:

| Tier | Name | Typical *Seed-Walker* Sources | World VFX on Hero *(Hybrid 2.5D)* | HUD Track & Icon Rule | On-Apply Burst & Audio Cue |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`Tier 0`** | **UI Silent** *(Baseline)* | Flat gear stats, standard rings, passive implants, learned recipes | **None** | Character sheet only (zero HUD clutter) | None |
| **`Tier 1`** | **Icon Only** *(Basic)* | **`Plain` / `Hearty`** food (*Wilds Campfire* rations), minor passive shrines, basic tool perks | **None persistent** (tiny `0.6 s` puff/spark on eat only) | **Long-Term Corner Track:** clean icon + stat-family shape + timer | Soft ceramic/crumb *pop* or steam *pff* |
| **`Tier 2`** | **Rim & Micro-Mote** *(Tuned)* | **`Vintage`** town `"Lock In"` meals, residual *Hearth-Spool* **Tin Blends**, Ring *Cross-Pairs*, mild buffs | **Subtle `1–2 px` colored sprite rim** + `2–4/s` gentle drifting micro-motes | **Long-Term Track** + crisp **silver/blue corner pip** | Warm hearth chime / coil-snap / crisp glass ping |
| **`Tier 3`** | **Foot Decal & Accent** *(Signature)* | **`Relic`** meals, **Compressed Feast Cube**, `Diamond+Hex` *Socket Resonances*, active **Trinkets (`T1/T2`)**, *Era-Shift* bubble | **Low-opacity ground ring / rune decal** under boots (`y = 0.02`) — keeps torso 100% clear! | **Long-Term** (gold pip) or **Dynamic Bar** if `< 30 s` | Resonant chord ring + crisp floor ripple |
| **`Tier 4`** | **Full Body Aura** *(High Potency)* | **`Sovereign`** meals, **Cursed / Volatile** spicy tradeoffs, **`>125%` *Architect Beacon***, *Chrono-Pause* surge, *Unbound* shrines | **Soft vertical aura shimmer + `2–3` orbiting micro-motifs** (auto-dims to `35%` in heavy boss telegraphs!) | **Highlighted Dynamic / Long Track** with pulsing tier border | Layered bell/synth bloom + micro screen-edge tint |
| **`Tier 5`** | **Ascendant State** *(World-Altering)* | **Vehicle Fusion** (*Drill-Tank / Sub / Starfighter*), **`Omni-Shift`**, **`Loop 6+` *Unbound* Twin-Halo**, **`Loop 10+` *Countess*** sovereign buff | **Full shader rim + rotating wireframe halo / crown rings** + grounded distortion + audio stem injection! | Dedicated **Center-Lower Status Emblem** (cannot be buried!) | Full dramatic burst, optional brief **time-flinch / bloom pulse** |

### Why *"Volatile / Cursed"* Meals Always Stand Out
Dishes or shrines carrying a **risk/reward tradeoff** (e.g., `+25% Crit, −10% Max HP`) automatically inherit **jagged, flickering dual-tone rim accents** (stat color + thin crimson warning notch) and a **notched hexagon HUD icon frame**—instantly telling players *"strong power, active catch!"* even without hovering.

---

## 3. COMPLETE MAPPING ACROSS *SEED-WALKER*'S BUFF SYSTEMS

Because buffs come from **eight interconnected systems**, keeping each source visually distinct stops players from confusing a meal boost with an implant overload:

### A. Food & Cooking Quality (`Saffron` → `Safira` → `The Curator`)
*Note: The exact same recipe **climbs visual tiers** when cooked with `"Lock In"` + higher-tier **Cooking Pots** in a town kitchen!*

| Meal | Act | Primary Stat Family | `Plain / Hearty` (`Tier 1`) | `Vintage` (`Tier 2`) | `Relic` (`Tier 3`) | `Sovereign` (`Tier 4`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Glow-Cap Stew** | I | *Mining & Stamina* | Icon only + brief cyan puff | Soft cyan-amber rim + slow spores | Faint mossy-gold ring under boots | Luminous cyan-gold spore aura |
| **Ember-Beet Skewers** | I | *Melee & Damp-Chill* | Icon only + warm pepper pop | Warm ember rim + tiny rising ash | Cracked stone heat-ring decal | Swirling ember-steam warrior aura |
| **Geode-Honey Bun** | I | *Vehicle Armor / Focus* | Icon only + golden crumb glint | Honey-gold rim + crystal flecks | Geometric amber hexagon under feet | Rotating honey-crystal shield motes |
| **Neon-Ramen** | II | *Swim & Loot Luck* | Icon only + blue broth steam | Electric-blue neon rim + bubbles | Rippling harbor-wave decal ring | Glowing street-neon trail & spark arcs |
| **Sky-Burger Deluxe** | II | *Airship Boost & HP* | Icon only + crisp foil shine | Mint-gold rim + buoyant motes | Clean cloud-ring draft beneath boots | High-altitude golden slipstream aura |
| **Overclock Espresso** | II | *Era-Shift CD & Speed* | Icon only + rapid jitter ping | Cyan-copper rim + quick spark ticks | Twin trailing chevron speed-decal | Snappy caffeine glitch-afterimage trail |
| **Starlight Ration** | III | *Zero-G & Starfighter* | Icon only + clean frost puff | Silver-cyan rim + starlight flecks | Minimalist brushed-gold orbit ring | Weightless floating prism-dust aura |
| **Void-Berry Tart** | III | *Crit & Glitch-Resist* | Icon only + crisp violet zap | Deep indigo rim + clean anti-static | Tri-circle ward ring grounding static | Sleek obsidian-violet crisp crit halo |
| **Compressed Feast Cube** | III | *All Minor Buffs Combined* | *(Always rolls `Relic` min!)* | — | Tri-color prismatic foot ring | Rotating *Past/Present/Future* micro-cube motes |

### B. All Other Buff Sources (Non-Food Template Matrix)

| Buff Source | Default Tier | World Visual Anchor | Distinctive Signature *(Won't Mimic Food)* |
| :--- | :--- | :--- | :--- |
| **Hearth-Spool *Draw* (`Act I–III`)** | `Tier 2` *(burst `T3`)* | Belt reel → P.I.P. tether | Instant puff of **vapor + gold filament** on `Draw`; residual glow matches equipped **Tin Blend** (`Quick Pulse`, `Hearth Vapor`, `Salt Cleanse`, `Mint Spark`). |
| **Era-Shift Active Bubble** | `Tier 3` | Foot ring + faint air grain | **Past:** warm parchment/gold-leaf motes · **Present:** subtle cyan CRT scanline ring · **Future:** crisp pearl-white hex wireframe · **Omni-Shift (`T5`):** interlocking tri-circle prism! |
| **14+2 Gear & Ring Polarity** | `Tier 0` / `Tier 2` | Faint hand glint only | *Left-Hand Strike Pair:* brief amber knuckle spark on swing · *Right-Hand Ward Pair:* subtle cyan wrist shimmer on block · *Cross-Pair Echo:* `Tier 2` rim pulse when procced. |
| **Runic Socket Resonances** | `Tier 3` | Weapon head / foot pulse | E.g., **`Diamond + Hex` (*Bell-Ringer*):** crisp brass ring expands outward whenever an interrupt refunds `Chrono-Charge`. `Tri-Circle Prism` sockets glint white-gold softly. |
| **11-Part Body Implants** | `Tier 0` / `Tier 2` | Exact anatomical pixel dot | Tiny diegetic details only (*Eyes* iris shimmer, *Ears* amber stud, *Hands* filigree spark, *Feet* grit trail). `Sovereign` implants project faint **hairline geometry** in combat! |
| **Resonance Load (`>100%`)** | `Tier 2` → **`Tier 4`** | Head / shoulders static | `101–125%`: rare cyan static pop · **`>125%` (*Architect Beacon*):** `Tier 4` glitch-static shimmer + faint **Golden Spectacles** lens ping warning you Vail is watching. |
| **Weapon Mastery Prestige** | `Tier 2` → `Tier 3` | Weapon blade / trail only | Unlocked horizontally at `Lv. 50 / 100 / 300+`: clean **colored blade trail**, stance flourish, or subtle floating **tri-circle mastery sigil** during attack follow-through. |
| **Chrono-Pause Tactical Beat** | `Tier 4` | Screen-space vignette | Desaturates background slightly + subtle clock-tick ring around hero; **Loop 4+ *Vail Override*** snaps gold frame corners inward! |
| **Active Trinkets (`T1 / T2`)** | `Tier 3` | Foot ring or orbiting bell | Short `6–15 s` bursts display bright **Dynamic Bar** timers near the health bar; `20 s` dual-active lockout shows as greyed radial sweep. |
| **Dungeon Shrines & Weather** | `Tier 1`–`Tier 3` | Ground/rain interaction | *Misplaced Monsoon* adds glistening wet-drip coat; *Static Tempest* snaps tiny amber-cyan arcs; Risk/Reward Shrines tint foot ring (`Gold` boon / `Crimson` curse). |
| **Unbound (`L6+`) & Countess (`L10+`)** | **`Tier 5`** | Back halo / crown rings | **Unbound:** rotating **gold-cyan wireframe tri-circle halo** behind Y-billboard · **Countess (`countess_awakened`):** optional **obsidian-crimson ring-crown & clock-tick dust** in *Echo Archive* & `G-D / G2-D / G3-D` Trials! |
| **Hostile Debuffs *(Override!)* ** | **`Override` (`P1`)** | Upper torso / bright icon | *Poison/Spore*, *Static Shock*, *Chilled*, *Burn*, *Armor Break*, *Ledger Audit* **always override** friendly `Tier 2–3` rims and pop immediately on the **Dynamic/Alert Track**. |

---

## 4. COLOR, SHAPE & MOTION LEXICON (COLORBLIND-SAFE)

Never rely on color alone! Every stat family gets a unique triad of **Hue + Particle Motion + Icon Frame Shape**:

| Stat Family | Color Palette | Particle Motion *(In-World)* | Icon Frame Shape *(HUD)* | Era Flavor Swap (`Past / Present / Future`) |
| :--- | :--- | :--- | :--- | :--- |
| **HP / Sustain / Heal** | Sage Emerald & Warm Cream | Gentle **upward floating beads** | **Rounded Circle** | Spore-steam → mint vapor → clean bio-cell mist |
| **Mining / Craft / Armor** | Amber Gold & Ochre | Slow **orbiting facets / sparks** | **Diamond** *(matches Facet!)* | Hearth embers → arc sparks → laser-etched gold |
| **Offense / Crit / Melee** | Warm Ember-Orange / Scarlet | Crisp **snapping diagonal flecks** | **Notched Blade / Chevron Up** | Forged sparks → neon strobe → crimson data shards |
| **Mobility / Swim / Zero-G** | Sky Cyan & Seafoam | Horizontal **slipstream streaks** | **Winged Pill / Double Arrow** | River spray → jet mist → orbital frost trails |
| **Mana / Loot / Utility** | Soft Violet / Cobalt | Lazy **swirling dust motes** | **Hexagon** *(matches Hex!)* | Lantern dust → byte pixels → holographic glints |
| **Chrono / Era / Unbound** | Pearl-White & Prismatic Gold | **Counter-rotating ticks / rings** | **Tri-Circle** *(matches Prism!)* | Brass clock ticks → CRT scanlines → wireframe geometry |
| **Volatile / Cursed / Hazard** | Deep Crimson & Charcoal | **Jagged erratic crackle** | **Cracked Jagged Hexagon** | Dark flame → glitch tear → error-frost spikes |
| **Countess *(Loop 10+)* ** | Arterial Crimson & Obsidian Gold | **Slow suspended time-dust** | **Crowned Ring** | *(Locked to sovereign velvet-glass sheen across all eras)* |

---

## 5. DUAL-TRACK BUFF HUD & STACKING RULES

To keep screens readable even when stacking meals, potions, shrines, active trinkets, and *Architect* pressure:

1. **Track A — Long-Term Sustenance (`Top-Right` / Corner):** Holds buffs `≥ 60 s` (Cooked Meals, *Compressed Feast Cube*, Shrines, Weather buffs, Era-Shift toggle). Small crisp icons, **tier corner pip**, compact timer (`14m`, `48s`). **Hover/Focus Tooltip** shows exact source, quality tier, RNG traits, and remaining duration (*Terraria/FFXIV* transparency).
2. **Track B — Dynamic Combat & Alerts (`Near Health Bar`):** Holds short buffs (`< 30 s`), *Tin Blend* bursts, active Trinkets, *Chrono* windows, and **Hostile Debuffs** (grouped separately with high-contrast red border pulse so danger jumps out instantly!).
3. **Deterministic "Max 2 World Auras" Resolver:**
   * Slot 1 (**Body Aura / Rim**): highest-priority active buff among `Tier 2 / 4 / 5` (Hostile CC/Debuffs temporarily win Slot 1!).
   * Slot 2 (**Foot Decal / Ring**): highest-priority active buff among `Tier 3 / 5` (or *Era-Shift* ground circle when no higher decal exists).
   * Remaining active buffs **keep full stat power and crisp HUD icons**, contributing at most a subtle micro-pulse every `6 s` so nothing disappears conceptually while the hero stays clean.
4. **Player Accessibility & Preference Sliders (Settings → Display):**
   * **Own Buff VFX:** `Full` *(default)* · `Subtle` *(dimmed 50%, no particles)* · `Icons Only` *(competitive / zero-clutter mode)*.
   * **Co-op / Ally Buff VFX:** `30% Opacity` default (hides other players' `Tier 1–2` food cues entirely).
   * **Reduced Flash / Static:** Syncs with *Displaced Weather* toggle—turns *Volatile* & `>125%` *Resonance* strobes into calm steady glow.

---

## 6. PLUG-IN TEMPLATE FOR ADDING ANY FUTURE BUFF

Copy this template whenever designing a new meal, tonic, shrine, trinket, implant, *Accent-Pack* bonus, or post-`Loop 10` *Countess* blessing—so visuals stay **100% consistent forever**:

```gdscript
# res://data/buffs/buff_visual_profile_template.tres (Godot 4 Resource)
{
  "buff_id": "food_glow_cap_stew_relic",
  "display_name": "Relic Glow-Cap Stew",
  "source_system": "food",             # food | spool | era | gear | socket | implant | mastery | shrine | debuff | unbound | countess
  "visual_tier": 3,                    # 0=silent | 1=icon | 2=rim | 3=foot_decal | 4=body_aura | 5=ascendant
  "stat_family": "mining_armor",       # sustain | mining_armor | offense | mobility | utility | chrono | volatile | countess
  "hud_track": "long_term",            # none | long_term | dynamic | alert_debuff
  "icon_shape": "diamond",             # circle | diamond | notched_blade | chevron | hex | tri_circle | cracked_hex | crowned_ring
  "tint_hex": "#D99A2E",               # primary accent (always paired w/ shape!)
  "secondary_hex": "#3CC6B8",          # optional dual-tone (Volatile / Feast Cube / Sovereign)
  "aura_slot": "foot_decal",           # none | rim | foot_decal | body_aura | ascendant_halo
  "particle_budget": 10,               # hard per-hero cap; total combined <= 120 GPU particles
  "era_variant_swap": true,            # swaps sprite/particle flavor across Past / Present / Future
  "apply_burst_sfx": "sfx_buff_relic", # ties directly into Soundscape UI / SFX bus
  "stack_priority": 30,                # higher wins Max-2-Aura slots (debuffs = 900+, Tier 5 = 500+)
  "tooltip_template": "+{mining_pct}% Mining Speed · +{stam_regen}/s Stamina ({tier})"
}
```

### Quick 4-Question Check Before Shipping Any New Buff
1. **Does it *deserve* screen real estate?** *(Basic/common = `Tier 1`; situational/town-crafted = `Tier 2–3`; build-defining/risky = `Tier 4–5`.)*
2. **Does it read in grayscale?** *(Verify silhouette shape + motion direction work without relying purely on color.)*
3. **Does it stay out of the face & transmog zone?** *(Keep passive glow on outline rim or `y = 0.02` foot decal.)*
4. **Will it yield cleanly to a boss red-ring telegraph?** *(Set `telegraph_dim_scale = 0.35` automatically via `BuffVisualResolver`.)*

---

## 7. GODOT 4 IMPLEMENTATION NOTES

* **`BuffVisualResolver` (`Autoload` / Hero Child `Node3D`):** Listens to `active_buffs_changed`, enforces the **Max 2 World Auras** rule via `stack_priority`, drives one shared outline-rim shader parameter on the hero's Y-billboard `Sprite3D`, and swaps the single pooled **foot decal** (`MeshInstance3D` flat ring at `y = 0.02`).
* **Shared Pooled Particles (`GPUParticles3D`):** One lightweight emitter for rim micro-motes (`Tier 2`) and one for body aura (`Tier 4`), hot-swapping ramp color/mesh/velocity from `BuffVisualProfile`—**zero scene instantiation churn** when eating food mid-dungeon.
* **Telegraph Ducking Signal:** Whenever `BossTelegraphSystem` activates within `10 m` of the hero, `BuffVisualResolver` smoothly lerps aura alpha down to `0.35` over `150 ms` so survival cues always pop clean.
* **Render Priority Layering:** `Enemy Telegraph (120) > Hard CC / Debuff (100) > Active Combat Skill (80) > Tier 5 Halo (60) > Body Aura / Rim (40) > Foot Decal (20)`.
