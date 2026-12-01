// Peanut-lime tofu noodles - one pack, seriously upgraded.
// Async entrypoint: validates the recipe, then writes entry.txt.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const RECIPE_TEXT = `PEANUT-LIME TOFU NOODLES - one pack, upgraded.
Broth boost: 2 tbsp peanut butter + 1 tbsp soy sauce + 1 tsp sriracha + juice of 1/2 lime, whisked in.
Protein: 150 g firm tofu, pan-fried.
Vegetables: 60 g carrot + 40 g edamame + 30 g spring onion.
Egg: 1 egg, soft-boiled.
Toppings: 2 tbsp crispy shallots + 1 tsp sesame + 1 tbsp peanuts.
1. Fry tofu in 1 tbsp oil, 3 min per side until golden.
2. Boil 500 ml water; add noodles; cook 2 min, loosening them.
3. Whisk peanut butter, soy, sriracha and lime into the broth; cook 1 min.
4. Add carrot and edamame; cook 1 min more, then take off the heat.
5. Meanwhile boil the egg 6 min, chill, peel, halve.
6. Serve: noodles, broth, tofu, veg, egg, spring onion, shallots, sesame, peanuts.
Variations: (1) swap tofu for 150 g tempeh, fried the same way; (2) add 1 tbsp chilli crisp.
Anti-soggy tips: (1) cook noodles 1 min under packet time; (2) fry tofu separately so it stays crisp; (3) serve at once, never let noodles soak.`;

// Small helper: the gate is 1-1000 characters of non-blank UTF-8 text.
function gateOk(text: string): boolean {
  const n = [...text].length;
  return n >= 1 && n <= 1000 && text.trim().length > 0;
}

async function main(): Promise<void> {
  if (!gateOk(RECIPE_TEXT)) {
    throw new Error(`recipe fails the gate at ${[...RECIPE_TEXT].length} chars`);
  }
  const outPath = join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.txt");
  await mkdir(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", { recursive: true });
  await writeFile(outPath, RECIPE_TEXT, "utf8");
  const checkBack = await readFile(outPath, "utf8");
  if (checkBack !== RECIPE_TEXT) {
    throw new Error("entry.txt round-trip failed");
  }
  console.log(`entry.txt ready: ${[...checkBack].length} characters`);
}

await main();
