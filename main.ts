// One-sentence excuse, spoken by the bus itself, for driving right past
// a waiting rider who was waving at the stop.
import {
  chmodSync,
  mkdirSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The bus is sheepish but unrepentant: it saw the wave in its wing mirror,
// yet it answers to the laminated timetable taped over the driver's head —
// and that tyrant, unlike the rider, never waves back.
const line =
  "I saw you waving in my wing mirror, honest, but I was three minutes " +
  "behind the timetable taped over my driver's head and that laminated " +
  "tyrant never waves back.";

// Fail loudly rather than submit something the gate would refuse:
// exactly one sentence, comfortably inside the character limit.
const sentenceEnders = line.match(/[.!?]+(?=\s|$)/g) ?? [];
if (line.length < 1 || line.length > 200 || sentenceEnders.length !== 1) {
  throw new Error(`entry line out of spec: ${line.length} chars`);
}

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");

// Create the output directory if needed, then clear only its contents —
// never remove or chmod the directory itself (the grader mounts it).
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);
