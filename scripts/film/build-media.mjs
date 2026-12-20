// Reproducible builder for Clove's original orbital media assets:
//   public/media/flight.{mp4,av1.mp4,webp}
//   public/media/flight-portrait.{mp4,av1.mp4}
//   public/media/grasp.{mp4,av1.mp4,webp}
// Usage: node scripts/film/build-media.mjs [scratch-dir]
import { createServer } from 'node:http';
import { execFileSync } from 'node:child_process';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = fileURLToPath(new URL('../../', import.meta.url));
const mediaDir = join(root, 'public', 'media');
const workDir = process.argv[2] ?? join(root, '.tmp-film');
const FPS = 24;

const types = { '.html': 'text/html', '.mjs': 'text/javascript', '.js': 'text/javascript', '.json': 'application/json' };
const server = createServer(async (req, res) => {
  try {
    const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^[\\/]+/, '');
    const body = await readFile(join(root, path));
    res.writeHead(200, { 'content-type': types[extname(path)] ?? 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address();

function ff(args, label) {
  console.log(`[ffmpeg] ${label}`);
  execFileSync('ffmpeg', ['-y', '-v', 'warning', ...args], { stdio: 'inherit' });
}

async function renderShots(browser, w, h, jobs) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  page.on('pageerror', (e) => console.error('[pageerror]', e.message));
  await page.goto(`http://127.0.0.1:${port}/scripts/film/film.html?w=${w}&h=${h}`);
  await page.waitForFunction('globalThis.filmReady === true', null, { timeout: 60000 });

  for (const { shot, from, to, dir } of jobs) {
    await mkdir(dir, { recursive: true });
    const count = Math.round((to - from) * FPS);
    const t0 = Date.now();
    for (let i = 0; i < count; i++) {
      const u = from + i / FPS;
      await page.evaluate(([name, sec]) => globalThis['renderFilmFrame'](name, sec), [shot, u]);
      const dataUrl = await page.evaluate(() => globalThis['filmDataUrl']('image/jpeg', 0.96));
      await writeFile(join(dir, `f${String(i).padStart(4, '0')}.jpg`), Buffer.from(dataUrl.split(',')[1], 'base64'));
      if (i > 0 && i % 84 === 0) console.log(`  ${shot} (${w}x${h}): ${i}/${count}`);
    }
    console.log(`  ${shot} (${w}x${h}): ${count} frames in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
  }
  await page.close();
}

function encodeMontage(prefix, dirs, outBase, writePoster) {
  const [d0, d1, d2, d3] = dirs;
  // Each input is 7s (168 frames @ 24fps): s0 splits into head [0..1s] and body [1..7s] so the 1s cross-dissolve wraps seamlessly at 24.0s.
  const filter = [
    '[0:v]split=2[s0a][s0b]',
    '[s0a]trim=start=1:duration=6,setpts=PTS-STARTPTS[v0]',
    '[s0b]trim=start=0:duration=1,setpts=PTS-STARTPTS[v0h]',
    '[1:v]setpts=PTS-STARTPTS[v1]',
    '[2:v]setpts=PTS-STARTPTS[v2]',
    '[3:v]setpts=PTS-STARTPTS[v3]',
    '[v0][v1]xfade=transition=fade:duration=1:offset=5[x1]',
    '[x1][v2]xfade=transition=fade:duration=1:offset=11[x2]',
    '[x2][v3]xfade=transition=fade:duration=1:offset=17[x3]',
    '[x3][v0h]xfade=transition=fade:duration=1:offset=23,format=yuv420p[out]',
  ].join(';');

  const inputs = [d0, d1, d2, d3].flatMap((d) => ['-framerate', String(FPS), '-i', join(d, 'f%04d.jpg')]);
  const master = join(workDir, `${prefix}-master.mp4`);

  // Lossless/near-lossless intermediate so AV1 + H.264 encode from the exact same composited frames
  ff([...inputs, '-filter_complex', filter, '-map', '[out]', '-r', String(FPS), '-c:v', 'libx264', '-crf', '12', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-an', master], `${prefix} composite`);

  // H.264 delivery
  ff(['-i', master, '-c:v', 'libx264', '-profile:v', 'high', '-crf', '21', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', `${outBase}.mp4`], `${prefix} H.264`);

  // AV1 delivery (Main 8-bit)
  ff(['-i', master, '-c:v', 'libsvtav1', '-crf', '32', '-preset', '6', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', `${outBase}.av1.mp4`], `${prefix} AV1`);

  if (writePoster) {
    ff(['-i', master, '-vf', 'scale=1280:720', '-frames:v', '1', '-c:v', 'libwebp', '-quality', '84', `${outBase}.webp`], `${prefix} poster WebP`);
  }
}

await mkdir(workDir, { recursive: true });
const browser = await chromium.launch({
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--use-gl=angle'],
});

try {
  // 1. Desktop hero montage: 1440x810
  const landDirs = ['earth', 'arm', 'grasp', 'dawn'].map((s) => join(workDir, 'land', s));
  await renderShots(browser, 1440, 810, [
    { shot: 'earth', from: -1, to: 6, dir: landDirs[0] },
    { shot: 'arm', from: -1, to: 6, dir: landDirs[1] },
    { shot: 'grasp', from: -1, to: 6, dir: landDirs[2] },
    { shot: 'dawn', from: -1, to: 6, dir: landDirs[3] },
  ]);
  encodeMontage('flight', landDirs, join(mediaDir, 'flight'), true);

  // 2. Mobile portrait hero montage: 660x900
  const portDirs = ['earth', 'arm', 'grasp', 'dawn'].map((s) => join(workDir, 'port', s));
  await renderShots(browser, 660, 900, [
    { shot: 'earth', from: -1, to: 6, dir: portDirs[0] },
    { shot: 'arm', from: -1, to: 6, dir: portDirs[1] },
    { shot: 'grasp', from: -1, to: 6, dir: portDirs[2] },
    { shot: 'dawn', from: -1, to: 6, dir: portDirs[3] },
  ]);
  encodeMontage('flight-portrait', portDirs, join(mediaDir, 'flight-portrait'), false);

  // 3. Homepage "For space" panel: 1280x720, 15s single take
  const graspDir = join(workDir, 'panel');
  await renderShots(browser, 1280, 720, [{ shot: 'panel', from: 0, to: 15, dir: graspDir }]);
  const graspIn = ['-framerate', String(FPS), '-i', join(graspDir, 'f%04d.jpg')];
  const graspBase = join(mediaDir, 'grasp');
  ff([...graspIn, '-c:v', 'libx264', '-profile:v', 'high', '-crf', '21', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', `${graspBase}.mp4`], 'grasp H.264');
  ff([...graspIn, '-c:v', 'libsvtav1', '-crf', '32', '-preset', '6', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', `${graspBase}.av1.mp4`], 'grasp AV1');
  // Use a strong mid-reach frame (t=6.5s -> frame 156) for the static poster
  ff(['-i', join(graspDir, 'f0156.jpg'), '-c:v', 'libwebp', '-quality', '84', `${graspBase}.webp`], 'grasp poster WebP');
} finally {
  await browser.close();
  server.close();
  await rm(workDir, { recursive: true, force: true }).catch(() => {});
}
console.log('All orbital film assets built successfully.');
