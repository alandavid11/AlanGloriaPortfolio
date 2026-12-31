// Renders an HTML timeline to MP4 with the local Chrome and ffmpeg.
// The page exposes `duration` (seconds) and `seek(t)`, and does not play when opened with #still.
// Usage: node render-video.mjs page.html out.mp4 [fps] | node render-video.mjs page.html out.png --at 1,2.5,4
import { spawn, execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const [page, out, ...rest] = process.argv.slice(2);
const stills = rest[0] === '--at' ? rest[1].split(',').map(Number) : null;
const fps = stills ? 1 : Number(rest[0] || 30);
const [W, H] = [1080, 1350];
const WORKERS = 3;
const dir = mkdtempSync(path.join(tmpdir(), 'reel-'));
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function open(id) {
  const port = 9340 + id;
  const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--hide-scrollbars', '--allow-file-access-from-files', `--remote-debugging-port=${port}`, `--user-data-dir=${path.join(dir, `chrome-${id}`)}`, 'about:blank'], { stdio: 'ignore' });
  let target;
  for (let i = 0; i < 60 && !target; i++) {
    await wait(150);
    target = await fetch(`http://127.0.0.1:${port}/json`).then((r) => r.json()).then((l) => l.find((t) => t.type === 'page')).catch(() => null);
  }
  if (!target) throw new Error('Chrome did not start');
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r) => { ws.onopen = r; });
  let n = 0;
  const pending = new Map();
  ws.onmessage = ({ data }) => { const m = JSON.parse(data); if (m.id) { pending.get(m.id)(m); pending.delete(m.id); } };
  const send = (method, params = {}) => new Promise((resolve, reject) => { pending.set(++n, (m) => (m.error ? reject(new Error(m.error.message)) : resolve(m.result))); ws.send(JSON.stringify({ id: n, method, params })); });
  const run = async (expression) => { const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
  await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: `file://${path.resolve(page)}#still` });
  await wait(1200);
  await run('document.fonts.ready.then(() => Promise.all([...document.images].map((i) => i.decode())))');
  return { chrome, run, shot: async (t, file) => { await run(`seek(${t}); new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))`); const { data } = await send('Page.captureScreenshot', { format: 'jpeg', quality: 97 }); writeFileSync(file, Buffer.from(data, 'base64')); } };
}

const tabs = await Promise.all(Array.from({ length: stills ? 1 : WORKERS }, (_, i) => open(i)));
try {
  const times = stills ?? Array.from({ length: Math.round((await tabs[0].run('duration')) * fps) }, (_, i) => i / fps);
  await Promise.all(tabs.map(async (tab, w) => { for (let i = w; i < times.length; i += tabs.length) await tab.shot(times[i], path.join(dir, `${String(i).padStart(5, '0')}.jpg`)); }));
  const input = ['-loglevel', 'error', '-y', '-framerate', String(fps), '-i', path.join(dir, '%05d.jpg')];
  if (stills) execFileSync('ffmpeg', [...input, '-vf', `scale=480:-1,tile=${Math.min(4, times.length)}x${Math.ceil(times.length / 4)}:padding=8`, '-frames:v', '1', out]);
  else execFileSync('ffmpeg', [...input, '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-pix_fmt', 'yuv420p', '-vf', 'scale=out_color_matrix=bt709:out_range=tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart', out]);
  console.log(`${times.length} frames -> ${out}`);
} finally {
  await Promise.all(tabs.map((t) => new Promise((r) => { t.chrome.once('exit', r); t.chrome.kill(); })));
  rmSync(dir, { recursive: true, force: true, maxRetries: 5 });
}
