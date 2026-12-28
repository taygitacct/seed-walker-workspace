# PROJECT: SEED-WALKER — WAVE 1: CORE QOL, CONTROLS, JOURNAL, SALVAGE & DIALOGUE SPEC

**Document Type:** Locked Pre-Godot Specification (`Wave 1` of `seed_walker_pre_godot_todo_and_staples_plan.md`)  
**Pairs With:** `seed_walker_godot4_technical_plan.md`, `seed_walker_ui_ux_and_pip_guide_spec.md`, `seed_walker_menus_options_and_autosave_plan.md`, `seed_walker_ui_cross_act_matrix.md`  
**Core Mandate:** Eliminate Day-1 contradictions and remove inventory/dialogue/control friction across every Act & Loop—so players stay immersed in exploration, warmth, and "one more Loop."  
**Status:** Locked Blueprint v1.0 *(Wave 1 Complete · Wave 2 Next)*

---

## 1. CANONICAL CONTROLS & INPUT MAP *(Single-Page Conflict-Free Reference)*

This table is the **single source of truth** mirrored across `Godot 4 Tech Plan`, `UI/UX & P.I.P. Guide`, `CANON_GLOSSARY.md`, and `InputRouter.gd`. Players can rebind every action in **Options → Controls & Input** *(and swap `A` Interact ↔ `Space/A` Jump preset anytime)*.

| Action ID (`InputRouter`) | Keyboard / Mouse Default | Controller / Steam Deck Default | Purpose & Notes |
| :--- | :--- | :--- | :--- |
| **`move`** | `WASD` | Left Stick | Smooth camera-relative movement (`L3` toggle Sprint) |
| **`camera_look`** | Mouse / `Right-Drag` *(free in Action Aim)* | Right Stick | Orbit / look; soft lock dampens drift |
| **`primary_strike`** | `LMB` *(tap)* | **`X`** *(Square)* | Basic weapon / tool combo · *Build Mode:* **Remove Block** |
| **`heavy_attack`** | `Hold LMB` *(or `MMB`)* | **`Y`** *(Triangle)* | Charged heavy strike / shield-breaker · *Build Mode:* **Place Block** |
| **`block_parry`** | **`RMB`** *(hold / tap)* | **`LB`** *(hold / tap)* | Hold = **Block**, Tap = **Parry** *(Shield / weapon guard)* |
| **`offhand_pulse`** | **`Z`** | **`LT + LB`** | Triggers **Off-Hand / Era-Lantern** active trait |
| **`skill_1`–`skill_4`** | `1` · `2` · `3` · `4` | **Hold `LT` + `X / Y / A / B`** | Clean modifier layer — zero clash with Interact or Dodge! |
| **`target_cycle`** | `Tab` | `R3` | Cycles `AQ3D` soft lock target |
| **`interact`** | **`E`** | **`A`** *(Cross — bottom button)* | Universal talk / doors / stations / pickups *(context confirm)* |
| **`jump_grapple`** | `Space` | **`Hold A`** *(or `B`-swap preset)* / auto-grapple | Jump; taps grapple near anchors *(separate dedicated Jump option in Controls!)* |
| **`dodge`** | `Shift` | **`B`** *(Circle)* | Step-dodge w/ i-frames *(hold = Sprint; menu Back)* |
| **`hearth_spool_draw`** | **`Q`** | **`RB`** | Emergency **Hearth-Spool / Mint-Coil / Pulse-Tin** burst |
| **`chrono_pause`** | **`F`** | **`RT`** | Tactical **`Chrono-Pause`** slow-mo ring (`1.0 → 0.08`) |
| **`era_shift_pulse`** | **`R`** | **`D-Pad Left`** | Active **Era-Shift** (*Past / Present / Future*) toggle |
| **`build_mode_toggle`** | **`B`** *(`Scroll` rotate, `Ctrl+Z` undo)* | **`D-Pad Right`** *(`LB/RB` rotate, Hold = Undo)* | Enters **Act I Build Mode** (`10–15` starter block palette) |
| **`quick_food_tonic`** | **`X`** *(or `5`)* | **`D-Pad Down`** *(in combat/wilds)* | Consumes slotted **Food / Tonic / Remedy** immediately |
| **`vehicle_transform`** | **`V`** | **Hold `Select / View`** | Morphs Hero into **Drill-Tank / Hydro-Sub / Airship / Starfighter** |
| **`pip_guide`** | **`G`** *(+ Hover Dwell / Double-Click on P.I.P.)* | **`D-Pad Up`** *(Hold = Snapshot)* | Summons **P.I.P. Lantern-Line & Visor Compass** |
| **`dialogue_log`** | **`L`** *(or box icon)* | **`D-Pad Down`** *(while talking)* | Opens scrollable **Transcript / History** (`150` lines) |
| **`race_restart`** | **`Backspace`** *(near gate)* | **Hold `Menu / Start`** *(near gate)* | Instant race retry — **separated from `R` Era-Shift!** |
| **`menu_inventory`** | **`I`** | `View / Back` *(Quick Tab)* | Opens **Bag (`Field Bag` + `Migration Pack` + `Data-Cubes`)** |
| **`menu_character`** | **`C`** | *Quick Tab / Shoulder Cycle* | Opens **Live Paper-Doll Stage (`16` Gear + `11` Implants + `Transmog`)** |
| **`menu_journal`** | **`J`** | *Quick Tab* | Opens **Journal (`Active Quests / Contracts`)** + **Rumor Ledger** toggle |
| **`menu_craft`** | **`K`** | *Quick Tab* | Opens **Field / Station Craft** view |
| **`menu_map`** | **`M`** | *Quick Tab* | Opens **`12–16 km` Atlas & Way-Lanterns** |
| **`pause_menu`** | **`Esc`** | **`Menu / Start`** | Opens Pause Menu (Save status, Options, Unstuck) |

