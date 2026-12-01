// One Pack, One Seriously Upgraded Bowl — v2
// Miso-butter corn ramen: one single pack of instant noodles, upgraded with
// miso depth, melting butter, sweetcorn, jammy egg and a squeeze of lime.
// Writes the recipe to /output/entry.txt (gate: 1-1000 UTF-8 characters).
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `Miso-butter corn ramen — one pack instant noodles, 500 ml water.

Broth: 1 tbsp miso, 15 g butter, 1 tsp soy sauce, 1/2 tsp sugar. Protein: 80 g frozen prawns. Veg: 60 g sweetcorn, 30 g spinach, 2 spring onions. Egg: 1. Toppings: 1 tsp sesame seeds, 1 tsp chilli oil, 1 lime wedge.

1. Boil water on high. Add egg, boil 6 1/2 min, cool in cold water, peel.
2. Medium heat: stir in sachet, miso, soy, sugar until dissolved.
3. Add noodles, cook 2 min, stirring to loosen.
4. Add prawns and corn, cook 1 min until pink.
5. Off the heat, stir in butter until melted, then spinach, 30 sec.
6. Bowl up: noodles, broth, halved egg, spring onions, sesame, chilli oil, lime.

Variations: (1) Swap prawns for 100 g cubed tofu, 4 sliced mushrooms. (2) Fiery: add 1 tsp gochujang.

Tips: (1) Cook noodles 30 sec under packet time; they finish in the broth, stay springy. (2) Butter off the heat, so it melts in instead of splitting. (3) Lime last: acid cuts the butter and miso, so the bowl is rich, not heavy.`;

const chars = [...recipe].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry is ${chars} characters, must be 1-1000`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`wrote /output/entry.txt (${chars} chars)`);
