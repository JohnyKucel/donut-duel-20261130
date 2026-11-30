import { writeFileSync, mkdirSync } from "node:fs";

const recipe = `THE 1 KG HIGH-PROTEIN DONUT (makes ~24)

DOUGH
1 kg high-protein flour, 10 g instant yeast, 130 g sugar, 12 g salt, 2 large eggs (~100 g), 475 ml warm milk, 90 g soft butter.

Mix flour, yeast, sugar and salt. Add eggs and warm milk; knead 8 minutes until smooth, then knead in the butter until it passes the windowpane test (stretches thin without tearing). Cover and proof 45-60 minutes until doubled.

Shape into rings and proof 30-45 minutes until puffy; a gentle poke should spring back slowly. Fry in oil at 175 C, 60-90 seconds per side, until deep golden. Drain on a wire rack.

TOPPINGS
1) Classic sugar glaze: whisk 200 g icing sugar with 3 tbsp milk and vanilla; dip warm donuts.
2) Chocolate ganache: pour 120 ml hot cream over 150 g dark chocolate, stir glossy, dip.

ANTI-FAIL TIPS
Keep oil steady at 175 C: too cool and donuts soak up grease, too hot and they stay raw inside. Never over-proof or they collapse in the oil. Always drain on a rack, never paper, so they stay soft.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe);
console.log(`Wrote /output/entry.txt (${recipe.length} characters)`);