*Note:* The **Hybrid A+B micro-strip** at the bottom of the HUD displays **`Bag [I]` · `Gear [C]` · `Craft [K]` · `Journal [J]` · `Map [M]` · `Build [B]` · `P.I.P. [G]`** — matching this exact table 100%. **Controller Pad Test Gate:** Validate this full layout on a physical Xbox/Steam Deck pad *before* writing `InputRouter.gd`!

---

## 2. FORMAL QUEST, OBJECTIVE & CONTRACT LOG (`Journal [J]`)

Separates **actionable objectives** cleanly from the *Outer Wilds*-style **Rumor Ledger** corkboard (one press toggles between `Quests` and `Rumor Map` inside `[J]` or `[M]`).

### A. Four Clean Categories
1. **`Main Path`** — Current Act critical spine (*e.g., `Clear 2 of 3 Gates`, `Fetch Cinder-Shelf Nosecone`, `Reach Launch-Deck Zero`*). Shows **optional next-step hint**, never spoils mysteries.
2. **`Town Contracts`** — Picked up from **Contract Boards** (*Flagon / Side Towns / Camps*). Clearly tagged **`Seed-Local`** (`Resets on Seed Migration`) with payout currency (`SM / CC / PS`), **Warmth** gain, and target zone.
3. **`Vex Challenges & Personal Leads`** — Rival races, *Toby's* melody notes, *Soul-Thread* errands, and *Loop 2+* anomaly leads.
4. **`Completed / Archived`** — Collapsible log celebrating finished contracts & milestones *(permanent Meta beats carry into **Seed Archive**!)*.

### B. P.I.P. Guide Tracking & Pin Rules
* Clicking **`Track ★`** on **any single quest/contract** wires it straight into **`GuideTargetResolver` Priority #2** (right behind explicit custom Map Pins!).
* **Zero forced auto-switching:** Picking up a town errand **never** hijacks your currently tracked Main Path objective unless you click `Track` (or opt into auto-track in Options).
* **Persistence Badges (Colorblind-Safe Shape + Text):**
  * **Brass Anchor (`Meta / Persists`):** Progress carries across Seed Migration.
  * **Leaf / Dotted Ring (`Seed-Local`):** Must be turned in before crossing into the next Seed *(gentle reminder badge lights up inside the Act III **Pre-Migration Packing Checklist** if you have an unclaimed reward waiting!)*.

---

## 3. INVENTORY QOL SUITE (`Bag [I]` + `Paper-Doll [C]`)

Eliminates tedious sorting, accidental sales, and chest-shuffling while keeping the cozy tactile look of the **Live Paper-Doll Stage**.

