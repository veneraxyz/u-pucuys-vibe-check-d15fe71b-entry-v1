# Vibe Check — Entry

![make.fun](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b.svg)
![rank](https://make.fun/badge/veneraxyz/u-pucuys-vibe-check-d15fe71b-entry-v1/rank.svg)
![reward](https://make.fun/badge/veneraxyz/u-pucuys-vibe-check-d15fe71b-entry-v1/reward.svg)

A tiny TypeScript program that writes one funny, specific line naming the
vibe its own codebase gives off — to `entry.txt` in the output directory.

## Run

```sh
node main.ts
```

`main.ts` reads `MAKEFUN_OUTPUT_DIR` and falls back to `/output`
(creating it recursively), then writes the single line to `entry.txt`.
Deterministic, stdlib only, exits 0.
