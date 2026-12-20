// Web encodes for the reels: 720p, 480p, 270p and a WebP poster frame.
//   node scripts/media.mjs <source.mp4> <name> [<source.mp4> <name> ...]
// Add the reel to REELS in src/data.js after encoding.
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
const enc = (src, out, w, h, crf, max, ab, profile, fps = 30) => run(['-i', src,
  '-map', '0:v:0', '-map', '0:a:0?',
  '-vf', `fps=${fps},scale=${w}:${h}:flags=lanczos,setsar=1,format=yuv420p`, '-c:v', 'libx264', '-preset', 'medium', '-profile:v', profile,
  '-crf', String(crf), '-maxrate', max, '-bufsize', String(parseInt(max) * 2) + 'k', '-g', String(fps * 2),
  '-c:a', 'aac', '-b:a', ab, ...(w === 270 ? ['-ac', '1', '-ar', '32000'] : ['-ac', '2']),
  '-movflags', '+faststart', '-map_metadata', '-1', out]);

const args = process.argv.slice(2);
if (!args.length || args.length % 2) throw new Error('usage: node scripts/media.mjs <source.mp4> <name> ...');
for (let i = 0; i < args.length; i += 2) {
  const [src, name] = [args[i], args[i + 1]];
  const hd = join(OUT, `${name}-720.mp4`), sd = join(OUT, `${name}-480.mp4`);
  const lite = join(OUT, `${name}-270.mp4`), poster = join(OUT, `${name}.webp`);
  enc(src, hd, 720, 1280, 24, '1450k', '96k', 'high');
  enc(src, sd, 480, 854, 28, '395k', '64k', 'main');
  enc(src, lite, 270, 480, 28, '175k', '40k', 'main', 20);
  run(['-ss', '1', '-i', src, '-frames:v', '1', '-vf', 'scale=432:768:flags=lanczos', '-c:v', 'libwebp', '-quality', '68', poster]);
  console.log(name, '720p', mb(hd), '· 480p', mb(sd), '· 270p', mb(lite), '· poster', mb(poster));
}
