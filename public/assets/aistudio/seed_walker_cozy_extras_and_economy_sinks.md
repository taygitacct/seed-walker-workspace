# PROJECT: SEED-WALKER — WAVE 4: COZY EXTRAS, MINI-GAMES, PET COMMANDS & ECONOMY SINKS

**Document Type:** Locked Post-Slice Design Spec (`Wave 4` of `seed_walker_pre_godot_todo_and_staples_plan.md`)  
**Pairs With:** `seed_walker_healing_cooking_and_rng_scaling.md`, `seed_walker_housing_and_pet_system_future_plan.md`, `seed_walker_act_i_world_rules_and_economy_spine.md`, `seed_walker_menus_options_and_autosave_plan.md`, `seed_walker_ui_cross_act_matrix.md`  
**Core Mandate:** Deepen *Seed-Walker*'s warm, *Stardew / Free Guy / Terraria* town life across all 3 Acts—100% **optional, cozy, zero-punishment**, and wired straight into existing cooking, Warmth, Codex, and late-Loop economy sinks.  
**Status:** Locked Blueprint v1.0 *(Post-Slice / Act I Alpha → Loop 2+ · Waves 1–4 Complete!)*

---

## 1. COZY FISHING / ANGLING MINI-GAME *(All 3 Acts + Catch Log)*

Turns the quiet piers, *Weir* pools, flooded turnpikes, and lunar *Hydro-Dome* basins teased in the world docs into a relaxing 1-button activity that feeds **Town Kitchen** cooking directly:

| Act & Hotspot | Signature Catch Families | Kitchen / Craft Payoff |
| :--- | :--- | :--- |
| **Act I — *Geode-Hearth* Weir / *Glass-Weir* / *Spore-Mire*** | *Lantern-Minnow*, *Quartz-Perch*, *Silt-Eel*, *Spore-Koi*, *Old Brass Boot* *(easter egg)* | **Town Kitchen** broths, *Damp-Chill* stews, *Bram*'s oil glaze & fish-scale dyes |
| **Act II — *Drowned Turnpike* / *New Babel* Canals** | *Neon-Loach*, *Turnpike-Bass*, *Glass-Jelly*, *Rebar-Catfish* | *Rain-Broth* recovery foods, **Mint-Coil** spice infusions, salvage scrap |
| **Act III — *Hydro-Dome* & *Sea of Static* Shallows** | *Silver-Tetra*, *Zero-G Ribbon-Eel*, *Memory-Carp*, *Static-Nautilus* | **Pulse-Tin** vapor bases, *Relic/Sovereign* feast garnishes, rare prism ink |

* **Feel & Accessibility:** Cast with `[E]`, bite splash + gentle chime + rumble, short soothing **tension-ring beat** (echoing the Town Kitchen **`Lock In`** ring!). Enabling **`Story Warmth` Assist Mode** widens the catch bar and slows line decay—**zero snapped-rod frustration** (misses simply let the fish swim off with a polite P.I.P. splash!).
* **Codex `Catch Log` & Trophy Wall:** Records largest catch length, era/weather variants *(e.g., Monsoon boosts rare catches in Loop 2+!)*, and lets players frame a favorite catch inside **Loop 3+ *Anchor Terrace***.
* **Gear Progression:** Simple **3-tier Rod upgrade** (*Weir Cane → Alloy Reel → Zero-G Tether*, zero forced grinding; basic starter cane sold flat-basic at every general store).

---

## 2. *THE FLAGON* TAVERN MINI-GAME — **"THREE LANTERNS"** *(2-Minute Dice/Card Classic)*

