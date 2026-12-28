# PROJECT: SEED-WALKER — ACT I GAP AUDIT, EXPANDED GEAR SLOTS, SOCKETING & BODY IMPLANTS

**Document Type:** Act I Design Gap Audit, 14-Slot Equipment Rules, Gear Socketing & 11-Part Body Implant Architecture  
**Core Systems Added:** **6 Armor + 8 Accessory Slots** (+ Main/Off-Hand Weapons) · **Geode/Chip/Core Gear Socketing** · **11-Part Body Implant Matrix**  
**Balance Guardrail:** Sub-linear **Anti-Superman scaling** + **Resonance Load** (Architect Signal Risk)  
**Status:** Locked Blueprint (Pre-Production)

---

## 1. ACT I GAP AUDIT (VS. AQ3D, TERRARIA, WOW, MINECRAFT, READY PLAYER ONE & FREE GUY)

Comparing our current Act I plan (*Geode-Hearth*, *Spore-Mire*, *Cinder-Shelf*, *Glass-Weir*, *The Amber Flagon*, *G-A/G-B/G-C*, *P.I.P.*, *Drill-Tank*, *Calder Vail*, Loop resets) against all six reference pillars highlights **high-impact gaps** worth scheduling into Act I before production:

| Reference Pillar | What We Already Nail | What's Missing in Act I | Recommended Act I Addition | Priority |
| :--- | :--- | :--- | :--- | :--- |
| **AQ3D** *(Cosmetics, Social & Fast Loop)* | Visible layered cosmetics, Transmog collector (`Lady Vespera`), real-time soft-lock combat, main town bridge vibe. | **Wardrobe dyes/titles, emotes, class-swap quick-loadouts, housing/trophy display, and casual mini-activities.** | Add **Dye Vials** (sold by `Saffron`/`Vespera`), **Quick-Outfit Presets**, **Expressive Emote Wheel** (triggers NPC reactions inside *The Amber Flagon*), **Achievement Titles** (e.g., *Deep-Caller*, *Monsoon-Taster*), and a **Tavern Trophy Rack** (resets visual props per Seed unless Blueprint-saved). | High |
| **Terraria** *(Deep Progression & Sandbox Utility)* | Deep crafting trees, weapon families, mining, *Drill-Tank* payoff, Boss gates. | **NPC arrival/housing conditions, Grappling Hook / mobility tools, Biome Pylons / fast-travel network, Arena prep buffs, Fishing, and Accessory/Socket tinkering.** | Add **Act I Grapple-Line / Spore-Bounce Pad**, **Underworld Way-Lantern Pylons** (link *Geode-Hearth* ↔ side towns once rescued), **NPC Room Happiness** (discounts & secret stock), **Weir-Fishing** at *Glass-Weir* (feeds cooking recipes + rare crates!), and **Reforge/Socket Bench** next to `Bram`. | High |
| **WoW** *(World Depth, Endgame Hooks & Town Life)* | Distinct capital hub, instanced tavern/inn, 3 dungeon gates, 4-resource separation, soft-lock targeting. | **Reputation/Faction tracks, Weekly/Loop Bounties, Auction/Notice Board, Guild/Contract perks, Mailbox/Lost-Loot recovery, Profession specialization, and Pet/Mount vanity collection.** | Add **Flagon Contract Board** (daily/seed-seeded hunts, gathering orders, speed-run tokens), **Settlement Standing** (*Geode-Hearth*, *Spore-Mire*, *Cinder-Shelf*, *Glass-Weir* unlocking vendor tiers & shortcut lifts), **Lost-Loot Courier** (retrieves missed `Unique`/`Relic` drops), and **Benign Companion/Mount Variants** (e.g., *Tamed Geode-Beetle*). | High |
| **Minecraft** *(Seeded Sandbox, Discovery & Systems Play)* | Seeded 3D voxel terrain, mining *Sun-Ore*, *Data-Cube* storage, survival cooking. | **Redstone/mechanical logic, farming/sapling replanting, readable surface landmarks/maps, cartography markers, day/shift cycles, and peaceful creative tinkering.** | Add **Sun-Circuit Basics** (copper switches, pressure plates, glowing rail signals inside player camps/mines), **Spore-Cap & Cave-Wheat Planter Beds** (so rare recipe ingredients can be cultivated between dives!), **Craftable Waystone Maps / P.I.P. Pin Beacons**, and **Cavern Shift Clocks** (diffuse cloud brightness ebb/flow). | Medium-High |
| **Ready Player One** *(Easter Eggs, Spectacle & Treasure-Hunt Pacing)* | 3-key tri-circle mystery, era mashups, *The Architect* hidden hand, cinematic act climax. | **Riddle/Cipher Hunt chains, public/ghost leaderboards, cosmetic Artifact Keys with odd rules, secret arcade cabinets, and rival treasure-race beats.** | Add **3 Hidden Act I Riddle Clues** etched behind waterfalls/pipes (leading to a secret *Copper Coin* room or early *Architect* chalk seal), **Rival Race Checkpoints** against `Vex the Delver` (visible ghost markers & split-timer horn!), **Flagon Arcade Cabinet / Relic Dice Table** (playable lore mini-game), and **Hidden Developer-Style Easter-Egg Relics** in secret dungeon walls. | Medium |
| **Free Guy** *(Self-Aware NPCs, Living Routines & Heart)* | *Soul-Thread* déjà vu lines across Loops, *P.I.P.* personality, calm *Baseline* → *Loop 2+* weather reveal. | **Daily NPC schedule routines, emergent bystander reactions to player gear/fashion/chaos, "breaking the script" side quests, and small personal NPC wants.** | Add **NPC Shift Routines** (e.g., `Bram` hammers by day, drinks at *The Amber Flagon* at dim-glow), **Ambient Town Chatter / Outfit Praise** (NPCs compliment or tease weird cosmetics/implants), **Off-Script Micro-Moments** (giving an NPC their favorite food/flower triggers unscripted warmth & bonus crafting luck), and **Loop-Aware Ambient Signs** (chalk tallies, repeating toast jokes, subtle fourth-wall flickers). | High |

