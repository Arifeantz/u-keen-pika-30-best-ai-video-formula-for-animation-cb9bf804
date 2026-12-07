// Best AI Video Formula for Animation — Lock Character, Sound & Quality.
// A Node 22 program that writes the formula to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt).
//
// LOCK-3: 9 steps, 3 locks, 3 scenes. The formula another creator can
// rerun tomorrow and get the same Milo, the same sound, the same look.
//   Lock 1 — character: one sheet + one seed + one reference image.
//   Lock 2 — sound: one cloned voice per character + one fixed mix.
//   Lock 3 — quality: one style, one resolution, one motion recipe.
// Applied scene by scene to "Milo the Orange Cat and the Rain Lantern".
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const formula =
  "LOCK-3 FORMULA: 9 steps, 3 locks, 3 scenes. 1) Character sheet first: 'Milo, small orange tabby, big green eyes, blue knitted scarf' + 3 stills, Midjourney --cref <url> --cw 100 --seed 4242. 2) Prompt template: '[LOCK] + [action] + [place, light] + Pixar-style 3D, 9:16, 24fps, soft warm light, --ar 9:16 --seed 4242 --neg blurry, extra limbs, changed scarf'. 3) Still per scene in Midjourney, then Kling 1.6 image-to-video, motion brush 0.3 on Milo, push-in 5%. 4) Sound: ElevenLabs voice 'Warm Milo' cloned once, meow -18dB, rain loop -24dB, piano 72bpm -20dB, same mix in CapCut. 5) QC gate: frame 1 vs sheet — eyes, scarf, seed must match or regenerate. SCENES: S1 Milo walks alone in gentle rain, lantern unlit. S2 lantern ignites warm gold, rain turns to sparkles, piano swells +3dB. S3 Milo shares the light with friends under one big umbrella, one warm meow, hold 2s. HANDOFF: carry last frame as next scene's first frame, same seed, sheet, voice and mix — rerun tomorrow, same Milo.";

// The sealed gate: UTF-8 text of 1-1000 characters, not only whitespace.
// Fail loudly before writing anything.
if (formula !== formula.trim() || formula.includes("  ")) {
  throw new Error("formula must not carry stray whitespace");
}
if (!formula.trim()) {
  throw new Error("formula must not be only whitespace");
}
const charCount = [...formula].length;
if (charCount < 1 || charCount > 1000) {
  throw new Error(`formula must be 1-1000 characters, got ${charCount}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, formula, "utf8");

// Verify what actually landed on disk, not just what we intended to write.
const written = readFileSync(outputPath, "utf8");
if (written !== formula) {
  throw new Error(`wrote ${outputPath} but its contents differ from the formula`);
}

const byteCount = Buffer.byteLength(formula, "utf8");
console.log(`wrote ${outputPath}: ${charCount} chars, ${byteCount} bytes`);
console.log(formula);
