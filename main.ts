import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Sweet Life, Kitchen Batch (49 g, inspired by La Vie Est Belle's notes)
Cosmetic-grade fragrance oils only; if a supplier IFRA limit is lower, reduce that oil and make up the difference with alcohol.
Top: blackcurrant 0.6 g, pear 0.8 g. Heart: iris 0.7 g, jasmine 0.9 g, orange blossom 0.7 g. Base: praline accord 1.2 g, vanilla 1.0 g, patchouli 0.4 g, tonka bean 0.7 g. Perfumer's alcohol 42.0 g.
1) Weigh base oils into a clean amber bottle, then heart, then top; swirl 30 seconds. 2) Add alcohol, cap, shake gently 1 minute. 3) Macerate 14 days in a dark cupboard, shaking daily; rest 48 hours. Warm praline-vanilla-tonka, lifted by pear-blackcurrant, softened by iris-jasmine.
Patch test inside the elbow for 24 hours; do not wear if redness or itching appears. Keep from eyes and flames.`;

if (entry.length > 800) throw new Error(`entry is ${entry.length} characters, over the 800 cap`);

const dir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, entry + "\n", "utf8");
console.log(entry);