### Quick Act I "Don't Forget" Checklist (Core Glue Systems)
* **Onboarding & Pacing:** First 10 minutes must cleanly teach *Mine → Craft → Eat → Soft-Lock/Chrono-Pause → Socket 1 Gem → Enter G-A Basalt Maw* without text walls.
* **Accessibility & Comfort:** Colorblind-safe gem/affix shapes (never color alone!), optional reduced rain/flash toggles for *Loop 2+ Displaced Weather*, rebindable keys, and scalable UI font.
* **Economy Sinks:** Repairing durability, unsocketing gems cleanly, buying Dye Vials/Spices, unlocking *Pylon* links, and upgrading **Implant Tuning** keep gold/amber-shards meaningful past Loop 3.
* **Death / Rescue Rule:** Defeat sends the Hero back to the nearest lit hearth or *Hollow Geode Inn* (losing a slice of durability & unbanked cavern shards—or triggering a brief **Corpse-Run / P.I.P. Tether** option in Abyssal runs, never deleting equipped gear).
* **Photography / Journal Mode:** *P.I.P. Codex & Snapshot* tool capturing discovered creatures, plants, recipes, and hidden *Architect* chalk marks across Loops.

---

## 2. EXPANDED GEAR SLOT SYSTEM (14 EQUIPPED SLOTS + 2 WEAPON HANDS)

The original 6-slot loadout expands into **6 Armor/Cosmetic slots + 8 Jewelry/Accessory slots** (plus **Main-Hand** and **Off-Hand/Tool**, keeping weapon mastery & *Era-Shift* tools crisp).

### A. Core Armor & Cosmetic Slots (6 — Visible Paper-Doll Layers)
| Slot | Visible on Sprite? | Primary Stat Identity | Socket Capacity (Typical) |
| :--- | :--- | :--- | :--- |
| **Hat / Helmet** | Yes (high silhouette impact) | Armor, Light/Vision synergy, *Eyes/Brain* bonus | `0–2` (Normal `0–1`, Relic/Sovereign `2`) |
| **Chest** | Yes (core torso & tunic) | Armor, HP pool, Weather/Spore resist | `0–3` (Highest socket ceiling) |
| **Gloves** | Yes (subtle hand/cuff trim) | Attack/cast rhythm, Mining & Cooking *Lock In* assist | `0–2` |
| **Pants** | Yes (cropped trousers/wraps) | Armor, Stamina pool, Sprint/Dodge efficiency | `0–2` |
| **Boots** | Yes (sandals/boots) | Move speed, Wet-stone traction, Jump height | `0–1` |
| **Back** | Yes (rain-wrap, lantern pack, thin scarf) | Carry weight, *Chrono-Charge* trickle, *Subspace* synergy | `0–2` |

