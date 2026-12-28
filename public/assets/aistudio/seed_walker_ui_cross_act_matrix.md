# PROJECT: SEED-WALKER — ALL-ACTS UI/UX IMPLEMENTATION MATRIX

**Document Type:** Cross-Act Drop-In Reference (`Act I → Act II → Act III → Loop 6+ Unbound → Loop 10+ Countess`)  
**Pairs With:** `seed_walker_ui_ux_and_pip_guide_spec.md`, `seed_walker_menus_options_and_autosave_plan.md`, `seed_walker_godot4_technical_plan.md`, `seed_walker_buff_aura_vfx_system.md`  
**Goal:** Lock every exact **skin token, hub panel, gate console, bestiary card, boss bar, vehicle hotbar, P.I.P. guide form, and Godot 4 resource schema** across *every* Act so building the game falls straight into place with zero guesswork.  
**Status:** Locked Blueprint v1.0 (`UI-1`–`UI-14` Paired)

---

## 1. EXACT CROSS-ACT UI SKIN TOKENS (`UiEraSkinResource`)

**Spatial Invariant:** Every gauge, tab, button, and anchor coordinate stays **pixel-locked** across all 5 tiers. Only these theme tokens swap when transitioning Acts, toggling local *Era-Shift*, or entering *Unbound / Countess* encounters:

| Token | Act I — Underworld *(Past)* | Act II — Overworld *(Present)* | Act III — Moon *(Future)* | Loop 6+ *Unbound* | Loop 10+ *Countess* *(Echo Archive / `G-D` Only)* |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`bg_glass`** | `#1E252B` @ `82%` | `#16212C` @ `78%` | `#F4F6F9` @ `86%` | `#FAF7EE` @ `88%` | `#171219` @ `90%` |
| **`border_frame`** | `#9C7A3C` *(Rubbed Brass)* | `#5F7889` *(Brushed Steel)* | `#C9A75A` *(Brushed Gold Hairline)* | `#E8C96D` *(Wireframe Tri-Circle)* | `#8F1D2C` *(Wax Crimson + Gold)* |
| **`accent_primary`** | `#E8A838` *(Sun-Crystal)* | `#2CD9E8` *(Neon Cyan)* | `#8FB8E8` *(Starlight Silver-Cyan)* | `#F6DF8B` *(Prismatic Gold)* | `#C92A3E` *(Arterial Crimson)* |
| **`accent_secondary`** | `#3CC6B8` *(Seafoam Spore)* | `#F29938` *(Sodium Amber)* | `#A89CE8` *(Zero-G Violet)* | `#5DE8F5` *(Atrium Cyan)* | `#D4AF37` *(Obsidian Gold)* |
| **`text_primary`** | `#F5EFE1` *(Warm Cream)* | `#EAF6FF` *(Crisp Mist)* | `#1E242E` *(Matte Slate)* | `#2A241A` *(Warm Ink)* | `#F6EBDD` *(Porcelain)* |
| **`text_muted`** | `#A9A497` | `#8EA4B5` | `#5F6A7A` | `#7A6E56` | `#A98E95` |
| **`surface_texture`** | Subtle vellum / hammered brass grain | Fine rain-glass droplets / blueprint ticks | Clean matte ceramic / orbital hairlines | Floating tri-circle grid corners | Velvet-glass sheen / suspended clock dust |
| **`ui_foley_bank`** | Lid *tink*, parchment slide, brass bell | Coil snap, tram chime, soft glass tap | Magnetic latch, celesta ping, quiet hum | 3-era chime harmonic | Suspended single clock-tick echo |

*(Colorblind Lock Across All 5 Tiers: Resource pools & sockets NEVER shift shapes — `HP`: Rounded Circle / Emerald · `MP`: Hex / Violet-Cobalt · `ST/Boost`: Chevron / Amber · `CHR`: Tri-Circle / Pearl-White · `Facet`: Diamond · `Cabochon`: Circle · `Hex`: Hexagon · `Prism`: Tri-Circle.)*

---

## 2. CORE HUD, ECONOMY, RECOVERY & VEHICLE MORPH ACROSS ACTS

