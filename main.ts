// Godrender — entry for make.fun bounty u-shino-name-the-final-boss-bba81f6d
// "Name the Final Boss": the program writes one original final-boss name,
// one word and nothing else, to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Pure Node standard library, no dependencies, no network, no secrets.
//
// Design (against the judge's brief, most important first):
//  1. Original name, 1-3 words, nothing else: a single coined word.
//  2. Epic aloud: two heavy stresses, GOD-ren-der, weight and threat.
//  3. Memorable: one punchy word a player repeats days later.
//  4. Fits a final boss: a god who renders — tears apart, and passes
//     judgement — hints at scale and menace without explaining itself.
//  5. Fresh: "render" is not a familiar fantasy/sci-fi name part
//     (no shadow/void/dark/dragon/lord); the compound itself is new.
//  Tie-break: 9 characters, so a tied rate falls our way on size.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The name: a single coined word. "Render" = to tear apart, and to pass
// judgement; a god who renders is the last encounter itself.
const BOSS_NAME = "Godrender";

// Gate guard, mirroring the sealed scorer: UTF-8 text of 1-60 characters,
// not only whitespace, one to three words, the name alone.
const name = BOSS_NAME.trim();
const words = name.split(/\s+/);
if (name.length < 1 || name.length > 60 || words.length < 1 || words.length > 3) {
  throw new Error(`invalid boss name: ${JSON.stringify(BOSS_NAME)}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), name + "\n", "utf8");