### B. Weapons & Tools (2 — Gear-as-Class Slots)
* **Main-Hand Weapon:** Drives active Weapon Family & unlimited Mastery XP (`Pick-Axe`, `Geode Blade`, `Wrench-Staff`, etc.). Sockets `0–3`.
* **Off-Hand / Tool:** Shields, Lanterns, *Crystal Focus*, or *Era-Shift* gear (*Chrono-Lantern*, *Lunar Chrono-Core*). Sockets `0–2`.

### C. New Jewelry & Accessory Slots (8 — Pure Build Identity)
| Slot | Qty | Visibility | Unique System Rule |
| :--- | :--- | :--- | :--- |
| **Left Hand Rings** | **2** (`L1`, `L2`) | Subtle glint / inspect paper-doll | **Hand Polarity (*Action / Output*):** Left-hand rings lean into **offense, crits, mining force, & resource spend**. Two matching *Signet* bands activate a **Finger Pair Bonus**! |
| **Right Hand Rings** | **2** (`R1`, `R2`) | Subtle glint / inspect paper-doll | **Hand Polarity (*Guard / Sustain*):** Right-hand rings lean into **defense, regen, resistances, & loot luck**. Wearing a **Matched Left+Right Cross-Pair** unlocks a *Resonance Echo* trait (capped once per ring set). |
| **Amulet** | **1** | Visible cord/pendant at neck | **Anchor Slot:** Carries the **largest single passive modifier** across jewelry—often modifies **resource interactions**, **Era-Shift cooldown**, or **1-to-2 universal Sockets** (*Prism Socket*). |
| **Trinket 1 & Trinket 2** | **2** (`T1`, `T2`) | Optional tiny belt charm | **1 Active + 1 Passive Rule (Soft Cap):** You can equip **two passive** trinkets OR **one active trigger + one passive** (e.g., *Brass Bell* summon burst, *Monsoon Bottle* cleanse). Two actives share a **global 20s Trinket Lockout** so you can't burst-stack ten trinkets at once. |
| **Charm** | **1** | Tiny dangling P.I.P. / belt talisman | **Flavor & Rule-Bender Slot (1-Only):** Never raw DPS! Changes *world/meta rules*—e.g., *Lucky Silt Coin* (+cursed chest spawn, +5% loot luck), *Chalk-Seal Ward* (hides Resonance from The Architect slightly longer), *Spice-Pin* (free bonus salt on *Let It Cool* wilds meals), *Echo-Compass* (pings nearest *Time-Echo Ruin*). |

### D. Rules Keeping the 8 New Slots Balanced & Fun
1. **Unique-Equipped Tag:** Named `Unique` or `Sovereign` rings/trinkets cannot be duplicated across `L1/L2/R1/R2` or `T1/T2` (*no stacking 4 identical crit rings!*).
2. **Same-Stat Diminishing Returns (Soft Ceiling):** Identical secondary percentages across all 4 rings contribute `100% / 100% / 70% / 50%`, nudging creative hybrid builds.
3. **Hand Polarity Bonus (Optional Build Puzzle):** Putting a **Strike Ring** on the Left Hand (`L1`/`L2`) yields `100%` potency (`80%` on the wrong hand); **Wards** prefer the Right Hand (`R1`/`R2`)—giving both hands tactile meaning while never locking players out.
4. **Jewelry Doesn't Break From Normal Hits:** Unlike armor/weapons, Rings, Amulets, Trinkets, and Charms **never lose combat durability**—keeping maintenance crisp.
5. **Expanded Seed Migration Carryover:**
   * All **6 Armor + 2 Weapons + 8 Jewelry/Accessory** slots remain **Equipped Carryover (0 backpack slot cost)** so you keep your full character identity through the Act III Migration Gate.
   * **Spare rings, extra trinkets, loose gems, and uninstalled implants** take **1 Active Backpack slot each** (or pack neatly inside **Mk. II / Mk. III Data-Cubes**!).

---

## 3. SOCKETING & GEM SYSTEM (GEAR UPGRADES)

