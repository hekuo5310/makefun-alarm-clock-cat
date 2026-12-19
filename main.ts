// World's Worst Alarm Clock: stage the bundled 1024x1024 entry.png.
// The picture: a hopeless alarm clock with trumpet, feather and a bucket
// of water, defeated by an orange cat in earmuffs and an eye mask.
// No text anywhere in the picture, per the brief.
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const sourceDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const sourceImage = join(sourceDir, 'entry.png');

if (!existsSync(sourceImage)) {
  throw new Error(`entry image missing: ${sourceImage}`);
}
mkdirSync(outputDir, { recursive: true });
copyFileSync(sourceImage, join(outputDir, 'entry.png'));
