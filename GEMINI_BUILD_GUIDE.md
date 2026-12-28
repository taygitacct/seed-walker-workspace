# GEMINI_BUILD_GUIDE.md: Building Seed-Walker, one prompt at a time

Scope: from the design docs to a playable Act I vertical slice (`M0`–`M2`). Phase 0 processes the design review **before any game code**.

## How to use this guide

**Set up once**

1. Install **Google Antigravity** (the app or its `agy` command line). It replaced Gemini CLI for individual accounts in June 2026. Run it on your computer: AI Studio’s web builder can’t run Godot.
2. Install **Godot 4.7.2** (standard build) and Git. 4.8 is out, but 4.7.2 is the safer match for the voxel plugin’s current release.
3. Clone this repo, put this file in its root, and open the folder in Antigravity.
4. If you already started a Godot project, copy it into `godot/` and tell Gemini at Step 1.1 to build on it.

**Every step**

1. Start a **new conversation**.
2. Paste the **Session opener**, then one step’s prompt.
3. Read Gemini’s plan. Reply `go` or correct it.
4. Do the **You check** yourself. Gemini can’t feel whether a jump is good.
5. When it passes, say `commit this step`. If it doesn’t, use the fix prompts at the end.

Don’t skip ahead, and don’t paste two steps at once.

## Session opener (paste first, every time)

```text
Read GEMINI.md, AGENTS.md, GEMINI_BUILD_GUIDE.md and BUILD_PROGRESS.md (if it exists).

Rules for this session:
- Do only the step I paste next. Nothing extra.
- "SPEC/x.md" means public/assets/aistudio/seed_walker_x.md.
- Read the listed files first. Show me a short plan and wait for "go".
- Never invent lore, names or numbers silently. Cite the file you used. If two
  files disagree or something is missing, ask me.
- Decisions recorded in BUILD_PROGRESS.md override older spec text.
- Game code goes in godot/. Don't move or break the web workspace.
- Use simple placeholder art (shapes, flat colours) unless I supply art.
- Put tunable numbers in data files, not buried in code.
- When done: run the checks, tell me exactly how to test it in plain language,
  and add a short entry to BUILD_PROGRESS.md. Don't commit until I say so.
```

---

## Phase 0: Process the design review

### Decision sheet

Fill in the last column before Step 0.1. The recommendations come from the review; they are suggestions, not canon.

| Question | Recommendation | Your call |
| --- | --- | --- |
| Act I map size | About 5 × 5 km, not 24 × 24. Drop origin shifting for now | |
| Code language | GDScript only for the slice. Add C# later only if speed demands it | |
| Bag size | 36-slot field bag; the 12–24 limit applies only to the Migration pack | |
| Building | Simple place and remove blocks, in the slice | |
| Ranged weapons | Add a ranged family after the slice | |
| Character creator | One preset hero in the slice; leave room for options | |
| Co-op | Single-player only, stated plainly | |
| Hero rendering | Grey-box first; test one full outfit as sprites and as a voxel model | |
| Run length | Aim for 12–15 hours on Loop 1, 6–8 on repeats | |
| Balance targets (hero ÷ threat) | Climb 0.85, matched 1.2, overpowered 1.8, boss 1.05 | |

### Step 0.1: Record the decisions

```text
Create BUILD_PROGRESS.md in the repo root with a "Decisions" section and a "Log"
section. Record the decision sheet in GEMINI_BUILD_GUIDE.md using my "Your call"
column, or the recommendation where it is blank.

Then read MAINTAINERS.md and list every file that contradicts a decision (map
size, C#, bag size). Following the Canon-Change Protocol, propose the smallest
edits, including AGENTS.md and CHANGELOG.md. Wait for "go".
```

**You check:** the list makes sense, and nothing in `novel/` changed.

### Step 0.2: Fix the balance math

```text
The endless-balance table is wrong against the repo's own formulas. Using
mastery multiplier x external bonus multiplier / enemy threat, with the levels
and bonuses in SPEC/ui_micro_specs_and_endless_balance.md section 5B, normal
mobs reach about 2.8 and bosses 2.3 at Loop 100. The documented boss band is
about 0.9 to 1.26. The test misses this because simulateCombatBalance leaves out
the external bonus pool.

1. Write a script that reproduces the table from src/lib/combatScaling.ts.
2. Propose enemy threat = expected hero power at that loop / target ratio, using
   the targets in BUILD_PROGRESS.md.
3. Add a test that checks Loops 1, 5, 10, 25, 100 and 1000 for climb, matched,
   overpowered and boss cases, including a brand-new Loop 1 character.
4. List every existing test expectation and doc table that would change. Don't
   change any of them until I approve.
```

