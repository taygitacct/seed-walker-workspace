# CLAUDE.md

@AGENTS.md

## Claude Code Quick Notes
* Treat `AGENTS.md` as the single source of truth — do not duplicate or diverge rules here.
* Before editing any canon lore, keybind, or mechanic across multiple files, read `CANON_GLOSSARY.md` and `MAINTAINERS.md`.
* Whenever editing files in `novel/`, mirror the exact byte-identical copy into `public/assets/novel/` and confirm with `diff -rq novel public/assets/novel`.
* Run `npm run lint`, `npm run build`, and `npm test` after code, data, or doc-registry changes (all 19 checks should pass).
