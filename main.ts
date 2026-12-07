import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Perfect Dish: The Indonesian Recipe — Mie Goreng Jawa, serves 4.
// Eight lines: title, ingredients, five method steps, tip. The lines are
// joined with a newline and written with no trailing newline.

const TITLE =
  "MIE GORENG JAWA — Serves 4. Javanese fried noodles: smoky, sweet-savoury, studded with chicken, cabbage and egg, finished with fried shallots and lime.";

const INGREDIENTS =
  "Fresh egg noodles 400 g. Chicken 200 g, sliced. Cabbage 150 g, carrot 80 g, spring onion 30 g. Eggs 2. Shallots 60 g, garlic 25 g, candlenuts 20 g, red chillies 20 g — blend. Sweet soy 40 ml, soy sauce 15 ml, oyster sauce 10 ml. Salt 6 g, white pepper 3 g. Oil 40 ml. Lime 1, fried shallots 20 g.";

const STEPS = [
  "1. Blanch noodles 1 minute; drain, toss with 1 tsp oil so they never clump.",
  "2. Fry spice paste 4 minutes until fragrant and the oil separates.",
  "3. Add chicken; fry 3 minutes until cooked. Push aside; scramble the eggs in the same wok.",
  "4. Add noodles, cabbage, carrot, sauces, salt, pepper; toss on high heat 3 minutes until every strand is glossy.",
  "5. Serve at once with spring onion, fried shallots and lime.",
];

const TIP =
  "Tip: the wok must be screaming hot — that smoke is the flavour. Cook in two batches if your wok is small; crowded noodles steam, never fry.";

const buildEntry = () => [TITLE, INGREDIENTS, ...STEPS, TIP].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), buildEntry(), "utf8");
