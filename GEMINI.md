# GEMINI.md

> **Read [`AGENTS.md`](AGENTS.md) first.** It is the universal source of truth for *Project: Seed-Walker*.

## Gemini CLI / AI Studio Quick Notes
* Follow all hard invariants in `AGENTS.md` (`Geode-Hearth` never `Geode-Haven`, `/novel/` ↔ `/public/assets/novel/` byte-identical mirror, canonical keybinds `Q/R/F/V/E/G/L`, `16+11` slots, separated `HP/MP/ST/CHR`).
* Use `CANON_GLOSSARY.md` for fast canon verification and `ARCHITECTURE.md` before proposing any file moves or Godot 4 scaffolding (`godot/`).
* Run `npm run lint`, `npm run build`, and `npx tsx --test --test-name-pattern="all workspace documents" src/lib/workspaceLogic.test.ts` after modifying `src/` or `src/data/documents.ts`.
* Never rename `metadata.json` or commit secrets.
