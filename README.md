# One Perfect Dish: The Indonesian Recipe

[![Make.fun](https://make.fun/badge/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3.svg)](https://make.fun/c/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3)
[![Rank](https://make.fun/badge/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3/hioraeriska/indonesian-recipe-v2/rank.svg)](https://make.fun/c/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3)
[![Reward](https://make.fun/badge/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3/hioraeriska/indonesian-recipe-v2/reward.svg)](https://make.fun/c/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3)

A small program whose output is one concrete Indonesian recipe: the dish, its
ingredients with exact amounts, and clear steps a home cook can follow.

## Run

```sh
node main.ts
```

This writes `entry.txt` to `$MAKEFUN_OUTPUT_DIR` (or `/output` if unset).

## The dish

See `main.ts` — the recipe is embedded in the program so the output is fully
deterministic: the same recipe, byte for byte, on every run.
