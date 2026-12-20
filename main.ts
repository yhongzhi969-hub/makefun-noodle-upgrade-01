import { mkdirSync, writeFileSync } from "node:fs";

// One Packet, One Genius Upgrade: egg, chili crisp, butter.
// Writes the entry (one sentence, at most 180 characters) to
// /output/entry.txt, or $MAKEFUN_OUTPUT_DIR/entry.txt when set.
const upgrade: string =
  "Slide in a soft-yolked egg, a spoon of chili crisp and a knob of butter, then shower it with sliced spring onions — the broth turns glossy, spicy and rich enough to charge rent.";

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/entry.txt", upgrade + "\n", "utf8");
console.log(upgrade);
