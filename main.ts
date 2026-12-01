import { mkdirSync, writeFileSync } from "node:fs";

function resolveOutDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function writeEntry(dir: string, text: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/entry.txt`, text, "utf8");
}

const pizzaPitch =
  "One kilo of pizza, 120 grams of protein, and not a single compromise. The base is 300g flour kneaded with 300g Greek yogurt — no yeast, no rising, just a soft dough that crisps at the edges. On top: 150g shredded chicken, 120g mozzarella that bubbles and browns, tomato sauce, garlic and oregano. Twenty minutes at 220°C in an ordinary home oven and the whole kilo lands golden and molten on the table. It eats like a Friday-night takeaway and counts like a meal-prep win — bake it tonight, and the last slice will start an argument.";

const outDir = resolveOutDir();
writeEntry(outDir, pizzaPitch);