**You check:** Gemini shows old and new numbers side by side. Then `npm run lint`, `npm run build` and `npm test` pass.

### Step 0.3: Finish the controls

```text
Read SPEC/core_qol_and_controls_spec.md, SPEC/combat_feel_and_world_interactions.md
and SPEC/ui_micro_specs_and_endless_balance.md. There is no block/parry, heavy
attack, off-hand, build or quick-item binding; controller skills clash with
Interact and Dodge; and Hold R (race restart) clashes with Era-Shift.

Keep the existing canon keys and apply this proposal:
Controller: A jump/grapple, B dodge (hold: sprint), X light (hold: heavy),
Y interact, LT off-hand/block/parry, RT held + A/B/X/Y = skills 1-4, LB Spool,
RB Chrono-Pause, L3 crouch, R3 target, D-Left Era-Shift, D-Up P.I.P.,
D-Down quick item (dialogue log while talking), D-Right map, View tap bag /
hold vehicle. In build mode: RT place, LT remove, LB/RB change block.
Keyboard: hold LMB heavy, RMB off-hand/block, middle-drag camera, X quick item,
B build mode. Race restart: hold Interact at the start gate.

Check it for clashes, show one full table, then update the controls spec and any
file that repeats it.
```

**You check:** no button does two things at the same moment.

### Step 0.4: Fix the save design and spec clashes

```text
Read SPEC/menus_options_and_autosave_plan.md. Equipped gear and mastery are in
meta_save.json, the backpack is in seed_save.json, and the wilds autosave writes
only the second. A crash after a gear swap can duplicate one item and lose
another. Redesign so all live character state is written in one atomic
operation. Keep the locked pre-migration save.

Also resolve these, following the Canon-Change Protocol:
- Stacks: raw materials 999, food 99.
- Swapping a gem in the wilds returns the old gem; it never shatters.
- Static Tempest unlocks at Loop 4+.
- The Options menu has 5 tabs.
```

**You check:** search the changed files for “shatter” and “4-tab”.

### Step 0.5: Fix the opening and two content risks

```text
1. SPEC/act_i_world_rules_and_economy_spine.md has the player in the G-A dungeon
   at minute 22, but G-A is 14+ km from town. Propose new distances that fit the
   map size in BUILD_PROGRESS.md and a 30-minute tutorial.
2. Snag-Jaw is listed outside at EH-3 in the lore but as the slice mini-boss in
   SPEC/godot4_technical_plan.md. Propose one placement.
3. Remove the public "Butters/South Park" reference for P.I.P. Keep the warm
   personality, and suggest original verbal habits. Show samples before editing
   dialogue.
4. In the Countess docs, state that she is an adult with mature features, and
   remove the body-part descriptions from the art prompts.
```

**You check:** approve P.I.P.’s new voice before any script changes.

### Step 0.6: Write starting combat numbers

```text
The specs have no base HP, damage or time-to-kill. Propose a small data sheet for
the slice only: hero, Basalt Stalker, Geode-Beetle, Snag-Jaw. Start from these
suggestions: a Stalker dies in 3-5 light hits, needs 4-5 unblocked hits to down
the hero, and a Snag-Jaw fight lasts 60-90 seconds. Use the timing values in
SPEC/combat_feel_and_world_interactions.md. Save it as
godot/data/combat_stats.json.
```

**You check:** you can read the whole sheet and understand it.

---

## Phase 1: Foundation

### Step 1.1: Create the Godot project

```text
Read ARCHITECTURE.md and SPEC/godot4_technical_plan.md, then apply the decisions.
Create a Godot 4.7.2 project in godot/ with the folder layout (only folders we
need now), a .gitignore check, a test room, and res://tests/run_checks.gd that
exits with an error if any check fails. Tell me the command to run it headless.
```

**You check:** the project opens in Godot and pressing Play shows the test room.

### Step 1.2: Controls

```text
Add every action from the updated controls spec to the Input Map, for keyboard
and controller, using the spec's action names. Add an on-screen debug label that
shows each action as I press it.
```