Every piece of armor, weapon, and eligible accessory can roll **0 to 3 sockets** (higher tiers & *Bram's Socket Punch* unlock extras).

### Socket Polarities & Colorblind-Safe Shapes
| Socket Shape | Color | Best Paired With | Typical Act I → III Slottables |
| :--- | :--- | :--- | :--- |
| **Facet (Diamond)** | Amber Gold | Weapons, Left Rings | *Sun-Shard* (+DMG/Burn), *Brass Tooth* (+Armor Pen), *Quantum Edge* |
| **Cabochon (Circle)** | Cyan / Seafoam | Armor, Right Rings | *Weir-Pearl* (+Mana Regen), *Spore-Dew* (+Stamina/Humid Buff), *Coolant Drop* |
| **Hex (Hexagon)** | Amethyst / Violet | Back, Amulet, Tool | *Geode-Eye* (+Chrono Efficiency), *Resonance Salt* (+Loot Luck), *Static Core* |
| **Tri-Circle (Prism)** | Prismatic White *(Rare / Loop 2+)* | Any *Relic / Unique / Sovereign* | Accepts **any** gem shape and boosts its potency by **+20%**! |

### Socketing Rules & Risk/Reward
* **Shape-Match Bonus:** Matching a gem shape to its socket awards **+15% Gem Potency**; mismatching still works at **85% potency** (*never frustrating dead gear!*).
* **Refined Removal (*Town vs. Wilds*):**
  * At **`Bram` → `Bridget` → `UNIT-88`** (Town Socket Bench), **unsocketing is clean and lossless** for a small shard fee.
  * Swapping a gem **in the wilds** works instantly and **returns the old gem cleanly to your Pack** (blocked safely if Pack is full — never silently destroys a gem!).
* **Gem Merging (3-to-1):** Three matching Act I **Chipped Gems** combine at the bench into **1 Cut Gem → 1 Flawless → 1 Prism-Cut** (*Terraria/Diablo* dopamine loop!).
* **Runic Pairings (2–3 Socket Combos):** Specific left-to-right gem sequences unlock subtle named **Socket Resonances** (e.g., `Diamond + Hex` = *Bell-Ringer*: perfect interrupts chime loudly and refund extra `Chrono-Charge`).

---

## 4. 11-PART BODY IMPLANT & BIO-MOD SYSTEM

Distinct from wearable armor, the Hero can upgrade **11 anatomical slots** via **Act I Artisan Geode-Grafts & Amber Runes** → **Act II Street Cyber-Splices** → **Act III Lunar Quantum Neural Links**.

Each body part targets **one clear gameplay lever** so players tailor *how the character feels to play* without collapsing everything into raw DPS:

| # | Body Part | Act I Theme Example *(Geode-Graft)* | Core Gameplay Lever | Example Upgrade Effect | Resonance Load *(Base → Sovereign)* |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **Brain** | *Amber Cortex Rune* | **Chrono-Pause, Mastery XP & Recall** | Extends *Chrono-Pause* decision beat, boosts Mastery XP gain slightly, adds +1 queued skill slot | `2 → 5` |
| 2 | **Eyes** | *Quartz Iris Lens* | **Sight, Weak Points & Secret Walls** | Expands cave light radius, highlights cracked secret walls & *Action Aim* weak points; synergizes with *Flicker-Goggles* | `1 → 4` |
| 3 | **Ears** | *Hollow-Reed Drum* | **Audio Telegraphs & Threat Sense** | Amplifies subterranean *Rail-Burrower* rumbles, chest glints, & early *Architect* glass-chime warnings | `1 → 3` |
| 4 | **Mouth** | *Spore-Mint Palate* | **Buffs, Hearth-Spool & Banter** | Extends cooked meal duration, speeds *Hearth-Spool* **Draw** animation, unlocks extra NPC *Soul-Thread* dialogue quirks | `1 → 3` |
| 5 | **Lungs** | *Weir-Gill Bellows* | **Stamina Regen & Weather/Air** | Improves Stamina regen, resists *Displaced Weather* humidity/spore clouds, lengthens underwater/thin-air breath | `1 → 4` |
| 6 | **Heart** | *Sun-Crystal Valve* | **Max HP, Hearth-Spool Synergy & Recovery** | Increases base HP pool, boosts *Hearth-Spool* **Draw** burst heal potency, unlocks 1×/dungeon low-HP pulse (*Unbound*+) | `2 → 5` |
| 7 | **Muscles** | *Basalt Tendon Weave* | **Poise, Stagger & Carry Power** | Adds melee stagger resistance, reduces knockback in *Gale Squalls*, slightly raises mining cleave weight | `1 → 4` |
| 8 | **Arms** | *Iron-Coil Brace* | **Swing/Cast Tempo & Guard** | Trims heavy weapon wind-up, strengthens off-hand block stability, steadies *Dual/Shield* poise | `1 → 4` |
| 9 | **Legs** | *Spring-Vine Struts* | **Jump, Sprint & Verticality** | Raises sprint pace, jump clearance over chasms, & softens fall damage on terraced Act I canyon drops | `1 → 4` |
| 10 | **Hands** | *Brass-Filigree Nerves* | **Mining, Crafting & Cooking *Lock In*** | Faster *Sun-Ore* swings, **wider *"Lock In"* cooking window**, higher crafting/gem-merge crit odds | `1 → 4` |
| 11 | **Feet** | *Silt-Grip Soles* | **Speed, Traction & Stealth** | Base move speed, prevents slipping on *Misplaced Monsoon* wet stone, softens footsteps around *Ruin-Sentinels* | `1 → 3` |

### Balancing Rules: Resonance Load & Architect Visibility (Anti-Superman Cap)
* **Safe Resonance Budget:** Starts at **`10 Load`** on Loop 1 and scales gently with **Seed Loop + Chronicler/Engineer questlines** (up to `26–32` in deep endgame).
* **Over-Load Penalty (Risk/Reward, Never Brick):**
  * `0–100% Budget`: **Stable** — full implant bonuses, clean *Baseline* visuals.
  * `101–125% Budget`: **Hum / Overclocked** — small boost to anomaly drops, occasional static flicker, slightly higher *Stamina/Chrono* drain.
  * `>125% Budget`: **Architect Beacon** — implants still function, **but *Calder Vail* notices you faster** (extra *Leak-Wraith* / *Static* spawns, subtle UI metronome ticks, higher chance of *Cursed* drops).
* **Implant Quality Tiers:** Matches loot identity (`Grafted` → `Tuned` → `Cursed/Overclocked` → `Unique` → `Sovereign`).
* **Implant Seed Migration Rule:**
  * **Core Installed Implants (11 body slots)** stay anchored inside the Hero across Seed Migration (**biometric carryover**, 0 backpack slot cost)—*so players feel lasting cyber/arcane evolution across dozens of Loops*.
  * **Cursed / Volatile Implants** suffer **+1 Resonance Drift** per Loop unless stabilized at `Bram` → `Bridget` → `UNIT-88` (giving players a reason to hunt fresh stabilizers or swap parts!).
  * **Uninstalled / Spare Implants** occupy **1 Active Backpack slot** each (or pack into *Mk. II/III Data-Cubes*).
* **Visual Expression (Respecting Lightweight Wardrobe):** Most Act I *Geode-Grafts* stay clean and readable on sprites (tiny amber ear stud, faint iris shimmer, glowing knuckle vein) while *Sovereign / Unbound* implants project crisp floating hairline geometry during combat/Chrono-Pause.

---

## 5. GODOT 4 IMPLEMENTATION NOTES
* **`EquipmentLoadout` Resource (`.tres`):** Expands from 6 slots to explicit typed fields: `armor` (`hat`, `chest`, `gloves`, `pants`, `boots`, `back`), `weapons` (`main_hand`, `off_hand`), `jewelry` (`ring_l1`, `ring_l2`, `ring_r1`, `ring_r2`, `amulet`, `trinket_1`, `trinket_2`, `charm`), and `implants` (dictionary keyed by the 11 anatomical `BodyPart` enum values).
* **`SocketContainer` Sub-Resource:** Stores `shape: SocketShape` (`DIAMOND | CIRCLE | HEX | PRISM`) and `gem: GemInstance | null`; handles lossless Town unsocket and non-destructive Wilds swap-return (blocked safely if Pack full).
* **Stat Aggregation Order (Prevent Exploits):** `BaseStats → Gear Flats → Socket Gems → Jewelry (with Ring Hand Polarity & Diminishing Returns) → Body Implants (sub-linear curve) → Food Buffs → Resonance Load Modifier`.
* **Colorblind-Safe Icons:** Distinct geometric silhouettes (`Diamond / Circle / Hex / Tri-Circle`) rendered directly alongside gem colors on HUD tooltips and paper-doll UI.
* **`live_save.json` Atomic Sync:** Stores all 14+2 equipped slots, installed 11-part `implants`, **Field Bag (`36–48`)**, **Migration Pack (`12–24`)**, loose gems, and *Riddle/Codex* progress together under one `commit_version` (promoted to `meta_archive.json` only at Seed Migration!).