| UI Element | Act I — Underworld | Act II — Overworld | Act III — Moon | Loop 6+ *Unbound* |
| :--- | :--- | :--- | :--- | :--- |
| **Currency Counter** | **`Sun-Marks (SM)`** *(brass chit icon)* | **`Cred-Chips (CC)`** *(stamped teal chip)* | **`Prism-Scrip (PS)`** *(faceted pearl bar)* | Shares active Act ledger + **`Tri-Circle Shards`** |
| **Clock / Weather Pill** | `Unseen-Sun` 24-min dial (*Amber Dawn / Godray Midday / Quartz Dusk / Lantern-Hour*) | Rain/Dusk metro clock (*Sunset Haze / Neon Drizzle / Monsoon / Gale / Static*) | Orbital Cycle dial (*Starlight / Zero-G Mist / Glitch Storm / Static Tempest*) | Atrium Stillness (*"Frozen Noon"*) |
| **Burst Recovery Reel** | **`Hearth-Spool`** (`Winds` · `Tin Blends`) | **`Mint-Coil`** (`Winds` · `Spice Pods`) | **`Pulse-Tin`** (`Cycles` · `Vapor Cores`) | **`Prism-Tin`** *(retains Tri-Circle sheen)* |
| **Vehicle Morph Hotbar** | **`Drill-Tank`** *(Hull · Fuel · Boost · Chrono — Ramming Bore / Shock Slam / Repair Pulse / Exit)* | **`Hydro-Sub`** *(Hull · Coolant/O2 · Boost · Chrono — Harpoon Sweep / Era-Shift Pulse / Repair / Exit)* & **`Airship / Jet`** *(Hull · Thruster · Boost · Chrono — Afterburn / Volley / Deflect / Exit)* | **`Starfighter / Rocket Mech`** *(Hull · Reactor · Boost · Chrono — Twin-Blaster / Plasma Lock / Era-Deflect / Exit)* | All chassis support **Tri-Circle Hull Decals & Wireframe Glow** |
| **P.I.P. Form & Arrow** | **Brass Fairy-Lantern** · Amber chevron floor ribbon + ▲/▼ edge arc | **Sleek Cyan-Gold HUD Drone** · Holographic cyan chevron ribbon + distance tick | **Minimalist Orbital Drone** · Crisp silver-white orbital vector | **Twin-Halo Prism Rig** · Rotating tri-circle arrowhead *(jitters on Vail override!)* |
| **Quick-Tab Bar (`B`)** | `Bag · Gear · Craft · Ledger · Map · P.I.P.` *(+ `Home/Pets` unlocks Loop 3+)* | Same locked positions | Same locked positions + **`Pack List`** icon pulse near finale | Same + **`Trial Obelisk`** shortcut in Atrium |

---

## 3. ALL 12 DUNGEON GATE RUN-SETUP CONSOLES (`4-KNOB` STANDARD)

Every exterior gate uses the **exact same 4-knob layout (`Difficulty` · `Depth 2–5+` · `Weather Drift` · `Era-Shift`) + Loot Odds Preview + `CLIMB/PLATEAU` chevron**, dressed in a unique diegetic prop:

