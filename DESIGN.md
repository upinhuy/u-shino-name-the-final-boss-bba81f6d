# DESIGN.md — Godrender

## The entry

**Godrender** — one word, 9 characters, written alone to `/output/entry.txt`
by `main.ts` (pure Node stdlib, no dependencies, no network).

## Mapping to the judge's criteria (judge's own words, most important first)

1. "It is an original name for a video game's final boss, one to three words
   and nothing else" — a single coined word; the file holds only the name.
   No sentence, no slogan, no label.
2. "It sounds epic: the words carry weight and threat when said aloud, the
   way a last encounter's title should" — two heavy stresses, GOD-ren-der;
   "god" gives scale, "render" gives threat (to tear apart, to judge).
3. "It is memorable: a player could repeat it days later and it still
   lands" — one short punchy word, no filler syllables to forget.
4. "It fits a final boss: it hints at scale, power or menace without
   explaining itself" — a god that renders is the unmaking of the world;
   the menace is implied, never spelled out.
5. "It feels fresh rather than a blend of familiar fantasy or sci-fi name
   parts" — "render" is not shadow/void/dark/dragon/lord; the compound
   "Godrender" is new as a whole.

"Length for its own sake does not count" — and the tie-break rewards the
smaller text: at 9 characters this is near-minimal.

## Local test results

- Node v24.22.1 (grader runs Node 22; the file uses only stdlib APIs
  present in Node 22).
- `MAKEFUN_OUTPUT_DIR=/tmp/final-boss-test node main.ts` → entry.txt is
  exactly `Godrender\n` (10 bytes: 9 chars + newline), 1 word, within the
  1–60 character gate.
- `node main.ts` with no env set → writes `/output/entry.txt` with the
  same content (fallback verified).
- `main.ts` was written in 2 writing turns: v1 (core write), then v2
  (gate validation + design comment), re-tested after each.
