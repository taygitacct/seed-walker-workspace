# Seed-Walker design review

Reviewed 27 December 2026 against the repo at commit 12d444d. Nothing in the repo was changed.

## The short version

The plan is unusually strong on player safety and comfort: buyback, the pre-migration save, gentle death, rebinding, captions and seed codes are better specified than in many shipped games. The pre-Godot checklist says every gap is closed, but I don’t think it is. That list mostly covers menus and quality of life. The open problems are in the things a player does every second (fight, build, carry, travel), in a few numbers that don’t hold up, and in total scope.

My top five, in order:

1. The anti-Superman balance table doesn’t match its own formulas. Heroes pull far ahead of enemies.
2. The controls have no button for blocking, parrying, placing blocks or using an item.
3. There is no ranged weapon family and no building system, in a game that names Minecraft and Terraria as pillars.
4. The map and the sprite art are both far bigger than a small team can fill.
5. C# with the voxel plugin is assumed to be plug-and-play, and it may not be.

## Fix these before M0

### 1. The balance math

I ran your own functions from `src/lib/combatScaling.ts` with the typical mastery levels and gear bonuses in your endless-balance table. Hero ÷ Threat means mastery multiplier times gear bonus pool, divided by enemy threat. For normal enemies the range runs from two zone tiers ahead of the player to two tiers behind.

| Loop | Normal mobs, documented | Normal mobs, actual | Bosses, actual (documented about 0.9 to 1.26) |
| --- | --- | --- | --- |
| 1 | 0.88 to 1.85 | 1.55 to 2.84 | 1.33 |
| 10 | 0.86 to 2.08 | 1.94 to 2.51 | 1.80 |
| 100 | 0.88 to 2.18 | 2.43 to 2.85 | 2.31 |
| 1,000 | 0.86 to 2.20 | 2.47 to 2.77 | 2.37 |

“Climb” zones are meant to sit at 0.78 to 0.92, but are already 1.75 by Loop 5, and by Loop 25 bosses are at less than half the hero’s strength. The test suite still passes because its ratio check uses `simulateCombatBalance`, which leaves out the gear bonus pool.

**Fix:** derive enemy threat from expected hero power (mastery times expected gear) divided by the ratio you want, and make a test assert the table itself. Also write base HP, damage and time-to-kill targets. I found none, and without them a ratio can’t tell you how a fight feels.

### 2. Missing and clashing inputs

- There are parry windows, a Shield family and a “Block” hold/toggle option, but no block or parry binding.
- There is no binding to place or remove a block, make a heavy attack, use the off-hand, or eat food or use a tonic.
- On controller, skills use a Y/B combo, but Y is Interact and B is Dodge.
- Holding R restarts a race, and R is also Era-Shift.
- Interact on Y will feel odd to many players, who expect the bottom or left face button.

**Fix:** make one full controller layout on a single page, including a modifier layer for skills, and test it on a pad before writing `InputRouter`.

### 3. A save split that can duplicate gear

Equipped gear and mastery XP live in `meta_save.json`, the backpack lives in `seed_save.json`, and the 10-minute wilds autosave writes only the second. Swap a chest piece in the wilds, let that autosave fire, then crash: on reload the old piece can be both equipped and in the pack, while the new one is gone. **Fix:** keep the whole live character in one file (or commit both under one version number) and copy to meta at migration.

### 4. The first 30 minutes can’t happen as written

The tutorial reaches the G-A dungeon at minute 22, after 8 minutes in the wilds. Your atlas puts G-A at 14 to 17 km from town. Sprinting nonstop at 9.5 m/s takes about 25 to 30 minutes, and the beetle mount comes later. **Fix:** add a small training dungeon 2 to 3 km out, or move G-A in.

### 5. C# and the voxel plugin

The Godot plan puts world streaming and dungeons in C# and calls the voxel extension fully plug-and-play. The plugin’s own documentation says [C# support for C++ extensions is not well defined](https://github.com/zylann/godot_voxel/blob/master/doc/source/getting_the_module.md). **Fix:** make this the very first M0 test. The fallbacks are keeping voxel code in GDScript, writing a thin bridge, or building a custom engine. Also pin one exact Godot version and check every addon against it, since “4.3+” now spans several releases.

### 6. Specs that disagree

| Topic | One doc says | Another says |
| --- | --- | --- |
| Raw material stack size | 99 (master spec, loops supplement) | 999 (controls and QoL) |
| Swapping a gem in the wilds | Old gem shatters (gap audit) | Old gem returns to pack (controls and QoL) |
| Static Tempest unlocks | Loop 3+ (loops supplement) | Loop 4+ (balance lock) |
| Options menu | 4 tabs (menus text) | 5 tabs (master spec) |

## What players will expect and not find

