// Renders shots of the original orbital film (scripts/film/film.html) via headless Chromium + SwiftShader.
// Usage:
//   node scripts/film/render.mjs <shot> <width> <height> still <seconds> <out.png>
//   node scripts/film/render.mjs <shot> <width> <height> <fps> <from-s> <to-s> <out-dir>
//   node scripts/film/render.mjs batch <width> <height> <shot:seconds:out.png> [...]
// Shots: earth, arm, grasp, dawn, panel.
import { createServer } from 'node:http';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { dirname, extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = fileURLToPath(new URL('../../', import.meta.url));
const args = process.argv.slice(2);
const mode = args[0] === 'batch' ? 'batch' : args[3] === 'still' ? 'still' : 'seq';
const w = Number(mode === 'batch' ? args[1] : args[1]);
const h = Number(mode === 'batch' ? args[2] : args[2]);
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

const browser = await chromium.launch({
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--use-gl=angle'],
});
const page = await browser.newPage({ viewport: { width: w, height: h } });
page.on('pageerror', (e) => console.error('[pageerror]', e.message));
await page.goto(`http://127.0.0.1:${port}/scripts/film/film.html?w=${w}&h=${h}`);
await page.waitForFunction('globalThis.filmReady === true', null, { timeout: 60000 });

const grab = async (shot, u, type, quality) => {
  await page.evaluate(([name, t]) => globalThis['renderFilmFrame'](name, t), [shot, u]);
  const url = await page.evaluate(([t, q]) => globalThis['filmDataUrl'](t, q), [type, quality]);
  return Buffer.from(url.split(',')[1], 'base64');
};

if (mode === 'batch') {
  for (const spec of args.slice(3)) {
    const idx1 = spec.indexOf(':');
    const idx2 = spec.indexOf(':', idx1 + 1);
    const shot = spec.slice(0, idx1);
    const sec = Number(spec.slice(idx1 + 1, idx2));
    const out = spec.slice(idx2 + 1);
    await mkdir(dirname(out), { recursive: true });
    await writeFile(out, await grab(shot, sec, 'image/png', 1));
    console.log('wrote', out);
  }
} else if (mode === 'still') {
  const [shot, , , , sec, out] = args;
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, await grab(shot, Number(sec), 'image/png', 1));
  console.log('wrote', out);
} else {
  const [shot, , , fpsStr, fromStr, toStr, outDir] = args;
  const fps = Number(fpsStr);
  const from = Number(fromStr);
  const to = Number(toStr);
  await mkdir(outDir, { recursive: true });
  const frames = Math.round((to - from) * fps);
  for (let i = 0; i < frames; i++) {
    const u = from + i / fps;
    await writeFile(join(outDir, `f${String(i).padStart(4, '0')}.jpg`), await grab(shot, u, 'image/jpeg', 0.96));
    if (i % 48 === 0) console.log(`${shot}: ${i}/${frames}`);
  }
  console.log(`${shot}: done, ${frames} frames`);
}
await browser.close();
server.close();