**You check:** press every button on your pad and keyboard.

### Step 1.3: Movement

```text
Read SPEC/combat_feel_and_world_interactions.md. Make a grey-box hero with walk,
sprint, jump (with coyote time and input buffer), ledge mantle and dodge. Build a
test yard with ledges, gaps and stairs. Put all values in one resource.
```

**You check:** run around for five minutes. Say what feels floaty or stiff.

### Step 1.4: Camera

```text
Add the Phantom Camera addon (latest release that supports 4.7). Create the wide
wilds and tight town presets from SPEC/godot4_technical_plan.md section 5, and
blend between them when I walk through a test doorway.
```

**You check:** the blend doesn’t jerk or clip through walls.

### Step 1.5: 2.5D sprite

```text
Make a reusable 8-direction Y-billboard character scene with normal-map support
and a shadow proxy, as in SPEC/godot4_technical_plan.md section 3. Generate
numbered placeholder frames so directions are easy to verify.
```

**You check:** circle the hero; the number always matches the facing.

---

## Phase 2: One minute of fun (`M0`)

### Step 2.1: Hit and be hit

```text
Add light and heavy attacks, HP and Stamina, hitstop, damage numbers and a
training dummy. Use godot/data/combat_stats.json.
```

**You check:** hits feel solid on the dummy.

### Step 2.2: The Basalt Stalker

```text
Read SPEC/act_i_bestiary_and_dungeon_gates.md. Write a one-page enemy behaviour
rule (notice, approach, telegraph, attack, give up and return, max attackers),
then build the Basalt Stalker to it with an ambush leap and a floor warning
shape.
```

**You check:** you can read the warning and dodge it.

### Step 2.3: Defence, targeting and Chrono-Pause

```text
Add block and parry, soft lock-on with target cycling, and a basic Chrono-Pause
(slow to 0.08, queue two actions, costs Chrono-Charge). Source:
SPEC/combat_and_mastery_system.md.
```

**You check:** fight three Stalkers with and without pausing. Both work.

### Step 2.4: Recovery and rescue

```text
Read SPEC/healing_cooking_and_rng_scaling.md. Add the Hearth-Spool (Winds, Draw,
Spool Tension), a hearth that refills it, and the gentle 0 HP rescue card from
SPEC/ui_micro_specs_and_endless_balance.md.
```

**You check:** lose on purpose and see where you wake up.

### Step 2.5: P.I.P.

```text
Add P.I.P. as a following companion with a few original barks and the on-demand
guide line from SPEC/ui_ux_and_pip_guide_spec.md, aimed at a test marker.
```

**You check:** P.I.P. never blocks your view or your path.

### STOP: the fun test

Play for ten minutes, then have one other person play. **If fighting and moving aren’t enjoyable, don’t continue.** Paste:

```text
Here is what felt bad: [your notes]. Suggest up to three small tuning changes,
one at a time, and tell me how to compare before and after.
```

---

## Phase 3: Voxel world

### Step 3.1: Voxel trial

```text
Install Voxel Tools 1.7 (GDExtension) on a new branch. Make a small destructible
terrain with the hero walking on it. Report frame rate, memory, how edits are
saved, and anything that breaks. This is a trial: don't change other systems.
```

**You check:** it runs on your machine. If not, ask for alternatives (such as Godot’s GridMap) before going on.

### Step 3.2: Mine and build

```text
Let me mine blocks and Sun-Ore and place a few block types in build mode, with
undo. Add protected zones (town, gates, puzzle rooms) that can't be changed.
Save and reload my edits.
```

**You check:** build a wall, quit, reopen. It’s still there.

### Step 3.3: Enemies and changed terrain

```text
Test whether Stalkers can reach me after I dig pits and build walls. Propose the
simplest reliable navigation, plus what an enemy does when it can't reach me.
```

**You check:** you can’t win by standing on a pillar.

---

## Phase 4: Core systems

### Step 4.1: Items and bag

```text
Create item data for the slice only, then the field bag with stacking, sorting,
favourite and junk. Sources: SPEC/core_qol_and_controls_spec.md and the tier
ladder in SPEC/act_i_world_rules_and_economy_spine.md. List the items for my
approval first.
```

**You check:** pick up, stack, split and sort.

