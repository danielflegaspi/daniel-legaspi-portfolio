/**
 * Extract a JPEG frame sequence from a clip for scroll-scrubbed canvas
 * playback, and write a manifest.json alongside the frames.
 *
 * Usage: node scripts/extract-frames.mjs [input.mp4] [sequence-name]
 * Output: public/frames/<sequence-name>/frame_XXXX.jpg + manifest.json
 * Defaults: source-video/orbit.mp4 -> public/frames/orbit
 *
 * Source clips live outside public/ (source-video/, gitignored-scale
 * asset, not deployed) since only the extracted frame sequences are
 * ever loaded by the site; shipping the raw mp4s too would silently
 * add ~17MB of unused, publicly-downloadable video to every deploy.
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync, readdirSync, writeFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import ffmpeg from "ffmpeg-static";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const input = resolve(root, process.argv[2] ?? "source-video/orbit.mp4");
const name = process.argv[3] ?? "orbit";
const outDir = resolve(root, "public/frames", name);

if (!existsSync(input)) {
  console.error(`Input not found: ${input}`);
  process.exit(1);
}

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

// 20 fps from an 8s clip = ~160 frames; 1280w JPEG q4 keeps a whole
// sequence around 3-10 MB, sharp enough for a full-viewport canvas.
execFileSync(
  ffmpeg,
  [
    "-i", input,
    "-vf", "fps=20,scale=1280:-2",
    "-q:v", "4",
    resolve(outDir, "frame_%04d.jpg"),
  ],
  { stdio: "inherit" }
);

const count = readdirSync(outDir).filter((f) => f.endsWith(".jpg")).length;
writeFileSync(resolve(outDir, "manifest.json"), JSON.stringify({ count }));
console.log(`Extracted ${count} frames to public/frames/${name}`);
