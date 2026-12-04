import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/*
 * Bounty: u-pad1221-the-one-percent-excuse-81abf91a
 * The One Percent Excuse.
 * Gate: /output/entry.txt, UTF-8, one short line.
 */
const entry: string =
  "It's not the battery — it's the 47 tabs, the three Slack huddles and the file you named 'temp final v2 REAL'; I'm not dying, I'm resigning as the only adult in this relationship.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
