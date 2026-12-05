import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

// The entry must stay within the gate of 1 to 120 characters.
const ENTRY =
  "Sorry I'm late — the escalator was going the wrong way and I didn't want to be rude.";

const outputPath = process.env.MAKEFUN_ENTRY_OUT ?? "/output/entry.txt";

await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, ENTRY, "utf8");