| Gap | Who set the expectation | What I’d add |
| --- | --- | --- |
| **Building mode**: block palette, placement, rotation, undo | Minecraft, Terraria, Dragon Quest Builders | A simple place/remove mode in Act I with 10 to 15 blocks |
| **Rules for digging**: what can be broken, and whether enemies can path afterwards | Any voxel game | Protect towns, gates and puzzle rooms; plan navigation that updates when terrain changes, or players will cheese every fight and puzzle |
| **Ranged weapons** (bow, launcher or thrown) | Terraria, Minecraft, AQ3D | A seventh family; the Crystal Staff alone won’t satisfy archers |
| **A real bag**: 12 to 24 slots, with gear taking one each, is tiny for loot plus crafting (Terraria has 50, Minecraft 36) | Every crafting game | A large field bag, with the 12 to 24 limit applying only to the Migration pack. This keeps your theme and removes hours of inventory juggling |
| **Character creator**: face, hair, skin, voice barks | Terraria, Stardew, AQ3D | Decide now, because every option multiplies sprite work |
| **Enemy behaviour**: detection, leashing, respawns, how many attack at once | Every action RPG | One page of rules plus a stat sheet per enemy |
| **Item and recipe tables** | Terraria | A data file of real items; the specs have tiers and examples but no list to build from |
| **Farming and a home before Loop 3** | Stardew, Terraria, Minecraft | A rented room and two planters in Act I; keep Anchor Terrace as the big upgrade |
| **A co-op answer** | Terraria, Minecraft, Valheim, Core Keeper | Solo is a fine choice. State it plainly, because Chrono-Pause slows global time and co-op would be very hard to add later |
| **Localization** | Steam’s non-English players | String tables from the first line of dialogue; three narration voices and layered fonts are costly to retrofit |
| **A voice-acting decision** | Modern story games | Text plus short barks is affordable and fits the tone |
| **A run length** | Anyone buying a “movie-game” | Set hours for Loop 1 and for repeat loops. The Countess needs 10 clears: at 10 hours each that is 100 hours, and very few players will see her |

## Design risks worth rethinking

### World size

24 × 24 km is 576 km², roughly 15 times the often-quoted 37 km² of Skyrim, and that is one act. With 4 side towns, 7 camps and 7 holds, most of it is travel. Your “something every 3 to 4 km” rule means 6 to 10 minutes between rewards on foot; open-world designers often aim for under a minute. **I’d build Act I at 4 × 4 to 6 × 6 km** and keep the horizon vistas to sell the scale. Origin shifting may then be unnecessary, which removes a whole system.

### Sprite volume

A rough estimate for the hero: about 133 animation frames (movement plus six weapon families) × 8 directions = 1,064 frames per visible item, before normal maps. Thirty chest pieces alone is about 32,000 frames. One composed hero set at 128 × 128 with normals is about 133 MB uncompressed, a quarter of your 512 MB budget. Baking from Blockbench saves drawing time but not memory or cleanup.

**Options:** render the hero as a real 3D voxel model with a pixel-style shader (you already do this for vehicles); or show only hat, chest, back and weapon; or cut to 5 mirrored views. Test one complete outfit end to end before committing.

### Migration wiping bases

This is your boldest idea and your biggest review risk. Cube World’s Steam release drew [heavy criticism for progression that made earned gear stop mattering](https://kotaku.com/cube-world-wasnt-worth-the-wait-1838609411). You protect gear, which helps a lot, but builders will mourn a base. The fix is under “Punch it up” below.

### Too many systems at once

A new player meets 4 resource bars, 16 gear slots, 11 implants, sockets, ring polarity, Resonance Load, 9 statuses, durability, identification, two cooking modes and an era toggle. Gate them: Act I could ship with 8 gear slots, 3 resources and no implants or polarity. Durability is a candidate to cut entirely, since it never breaks anything and mostly adds errands.

### Milestones

The plan’s M0 has no enemy in it, so it can’t tell you whether combat is fun, which is the riskiest question. Use the roadmap’s smaller “one minute of play” target and add one Basalt Stalker to it. Treat the week numbers as hopes until M0 is done.

### Outside references

- P.I.P. is described as modelled on Butters from South Park. Keep the sweetness, but drop the name from anything public and give P.I.P. its own verbal tics. The current “aw geez” style is very recognisable.
- The Countess art briefs call her short and petite while stressing her body in detail, and give no age. State clearly in her bible that she is an adult, give her mature features, and cut the body-part wording. It protects your rating and store review, and stops image tools drifting youthful.

## Punch it up

These build on what you already have, so none needs a new pillar.

1. **Your old base becomes your dungeon.** Make the Time-Echo Ruin guaranteed, built from the structure you left behind, with your stored items as its treasure. The wipe turns into something to look forward to.
2. **Echo-Vex is your hoard.** Vex hoards and you pack light, so let the final boss wear and throw the gear you left in storage. The theme becomes something the player feels.
3. **Era-Shift as a puzzle verb.** Right now it mostly swaps loot tables and affixes. Let a ruined bridge be whole in the Past, or a locked door powered in the Future. This would likely be the game’s trailer moment.
4. **Play the four notes.** Give the player the melody as an instrument that opens shortcuts, calls pets and draws reactions from each era’s cast.
5. **Weekly seed with Vex’s ghost.** You already have seed codes and race ghosts. A shared weekly course gives replay value without servers, by trading ghost files.
6. **A taste of the Drill-Tank in the first hour.** Let the player borrow it for two minutes, then lose it. The best hook shouldn’t wait for the end of Act I.

## Release readiness

- **AI art:** if generated images, text or audio ship in the game or on the store page, Steam requires [a disclosure](https://ai-game.dev/blog/steam-ai-generated-content-disclosure). Track which assets are generated from now on.
- **Steam Deck:** text must be at least [9 px at 1280 × 800, with 12 px recommended](https://partner.steamgames.com/doc/steamhardware/compat). Your dense paper-doll screen and small HUD labels need checking against that.
- **Demo and playtests:** neither is planned. Add a playtest after M2 with five people who have never read the bible, and a public demo ending on the first transformation.
- **Name:** a quick search showed no game called Seed-Walker, but that isn’t a trademark check.

## Suggested order

1. Fix the balance formula, the controller layout, the save split and the spec clashes. These are small and cheap now.
2. Decide world size, hero rendering, bag size, building, ranged weapons, co-op and run length. These shape everything else.
3. Prove C# with voxels, then M0 with one enemy.
4. Write the enemy, item and recipe tables only for what M2 needs.
5. Hold new lore, Act II and III specs and Loop 10 content until the first minute of play feels good.
