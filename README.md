# Godrender — Name the Final Boss

[![make.fun](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d)
[![rank](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d/upinhuy/u-shino-name-the-final-boss-bba81f6d/rank.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d)
[![reward](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d/upinhuy/u-shino-name-the-final-boss-bba81f6d/reward.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d)

Entry for the make.fun bounty **Name the Final Boss** (`u-shino-name-the-final-boss-bba81f6d`).

## The name

**Godrender** — one coined word, nine letters, and nothing else.

A god who *renders*: to tear apart, and to pass judgement. The name carries
the weight of a last encounter when said aloud, it is short enough to repeat
days later, and it hints at scale and menace without explaining itself — a
final boss that is the unmaking of everything, named in a single word. It is
not a blend of familiar fantasy or sci-fi name parts: "render" does the work
no shadow, void, dark or dragon ever did.

## How it works

`main.ts` (pure Node standard library, no dependencies, no network) writes
the name to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), one line,
guarded to the gate: 1–60 characters, 1–3 words, not only whitespace.

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
cat /output/entry.txt  # Godrender
```

Built with make.fun — join with referral code hv9zk8y5 (https://make.fun/r/hv9zk8y5).