| Gate ID & Name | Act / District | Diegetic Console Prop | Signature Boss | Console Flavor Badge |
| :--- | :--- | :--- | :--- | :--- |
| **`G-A`** *The Basalt Maw* | Act I · Crystal Mine | **Brass Winch & Signal Bell** | **Foreman Grate** | `QUARTZ LINE · SHIFT BELL` |
| **`G-B`** *The Sunken Weir Arch* | Act I · Fungal Catacombs | **Carved Stone Rune-Dial Plinth** | **The Bell-Keeper** | `AQUEDUCT · WEIR LEVEL` |
| **`G-C`** *The Split-Bulkhead Descent* | Act I · `SUB-LEVEL B` | **Brass-and-Glass Pressure Terminal** | **Index-Null** | `STATUS: DEFERRED` |
| **`G-D`** *Time-Echo Ruin* *(L2+/L10+)* | Act I · Anomaly Fissure | **Cracked Slate Survey Pedestal** | *Seed Echo / Sovereign* | `PRIOR-SEED ECHO` |
| **`G2-A`** *The Sunken Subway* | Act II · Downtown | **Turnstile Fare-Gate** | **Line-04, Commuter Chimera** | `TRANSIT AXIS 00` |
| **`G2-B`** *The Glass Conservatory* | Act II · *Canopy-Roofs* | **Brass Hygrometer Pedestal** | **Crowned Rook-Mother** | `5G ROOT-SPLICE RELAY` |
| **`G2-C`** *Flooded Turnpike Vault* | Act II · *Drowned Turnpike* | **Submerged Toll-Booth Plinth** | **Buoy-Warden "Siren-02"** | `LAYER TWO NOMINAL` |
| **`G2-D`** *Sky-Elevator Anchor* *(L2+)* | Act II · *Rift Spire* | **White-Framed Keycard Panel** | *Architect Trial* | `GOLDEN SPECTACLES SEAL` |
| **`G3-A`** *Coolant Vault Annex* | Act III · *Hydro-Dome* | **Frosted Pressure Wheel** | **Blight-Sphere "Mycelium-09"** | `LIVING COOLING CIRCUIT` |
| **`G3-B`** *Rail-Check Shaft* | Act III · *Launch-Deck Zero* | **Titanium Airlock Keycard Slot** | **Warden-Rig "Dead-Weight"** | `SUB-LEVEL A CONNECTED` |
| **`G3-C`** *Master Buoy Terminal* | Act III · *Sea of Static* | **Floating Brass Sonar Bell** | **The Drift-Chorus** | `D4–A4–F#4–E4 SYNC` |
| **`G3-D`** *Atrium Trial Obelisk* *(L6+)* | Unbound · *White Atrium* | **Tri-Circle Prism Obelisk** | *Spliced Corrected Gauntlet* | `PLAYER-AUTHORED KEY` |

---

## 4. FIELD CODEX: ALL 36 WILD SPECIES, ECHO PAIRINGS & UNIQUE VARIANTS

The *Tunic*-inspired **Field Codex** groups species cleanly by **Act Tab (`I / II / III`)** while visually linking **Cross-Era Echoes** so curious players discover the simulation's design rhymes on their own!

### A. Benign Species (`6 × 3 = 18`)
| Slot | Act I (*Underworld*) | Act II (*Overworld*) | Act III (*Moon*) | Codex Utility Tag |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **Lantern-Moth** | **Tram-Moth** | **Memory-Moth** | *Scout / Light / Keepsake* |
| 2 | **Geode-Beetle** | **Scrap-Crab** | **Dust-Mite (Silver)** | *Pack / Material / Polish* |
| 3 | **Spore-Hound** | **Cable-Gecko** | **Cable-Leech** | *Forage / Wick / Spool* |
| 4 | **Weir-Strider** | **Roof-Pigeon (Neon)** | **Orbital Tern** | *Alert / Dye / Plume* |
| 5 | **Silt-Turtle** | **Puddle-Koi** | **Zero-G Spore-Drifter** | *Hearth / Broth / Gel* |
| 6 | **Pipe-Wisp** | **Lantern-Snail** | **Relay-Firefly** | *Relic / Espresso / Signal* |

### B. Malevolent Species (`6 × 3 = 18`)
| Slot | Act I (*Underworld*) | Act II (*Overworld*) | Act III (*Moon*) | Codex Threat Note |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **Basalt Stalker** | **Asphalt Mimic** | **Rogue Welder** | *Ambush / Lunge / Arc* |
| 2 | **Shard-Mantis** | **Robo-Crow** | **Frost-Mantis** | *Double-Slash / Steal / Error-Frost* |
| 3 | **Spore-Hulk** | **Fog-Drifter** | **Static-Wisp** | *AoE Ring / Cord / Polygon Zap* |
| 4 | **Rail-Burrower** | **Fare-Hound** | **Buffer-Hound** | *Rumble / Chime Lunge / Stutter* |
| 5 | **Ruin-Sentinel** | **Rivet-Golem** | **Null-Turret** | *Halberd / Slam / Tri-Circle Beam* |
| 6 | **Leak-Wraith** *(L2+)* | **Static-Courier** *(L2+)* | **Corrected Echo** *(L2+/L3+)* | *Phase / Margin Note / Mirror* |