| QoL Feature | Exact Rule & Default Behavior |
| :--- | :--- |
| **Sort / Filter / Search** | One-click **Sort:** `Rarity` · `Slot` · `Newest` · `Sell Value` · `Alphabetical`. **Filter chips:** `All` · `Gear` · `Food & Tin` · `Materials` · `Relics / UnID` · `Data-Cubes`. Crisp text **Search** bar (auto-hides on gamepad unless opened). |
| **Side-by-Side Stat Compare** | Holding **`Shift`** on hover *(auto-shown on Gamepad focus)* opens the equipped item beside the candidate with **`▲ / ▼` delta pips** (green/amber + arrow shape for colorblind clarity). **Rings** preview **`L1/L2` (Action)** vs. **`R1/R2` (Guard)** polarity match and **Cross-Pair** glow! |
| **Favorite / Lock Star (`☆ → ★`)** | Right-click / `RS` toggle stamps a small gold star on any item. **Locked items are 100% immune** to `Sell`, `Sell All Junk`, and `Salvage`. |
| **Mark as Junk + `Sell All Junk`** | Flag unwanted pickups with a dimmed broken-tag icon; vendors offer one clean **`Sell All Junk`** button. Every sold item—including bulk junk—still flows into the **`20`-item `Buyback` tab** (`100%` exact refund)! |
| **Auto-Loot & Pickup Filter** | Configurable pickup radius (`Off` / **`Near` default** / `Wide`) for **`SM/CC/PS`**, basic ore, and common forage; gear respects a **rarity floor** (`Off` / `Normal+` / `Magic+` — never leaves `Unique`/`Sovereign` behind, and pings a soft sparkle chime!). |
| **Stack Caps & Split Stack** | **Raw Materials & Ore:** `999` per slot · **Food / Tin / Consumables:** `99` per slot · **Gear / Relics / Cubes:** `1` per slot. `Shift-Drag` / `Right-Click → Split` splits any stack cleanly (`1`, `Half`, or slider). |
| **`Quick-Stack` & `Craft From Local Storage`** | Near any owned chest, *Town Storage*, or *Loop 3+ Anchor Terrace*, **`Quick-Stack`** deposits matching stacks with one click (ignores Favorited/Active Pack-pinned items!). **Town Kitchen, *Bram's Anvil*, and crafting benches pull materials directly from local chests** in the same town—showing a small chest badge beside the material count. |

---

## 4. GEAR SALVAGE, DISMANTLE & GEM RECOVERY LOOP

Gives unwanted dungeon drops a satisfying purpose (*zero dead loot!*) while protecting build experimentation.

### A. Salvage / Dismantle Station Tab
Available at **`Bram's Anvil`** (Act I) · **`Lux & Scrap Bench`** (Act II) · **`The Archive Exchange`** (Act III) — plus optional field *Mini-Grinder* unlocked in *Loop 2+*:

| Salvaged Tier | Output Yield | Bonus Rule |
| :--- | :--- | :--- |
| **`Normal`** | Basic **Era Scrap** (`Basalt-Iron` / `Alloy` / `Ceramic`) + small `SM/CC/PS` | Batch-selectable via `Junk` tag |
| **`Magic`** | Era Scrap + **Affix Shards** *(used for honing & *Material Rebirth*)* | Small chance for **Socket Dust** |
| **`Cursed-Volatile`** | Double **Affix Shards** + **Volatile Residue** *(fuel for high-risk rolls!)* | Requires short **Hold-to-Salvage** |
| **`Unique`** | **Signature Core Relic Dust** + **Prism-Ready Shards** | **Hold-to-Salvage (`1.0s`) + Warning Card** *(if not Favorite-locked)* |
| **`Sovereign` *(L6+)*** | **Tri-Circle Weave Thread** *(feeds `Loom-Weave` upgrades)* | **Double-Confirm + Locked by default on drop!** |

* **Salvage Safety Net:** Keeps a **`Last Salvaged` `Undo`** button right inside the bench until you close the station (restores the exact item & refunds the scrap cleanly!).

### B. Gem Unsocketing & Recovery Rule *(Experimentation-Friendly!)*
* **Always Zero Punishment for Curiosity:** Players can **freely swap or unsocket gems** at any Smithy / Jeweler bench:
  * **Basic Tiers (`Facet / Cabochon / Hex`):** **Flat basic fee** (`low SM/CC/PS` matching Economy Spine — *never* scales to luxury prices!) and **100% gem preservation**.
  * **Rare / `Prism` Gems & Cross-Era Sockets:** **100% preserved** via Bram's extractor (`small flat basic fee`). *Alternative fast-swap outside town:* overwriting a gem **pops the old gem straight back into your Pack** (blocked safely if Pack is full—never silently destroys a gem!).

---

## 5. DIALOGUE HISTORY, TEXT SPEED & SKIP CONTROLS *(Movie-Game Essential)*