Every *Flagon* (*Amber* → *Neon* → *Zero-G*) houses one table near the hearth for a breezy, heartwarming tabletop game inspired by *FFVIII Triple Triad* & *Stardew Valley*:
* **Rules (Instant to Learn):** Each player holds **`3` numbered Lantern tokens (`1–6`) + `1` Era-Shift Coin (`Past / Present / Future`)** and plays **3 quick rounds** trying to match or narrowly beat the rival's hidden Lantern sum **without crossing `13`** *(echoing the cozy precision of cooking's `Lock In`!)*.
* **Playable Opponents (Builds Real NPC Warmth!):** *Bram*, *Saffron*, *Orin*, **Vex** *(playfully competitive banter!)*, *Maren*, and Act II/III Soul-Thread echoes.
* **Stakes & Rewards:** Play **just for fun (`0 SM`)** or a modest friendly **tavern wager (`flat basic cap`)**. First wins unlock **cosmetic Lantern Card Backs**, tavern **Transmog titles**, *Warmth Heart pips*, and rare **Cross-NPC Gossip hints** straight into your *Rumor Ledger*!

---

## 3. WANDERING CARAVAN / TRAVELING MERCHANT *(24 km Basin Curiosity)*

Adds joyful "look who rolled into town!" surprise across *Seed-Walker*'s vast roads and Loop 2+ weather shifts:
* **Era Appearances:**
  * **Act I:** ***"Lantern-Cart"* (Tucked Behind a *Geode-Beetle* Team)** — rolls between *Geode-Hearth* and the 4 side towns along the bridge loop.
  * **Act II:** ***"Neon Van"* (Rain-Awning Food & Curio Truck)** — parks near *New Babel* viaducts and *Drowned Turnpike* ramps.
  * **Act III:** ***"Drift-Barge"* (Quiet Docking Shuttle)** — floats beside *Crater-01* outer decks and *Sea of Static* buoys.
* **Stock Focus *(Never Gates Main Progression!)*:** Off-era **Dye Vials**, playful **Cosmetic Hats/Visors**, unusual **Data-Cube skins**, **Tin Blends / Spices**, occasional **Unidentified `Magic / Unique` curiosity**, and rare **Seed-Echo trinkets** (*Loop 2+*).
* **Shop Safety Parity:** Uses the exact same **`Buyback` tab (`20` items, `100%` refund)** + debounced post-shop auto-save as fixed town shops!
* **Map Signifier:** Shows a tiny wandering bell/wagon icon on the `24 km` Atlas *once spotted* (plus a subtle distant bell chime if within earshot).

---

## 4. COMPANION & PET BEHAVIOR COMMANDS *(Loop 3+ Menagerie + P.I.P.)*

Builds cleanly on `seed_walker_housing_and_pet_system_future_plan.md` once players unlock **Menagerie Companions** alongside **P.I.P.**:
* **Five Crisp Stances** *(selected via **Pet Radial** or `[C]` Companion strip)*:
  1. **`Follow`** *(Default)* — Walks happily at heel; auto-teleports gently if >`25 m` behind or across cliffs.
  2. **`Passive`** — Stays safe out of danger, focuses on **cosmetic cheer & small passive aura** (ideal for cozy screenshots & stealth openers).
  3. **`Defensive`** — Helps only when you take a hit or actively engage (*light stagger assist, zero boss cheese*).
  4. **`Fetch`** — Auto-scoots toward nearby dropped `SM/CC/PS`, basic ore, and loose breakable loot.
  5. **`Stay`** — Sits patiently on a spot, rug, or *Anchor Terrace* porch with cute idle animations *(great for photos & tavern RP!)*.
* **Whistle Recall:** Holding **`[G]`** slightly longer (or picking **`Whistle`** inside the **P.I.P. Radial**) calls any wandering/stayed pet straight back to heel with a soft **two-note whistle** harmonizing with `D4–A4`.
* **Zero Permanent Loss:** If a pet's stamina empties in a fight, it **curls up safely inside a warm recall bubble** until combat ends—never dies permanently!

---

## 5. LATE-LOOP TOWN INVESTMENT & ECONOMY SINKS *(Joyful Ways to Spend!)*

Gives veteran Loop 2+ / 6+ players rich, heartwarming places to pour extra **`Sun-Marks` / `Cred-Chips` / `Prism-Scrip`** *without* violating anti-Superman balance:

