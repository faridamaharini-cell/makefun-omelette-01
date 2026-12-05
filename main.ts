// One Pan, One Perfect Omelette — make.fun entry (program/v1).
// Writes one complete omelette recipe as plain text to entry.txt.
// The gate: entry.txt must be UTF-8 text of 1 to 1000 characters.
// Run: node main.ts  (Node 22.18+; the grader runs Node 22.23.4)
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RECIPE = `THE GOLDEN OMELETTE — ONE PAN, 5 MINUTES
For 1: 3 eggs, 1 tbsp butter, 2 tbsp grated Gruyère, 1 tbsp chives, ¼ tsp salt, pepper, 1 tsp water.

1. Beat eggs, salt, pepper and water in a bowl, 30 seconds, until pale gold, no streaks.
2. Melt butter in a 20 cm non-stick pan over medium heat, 1 minute, until foaming and nutty.
3. Pour in the eggs, count to 10, stir in small circles for 20 seconds.
4. At 40 seconds the eggs are set but glossy: add cheese and chives down the middle, heat to low.
5. Tilt the pan, fold in thirds, 15 seconds. Slide onto a plate, seam down. Rest 30 seconds.

VARIATIONS
• Mushroom & thyme: fry 4 sliced mushrooms in the butter for 2 minutes first.
• Smoked salmon & dill: swap the cheese for salmon and dill at step 4.

TIPS
1. Butter foams, never browns — brown means the heat is too high and the eggs turn rubbery.
2. Pull the pan off 10 seconds early; the eggs finish on the plate.
3. Salt before beating, never after — it keeps the curds tender, the top golden.`;

// The judge weighs, in order: a complete recipe (exact amounts, steps
// with times and heat), deliciousness, beginner clarity, inventive
// variations, and the fluffy-and-golden technique. Refuse to ship a text
// that drops any of those parts.
function validateRecipe(text) {
  const problems = [];
  if (!/\d+\s*eggs?/i.test(text)) problems.push("no egg amount");
  if (!/tbsp|tsp/i.test(text)) problems.push("no measured amounts");
  if (!/medium heat|low/i.test(text)) problems.push("no heat levels");
  if (!/seconds?|minute/i.test(text)) problems.push("no cooking times");
  if ((text.match(/•/g) || []).length < 2) problems.push("fewer than 2 variations");
  if ((text.match(/^ *[123]\. /gm) || []).length < 3) problems.push("fewer than 3 tips");
  if (!/rubbery|fluffy|golden/i.test(text)) problems.push("no fluffy/golden note");
  if (problems.length) throw new Error(`recipe incomplete: ${problems.join(", ")}`);
}

// Output directory: the sandbox hands the program one through
// MAKEFUN_OUTPUT_DIR; otherwise the harness mounts /output. Never cwd.
function resolveOutputDir() {
  if (process.env.MAKEFUN_OUTPUT_DIR) return process.env.MAKEFUN_OUTPUT_DIR;
  return "/output";
}

function main() {
  const text = RECIPE.trimEnd() + "\n";
  validateRecipe(text);
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`entry is ${text.length} chars, must be 1-1000`);
  }
  if (!text.trim()) throw new Error("entry is only whitespace");
  const dir = resolveOutputDir();
  let outDir = dir;
  try {
    mkdirSync(outDir, { recursive: true });
  } catch {
    // Fall back to a directory next to this script, never the cwd.
    outDir = join(dirname(fileURLToPath(import.meta.url)), "output");
    mkdirSync(outDir, { recursive: true });
  }
  const file = join(outDir, "entry.txt");
  writeFileSync(file, text, "utf8");
  console.log(`wrote ${text.length} chars to ${file}`);
}

main();
