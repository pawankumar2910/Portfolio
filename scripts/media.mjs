// Web encodes for the reels: a 720p file, a 480p file for slow connections and a poster frame.
//   node scripts/media.mjs <source.mp4> <name> [<source.mp4> <name> ...]
// writes public/media/reels/<name>-720.mp4, <name>-480.mp4 and <name>.jpg; then add the reel to REELS in src/data.js
import { spawnSync } from 'node:child_process';
import { statSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import ffmpeg from 'ffmpeg-static';

const OUT = 'public/media/reels';
mkdirSync(OUT, { recursive: true });
const run = (args) => {
  const r = spawnSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-y', ...args], { stdio: 'inherit' });
  if (r.status !== 0) throw new Error('ffmpeg failed: ' + args.join(' '));
};
const mb = (f) => (statSync(f).size / 1048576).toFixed(1) + ' MB';
// vertical reels; a landscape source would need its own scale
const enc = (src, out, w, h, crf, max, ab, profile) => run(['-i', src,
  '-vf', `scale=${w}:${h}:flags=lanczos,fps=30,format=yuv420p`, '-c:v', 'libx264', '-preset', 'slow', '-profile:v', profile,
  '-crf', String(crf), '-maxrate', max, '-bufsize', String(parseInt(max) * 2) + 'k', '-g', '60',
  '-c:a', 'aac', '-b:a', ab, '-ac', '2', '-movflags', '+faststart', '-map_metadata', '-1', out]);

const args = process.argv.slice(2);
if (!args.length || args.length % 2) throw new Error('usage: node scripts/media.mjs <source.mp4> <name> ...');
for (let i = 0; i < args.length; i += 2) {
  const [src, name] = [args[i], args[i + 1]];
  const hd = join(OUT, `${name}-720.mp4`), sd = join(OUT, `${name}-480.mp4`), jpg = join(OUT, `${name}.jpg`);
  enc(src, hd, 720, 1280, 25, '1500k', '96k', 'high');
  enc(src, sd, 480, 854, 28, '600k', '64k', 'main');
  run(['-ss', '1', '-i', src, '-frames:v', '1', '-vf', 'scale=540:960:flags=lanczos', '-q:v', '4', jpg]);
  console.log(name, '720p', mb(hd), '· 480p', mb(sd), '· poster', mb(jpg));
}