### Step 4.2: Equipment

```text
Add 8 equipment slots for the slice (6 armor, main hand, off hand), stat totals,
and visible placeholder layers on the hero. Leave jewelry, implants and sockets
out, but don't block adding them later.
```

**You check:** changing gear changes stats and looks.

### Step 4.3: Save and load

```text
Build the save design from Step 0.4: atomic write, rolling backups, autosave
triggers. Add a check that saves, changes gear, simulates a crash mid-write and
confirms nothing is lost or duplicated.
```

**You check:** force-quit during play, then reload.

### Step 4.4: Bram’s forge and cooking

```text
Add Bram's forge (craft the Sun-Pick, free 50% patch, paid full repair) and one
kitchen with "Let It Cool" only. Use prices from
SPEC/act_i_world_rules_and_economy_spine.md.
```

**You check:** go from ore to a crafted pick without help.

---

## Phase 5: The slice (`M2`)

Script source for this phase: `SPEC/story_bible_act_i_screenplay_package_adc29fc3.md`.

### Step 5.1: Cold open

```text
Build Scene 1: pitch darkness, mine the first Sun-Ore, meet P.I.P. Show me the
beat list before building.
```

**You check:** a new player knows what to do without being told.

### Step 5.2: Geode-Hearth

```text
Grey-box Scene 2: the entry bridge, plaza, forge and Flagon door, with the wide
to tight camera reveal and one Golden Spectacles glint. Protect the whole town
from digging.
```

**You check:** you can find the forge and tavern unaided.

### Step 5.3: Dialogue and the Amber Flagon

```text
Add Dialogue Manager (latest release that supports 4.7) with the three voices,
text speed, log and skip. Put all text in translatable files. Build Scene 3 in
the Amber Flagon using the screenplay lines.
```

**You check:** read every line in game. Flag anything that sounds off.

### Step 5.4: The wilds strip

```text
Build a 1 km strip from town to the G-A gate: FC-1 Glow-Trail, Hobb,
Geode-Beetles, Stalker ambushes and one Way-Lantern with fast travel. Sources:
SPEC/act_i_frontier_towns_camps_and_holds.md. Something interesting every
30-60 seconds.
```

**You check:** walk it once and note any dull stretch.

### Step 5.5: G-A, floor 1

```text
Build the Basalt Maw gate and one generated floor from a few hand-made rooms,
with a seed I can re-enter to reproduce a layout. Add one chest with an
unidentified item and Way-Knot recall.
```

**You check:** enter five times. No dead ends or unreachable rooms.

### Step 5.6: Snag-Jaw

```text
Build Snag-Jaw with the placement from Step 0.5: steam-whistle warning, gravel
burst, stagger bar and reward. Source:
SPEC/act_i_living_dialogue_and_enemy_lore.md.
```

**You check:** you lose once, learn something, then win.

---

## Phase 6: Finish the slice

### Step 6.1: Menus and comfort

```text
Add title, pause and options screens with rebinding, volume, text size, captions,
screen shake and Story Warmth. Controller prompts must match the device in use.
Smallest text at least 12 px at 1280x800.
```

**You check:** do everything with only a controller.

### Step 6.2: Full run

```text
Write a checklist that walks the slice from new game to Snag-Jaw. I will play it
and report. Then fix bugs one at a time, worst first.
```

**You check:** one clean run from start to finish.

### Step 6.3: Playtest build

```text
Make a Windows export and a one-page feedback form. Start an asset list in
godot/assets/CREDITS.md that records source, licence and whether AI generated it.
```

**You check:** five people who haven’t read your docs play it. Watch, don’t help.

---

## After the slice

```text
Read BUILD_PROGRESS.md and these playtest notes: [notes]. Draft the next build
guide in the same format for Act I alpha. Propose what to cut before what to add.
```

## Fix prompts

**Something is broken**

```text
This step's check failed. What I did: [ ]. What I expected: [ ]. What happened:
[ ]. Error text: [paste]. Find the cause and explain it before changing anything.
```

**It works but isn’t what you wanted**

```text
It runs, but [describe]. Change only that. Tell me which values I can tweak
myself and where they are.
```

**Gemini has gone in circles**

```text
Stop. Write in BUILD_PROGRESS.md what you tried, what you know and what is still
unknown. Don't change any code.
```

Then start a new conversation with the Session opener.