Vital for a dialogue-rich game where **P.I.P.**, **The Unseen *"Watcher"***, and **NPC Gossip** slip subtle clues across Loops.

* **Transcript / Dialogue Log (`L` / `D-Pad Down` during conversations):**
  * Holds the last **`150` lines** of the current conversation + recent scene beats (including **Three-Voice** color/font styling: *Hero Inner Thoughts*, *P.I.P.* bubble, *Watcher* serif, and *NPC* speaker name).
  * Flags clue/rumor lines with a tiny **amber corkboard pin** so you can click straight into your *Rumor Ledger* if you missed a hint!
* **Text Speed (Synced in Options → Gameplay & Safety):** `Normal` *(default cozy cadence)* · `Fast` · `Instant`.
* **Auto-Advance Toggle:** Advances spoken/non-choice beats smoothly after a comfortable reading pause (`configurable 1.0× / 1.5×`).
* **Smart Skip (`Hold Space / Hold B`):**
  * **First-Time Scenes:** Requires a **`1.2s` Hold-to-Skip** (no accidental tap skipping!).
  * **`Loop 2+` Default — `"Skip Seen Lines Only"`:** Stops **automatically** the moment *P.I.P.*, *Vex*, *Watcher*, or **Calder Vail** drops a **new déjà vu / Loop-altered line**, so veterans speed through familiar intros without missing a single twist! *(Optional override in Options: `Allow Full Skip`.)*

---

## 6. GODOT 4.3+ .NET WAVE 1 DATA CONTRACTS

Drop-in skeletons ready for `res://core/qol/` alongside `seed_walker_ui_cross_act_matrix.md`:

```csharp
// QuestEntry — feeds Journal [J] + P.I.P. GuideTargetResolver Priority #2
public sealed class QuestEntry {
    public string QuestId { get; init; }
    public string Title { get; init; }
    public QuestCategory Category { get; init; }      // MainPath | TownContract | VexChallenge | PersonalLead
    public QuestScope Scope { get; init; }            // SeedLocal | MetaPersistent
    public bool IsTracked { get; set; }
    public bool IsCompleted { get; set; }
    public bool RewardUnclaimed { get; set; }         // Triggers Act III Pre-Migration reminder!
    public string NextHint { get; init; }
    public Vector3? ObjectiveWorldPos { get; init; }
    public string? RewardSummary { get; init; }
}

// InventoryItemFlags — QoL tags stored per ItemInstance
public struct InventoryItemFlags {
    public bool IsFavorite;                           // Blocks Sell / Junk / Salvage
    public bool IsMarkedJunk;                         // Swept by Sell All Junk / Batch Salvage
    public bool IsNewSinceOpen;                       // Subtle corner glint until hovered
}

// SalvageResult — returned by Anvil / Bench dismantling
public sealed record SalvageResult(
    string SourceItemId,
    string SourceItemJson,                            // Held temporarily for station Undo!
    IReadOnlyList<(string MaterialId, int Qty)> Outputs,
    int CurrencyBonus
);

// DialoguePlaybackSettings — persisted globally in settings.json
public sealed class DialoguePlaybackSettings {
    public TextSpeedMode TextSpeed { get; set; } = TextSpeedMode.Normal; // Normal | Fast | Instant
    public bool AutoAdvance { get; set; } = false;
    public bool SkipSeenLinesOnly { get; set; } = true;                  // Protects Loop 2+ déjà vu twists!
    public float AutoLootRadiusMeters { get; set; } = 3.5f;              // 0 = Off
    public RarityTier AutoLootMinGearRarity { get; set; } = RarityTier.Normal;
}
```

---

## 7. WAVE 1 COMPLETION & NEXT WAVE
* [x] **Canonical Keybind Conflict Resolved** *(synced across `Tech Plan` & `UI/UX Spec`)*
* [x] **Formal Quest / Contract Log (`[J]`)** *(integrated with P.I.P. Priority #2)*
* [x] **Inventory QoL Suite** *(Sort/Filter/Search, Compare, Favorite, Junk, Auto-Loot, Stacks, Craft From Chest)*
* [x] **Gear Salvage / Dismantle & Safe Gem Recovery**
* [x] **Dialogue Log (`[L]`), Text Speed, Auto-Advance & `"Skip Seen Lines Only"`**
* **Next Up → Wave 2:** Combat "Game Feel" (hitstop, input buffer, coyote time, floating text), Status-Effect Library, Town Training Dummy, World Puzzle/Breakables/Water Rules, Fast-Travel/Fog-of-War, and 1-Click Build Loadouts.