### C. Unique / Elite Prefix Cards *(Procedural Dungeon Overlay)*
Every base creature can spawn framed with one of **5 Prefix Card Treatments** inside the Codex (unlocked after **P.I.P. Scan** or defeat!):
* **`Survey-Tagged`** *(White chalk tri-circle stamp — Architect-watched; drops white-framed chests)*
* **`Soot-Hungry`** *(Ember edge — charges lanterns; bonus hides/rivets)*
* **`Choir-Husked`** *(Musical staff watermark — hums `D4–A4–F#4–E4`; bonus Chrono-Shards)*
* **`Damp-Swollen`** *(Dripping monsoon frame — Loop 2+ storm boost; Volatile Spores)*
* **`Over-Indexed`** *(Glitching cyan frame — Century-flicker; high Cursed/Unique odds)*

*(Act II Named Elites also earn bespoke gold-bordered dossier cards: **`Meter-Maid Null`**, **`Splicer-Boss "Rebar"`**, **`Old Iron-Fins`**, and **`The Sky-Scribe`** alongside Act I's **`Snag-Jaw`**, **`Slag-Mason #04`**, etc.)*

---

## 5. BOSS HUD TIERS (MINI-BOSS → DUNGEON BOSS → WORLD BOSS → UNBOUND)

| Encounter Tier | Nameplate Scale | Special HUD Widgets | Examples Across Acts |
| :--- | :--- | :--- | :--- |
| **Mini-Boss / Elite** | Compact top-center bar | Prefix badge + single **Intent Icon** + short armor pip | *Snag-Jaw*, *Slag-Mason #04*, *Meter-Maid Null*, *Rebar*, *Old Iron-Fins*, *Sky-Scribe* |
| **Dungeon Boss** | Wide brass/steel/ceramic bar | **Segmented Stagger Gauge** + **Intent Icon** + Era-Shift resistance pip + **Chrono-Pause Queue Ring** | *Foreman Grate*, *Bell-Keeper*, *Index-Null* · *Line-04*, *Crowned Rook-Mother*, *Siren-02* · *Mycelium-09*, *Dead-Weight*, *The Drift-Chorus* |
| **World Boss / Act Climax** | Dramatic sweeping nameplate (`+25%` scale) | **`3` Phase Diamond Markers** + wide **Break-Bar** + **Morphed Vehicle HUD** + exposed **Weak-Point Callout** (*e.g., `STRATO-CORE`!*) | *Core-Wyrm*, *Old Lantern-Back*, *Monsoon Herd-King* · *Leviathan-09* · *Echo-Vex* |
| **Unbound Sovereign (`L6+`)** | Ornate Pearl-White + Prismatic-Gold bar | **Adaptive `SpectacleTelemetry` Phase Pips** + **Golden Spectacles Pause-Override Brackets** *(locks/audits 1 queue slot!)* | **Calder Vail · The Architect** *(The White Atrium)* |
| **Secret (`L10+`)** | Post-credits minimal **Obsidian-Crimson** frame | Single suspended clock-tick silence + **`The Countess has woken.`** title card | **The Countess** *(Post-Credits Stinger / Replayable via Seed Archive)* |

---

## 6. INSTANCED HUB UI MATRIX (`5 ARCHETYPES × 3 ACTS`)

Every doorway opens the **exact same 5 functional UI layouts**—only the atmosphere, cast portrait, currency label, and era-specific flair swap:

| Archetype | Act I (`Geode-Hearth`) | Act II (`New Babel`) | Act III (`Crater-01`) | Core Interactive UI Panel |
| :--- | :--- | :--- | :--- | :--- |
| **Bar / Cantina** | *The Amber Flagon* | *The Neon Flagon* | *Zero-G Flagon* | **Town Kitchen** (`Lock In` vs `Let It Cool` + Cooking Pot + Tin/Spice/Vapor refresh) + **Bounty/Rumor Board** + *Echo Booth* (Act III) |
| **Inn / Sanctuary** | *Hollow Geode Inn* | *Drift-Pod Suites* | *Quiet Orbit Pods* | **Rest & Full Rewind** + **Dream/Holo Snapshots** + **Mirror** + *Packing Checklist* (Act III) |
| **Store & Armory** | *Pick & Cloak Outfitters* | *Lux & Scrap Emporium* | *The Archive Exchange* | **Buy / Sell / `Buyback` Tab** (`20`-item `100%` refund buffer + `Undo`) + **Live Mannequin Try-On** + **Free 50% Patch / 100% Honed Polish** + **Data-Cube Press** + **Permanent Transmog Archive** |
| **Appraisal & Gate** | *Orin's Slate Parlor* | *Rinn's Corkboard Loft* | *Archivist Zero's Sanctum* | **Card-Flip Identify Desk** (`P.I.P. Free Slow Scan` vs `Batch ID`) + **Replayable Procedural Gate** + **Tri-Circle Door** |
| **Vehicle Bay** | *The Trestle Pit* | *"Sparks" & Under-Bridge Customs* | *Bay-88 Orbital Rig* | **Vehicle Hardpoints & Decals** + **Subspace Strap Bench (`12→24`)** + **`SECTOR 01` Vertical Seam** (`SUB-B / SUB-A / ORBITAL CAP`) |

---

## 7. ACCUMULATIVE CROSS-ACT `RUMOR LEDGER` (*OUTER WILDS* MIND-MAP)

Rather than wiping between Acts, the **Rumor Ledger** expands vertically into **one breathtaking three-tier corkboard** you zoom across:
* **Bottom Row (Act I):** *Geode-Hearth* · *Silt-Cross (`TRANSIT AXIS 00`)* · *`SUB-LEVEL B`* · *Spore-Mire* · *Toby's Hum (`D4–A4–F#4–`)*
* **Middle Row (Act II):** *New Babel* · *Sunken Subway* · *`SUB-LEVEL A`* · *Canopy-Roofs (5G Root)* · *Capt. Tobias's Buoy (`E4`)*
* **Top Row (Act III):** *Crater-01* · *Launch-Deck Zero (`ORBITAL CAP`)* · *Hydro-Dome* · *Sea of Static (`3-Era Chord`)* · *Seed Engine*
* **Four Connecting Thread Colors:**
  * **Amber String:** Vertical **Steel Spine** (`SUB-B` → `SUB-A` → `ORBITAL CAP`)
  * **Seafoam/Cyan String:** **Living Cooling Circuit** (`Spore-Mire` → `Canopy-Roofs` → `Hydro-Dome`)
  * **Violet String:** **4-Note Master Clock** (`Toby` → `Tobias` → `T0-B1`)
  * **Prismatic Gold Dashed Thread:** **Golden Spectacles & Tri-Circle Doors** (links sightings straight up to **The White Atrium** — plus one frayed **crimson thread** labeled **`…E4`** after `Loop 10+`!)

---

## 8. GODOT 4.3+ .NET DROP-IN UI DATA CONTRACTS

Ready to copy straight into `res://data/ui/` once prototyping starts (`M0–M2`):

```csharp
// UiEraSkinResource — drives Act I/II/III/Unbound/Countess palette swaps with ZERO layout shifts
public sealed class UiEraSkinResource {
    public string SkinId { get; init; }           // "act1_brass" | "act2_neon" | "act3_ceramic" | "unbound_prism" | "countess_crimson"
    public string BgGlassHex { get; init; }
    public float  BgOpacity { get; init; }
    public string BorderFrameHex { get; init; }
    public string AccentPrimaryHex { get; init; }
    public string AccentSecondaryHex { get; init; }
    public string CurrencyCode { get; init; }     // "SM" | "CC" | "PS"
    public string SpoolLabel { get; init; }       // "Hearth-Spool" | "Mint-Coil" | "Pulse-Tin"
    public string AudioFoleyBank { get; init; }
}

// GuideTargetResolver — map-agnostic P.I.P. Lantern-Line & Visor Compass contract
public readonly record struct GuideTarget(
    Vector3 WorldPos,
    float ElevationDeltaMeters,                   // Drives ▲ / ▼ verticality notch on Visor Edge Arc
    string Label,
    GuideCategory Category,                       // PlayerPin | Story | SafetyHearth | DungeonExit | SecretWink | WayLantern
    float Confidence                              // <1.0 triggers P.I.P. bashful wobble / Static Tempest jitter
);

// BossHudProfile — separates Mini-Boss / Dungeon Boss / World Boss / Architect bars automatically
public sealed class BossHudProfile {
    public string DisplayName { get; init; }
    public BossTier Tier { get; init; }           // MiniBoss | DungeonBoss | WorldBoss | Architect | Countess
    public int PhaseMarkers { get; init; }        // 0 (mini), 1–2 (dungeon), 3 (world), dynamic (Architect)
    public bool UsesBreakBar { get; init; }
    public bool AllowsSpectaclesOverride { get; init; }
}

// SaveSlotManifest — backs Living Title Screen + locked Pre-Migration Checkpoint
public sealed class SaveSlotManifest {
    public int SlotIndex { get; init; }           // 1..3
    public int SeedNumber { get; init; }
    public int LoopCount { get; init; }
    public int CurrentAct { get; init; }          // 1 | 2 | 3 (drives Title diorama!)
    public DateTime LastAutoSaveUtc { get; init; }
    public bool HasLockedPreMigrationBackup { get; init; }
    public bool SafePackingMode { get; init; }      // Synced with settings.json Options toggle
}

// AutoSavePolicy — anti-spam intervals & logical checkpoint rules
public sealed class AutoSavePolicy {
    public float WildsIntervalSeconds { get; init; } = 600f;   // 10 min in wilds (reset by any checkpoint save)
    public float StandardCooldownSeconds { get; init; } = 45f; // Prevents town/door-hop spam
    public float WorldBossRingCooldownSeconds { get; init; } = 120f;
    public float ShopDebounceSeconds { get; init; } = 1.5f;    // Coalesces rapid buy/sell into 1 write
    public bool SkipWhenDeadOrInvalidState { get; init; } = true;
}

// ShopBuybackEntry — persisted inside live_save.json (max 20 items, 100% exact refund)
public sealed record ShopBuybackEntry(
    string ItemInstanceJson,
    int RefundAmount,
    string CurrencyCode,                          // "SM" | "CC" | "PS"
    string VendorId,
    DateTime SoldAtUtc
);
```

---

## 9. COMPLETE UI MOCKUP GALLERY (`UI-1` → `UI-14`)

All 14 mockups live in **Concept Art → UI Mockups** (`src/assets/images/`):
* **Act I & Core Shared Screens:** `UI-1` Wilds HUD & P.I.P. Guide · `UI-2` Live Paper-Doll & 11 Implants · `UI-3` Amber Flagon Cooking & Three-Voice · `UI-5` `24 km` Atlas & Rumor Ledger · `UI-6` `G-A` *Basalt Maw* Gate Console · `UI-7` Field Codex (*Wilds + Unique Variants*) · `UI-8` *Foreman Grate* Boss & Chrono-Pause · `UI-9` *Core-Wyrm* World Boss & Drill-Tank · `UI-10` Living Title Screen, Options & Auto-Save
* **Act II (*New Babel*):** `UI-11` *New Babel* HUD, *Mint-Coil* & Drone P.I.P. · `UI-12` *Leviathan-09* World Boss & *Hydro-Sub* Morph (`STRATO-CORE`!)
* **Act III (*Crater-01*):** `UI-4` Seed Migration Lockdown Console · `UI-13` *Crater-01* HUD & `G3-B` *Orbital Cap* Console
* **Loop 6+ (*Unbound*):** `UI-14` *Calder Vail* White Atrium Duel & *Golden Spectacles* Pause Override
