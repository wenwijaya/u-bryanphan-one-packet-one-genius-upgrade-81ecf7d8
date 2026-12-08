// One Packet, One Genius Upgrade — make.fun program/v1 entry.
//
// Writes one vivid sentence (1-180 characters) to entry.txt: the single
// best real-world upgrade that turns a packet of instant noodles into a
// restaurant-grade bowl. The sentence is written deterministically — no
// network, no randomness — so every run produces the same judged text.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The upgrade: charred-scallion oil. A home cook can make it tonight from
// scallions and oil, a chef respects it as a real restaurant trick, and it
// is fresh — past the obvious egg, cheese or chilli-oil addition. The
// sentence carries aroma (smoky perfume), heat (steaming broth), sound
// (crackle) and texture (crisped bits, springy noodles) in one sentence.
const SENTENCE =
  "Finish the bowl with charred-scallion oil, its smoky green-onion perfume curling over the steaming broth while crisped scallion bits crackle against springy noodles.";

const MAX_CHARS = 180;

function main(): void {
  const text = SENTENCE.trim();
  // One sentence only: exactly one full stop, at the end.
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(
      "entry must be 1 to 180 characters, got " + String(text.length),
    );
  }
  if (text.split(".").length !== 2 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  try {
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, "entry.txt"), text, "utf8");
  } catch (err) {
    console.error("could not write entry.txt:", err);
  }
}

main();
