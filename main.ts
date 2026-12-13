import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Cold-Macerated Coco Mademoiselle Copycat (30 ml)
You need: amber spray bottle, pipettes, 30 ml perfumer's alcohol, fragrance oils below.
1. Base first: patchouli 6 drops, vetiver 3, vanilla 5, white musk 8.
2. Heart next: May rose 7 drops, jasmine 6, lychee 4.
3. Top last: Sicilian orange 8 drops, bergamot 6. My twist: 1 extra lychee drop inside the cap only, for a fresh first sniff without changing the blend.
4. Add the 30 ml alcohol, cap, shake 10 seconds.
5. Cold-macerate 14 days in a cool, dark cupboard; shake 10 seconds daily.
6. Day 14: spray a test strip, wait 30 minutes. Expect a bright citrus opening, powdery rose heart, then a warm musky drydown.
Patch test on your inner elbow for 24 hours first; stop if it irritates. Keep from eyes and flame.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote /output/entry.txt (${entry.length} characters)`);