| Sink / Project | Visible In-World Payoff *(Current Seed)* | Permanent Warmth / Meta Reward |
| :--- | :--- | :--- |
| **Bridge & Lantern String Restoration** | Unlit canyon trestles & *Silt-Cross* spans bloom with warm glowing lanterns & wind-pennants | Faster safe road lighting, gentle town cheer, **Seed Archive** keepsake note |
| ***Flagon* Hearth & Stage Upgrade** | Adds hanging fairy-bulbs, cozy rugs, expanded **Jukebox** speakers, and bonus recipe chatter | Boosts local **Warmth** + unlocks extra **`Three Lanterns`** opponents |
| **Smithy & Yard Beautification** | Fresh awnings, banner flags, polished **Training Dummy** bell & decorative ore display | Pure cozy pride + small flat **cosmetic dye voucher** |
| **Community Tip Jar *(Bar / Smithy / Inn)*** | Drop spare coins anytime → instant beaming NPC thank-you emote & occasional **Bonus Meal / Tin Sample** | **Zero gameplay tax** — pure *Free Guy* heart & micro-reputation joy! |

*Seed Migration Honesty Note:* Every Town Investment UI card carries a clear **Dotted Ring (`Seed-Local`)** badge reminding players that town decorations shine **for this Seed** (and are lovingly photographed into your **Lived-Warmth Seed Summary** when you migrate!), while **earned cosmetics, Card Backs, Jukebox tracks, Catch Log records, and Warmth titles** stay forever in `meta_save.json`.

---

## 6. GODOT 4.3+ .NET WAVE 4 DATA CONTRACTS

Optional plug-in contracts ready for `res://core/extras/` post-Vertical Slice:

```csharp
// FishCatchRecord — persisted in meta_save.json Catch Log
public sealed record FishCatchRecord(
    string SpeciesId,
    int ActOrigin,                                    // 1 | 2 | 3
    float BestLengthCm,
    string? RareWeatherTag,                           // null | "monsoon" | "static_tempest"
    int TotalCaught
);

// PetStanceMode — Loop 3+ Menagerie companion AI
public enum PetStanceMode { Follow, Passive, Defensive, Fetch, Stay }

// TownInvestmentState — Seed-local visual upgrades stored in seed_save.json
public sealed class TownInvestmentState {
    public string TownId { get; init; }
    public int LanternLevel { get; set; }             // 0..3
    public int FlagonLevel { get; set; }              // 0..3
    public int YardLevel { get; set; }                // 0..3
    public int TipJarTotalCoins { get; set; }
}
```

---

## 7. PRE-GODOT TODO COMPLETION SUMMARY (`WAVES 1–4 COMPLETE`)
* [x] **Wave 1:** Canonical Controls & Keybinds · Quest/Contract Log · Inventory QoL · Salvage & Gem Recovery · Dialogue Log & `"Skip Seen Lines Only"`
* [x] **Wave 2:** Combat Feel & 9 Status Effects · Town Training Dummy · World Puzzles / Water / Stealth · Free Way-Lantern Warp & *Way-Knot* Recall · Fog-of-War · 5 Build Loadouts
* [x] **Wave 3:** 5-Tab Options (Display/Graphics/FSR 2, Closed Captions, Mono Audio, Controller Ergo, *Story Warmth* Assist Mode) · Shareable Seed Codes · Medal Ledger · Lifetime Stats · Jukebox · Steam Deck Sleep/Cloud
* [x] **Wave 4:** Cozy Fishing & Catch Log · *Three Lanterns* Tavern Game · Wandering Caravan · Pet Stances & Whistle · Late-Loop Town Investments & Tip Jar

**All Pre-Godot Staples Waves 1–4 are now locked.** You are cleanly cleared to either do the tiny polish specs (e.g., *Vex* race split HUD, `0 HP` rescue card, Snapshot viewer) or jump right into **Godot 4 `M0` prototyping!**
