// The pictures of capture/, made by Perecix Capture's own editor from a made up shop: nothing from a real screen.
//   in perecix-capture/app: npm run dev      then here: node source/capture_pictures.mjs      (Google Chrome, Node 22)
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const AT = process.env.CAPTURE ?? 'http://localhost:1440', OUT = new URL('../capture/', import.meta.url).pathname;
const TEXTS = {
  hu: { shop: 'Minta Bolt', title: 'Rendelések', add: 'Új rendelés', head: ['Szám', 'Termék', 'Állapot', 'Ár'], paid: 'Fizetve', waits: 'Várakozik', sent: 'Elküldve', card: 'Kártya:', unit: ' Ft',
    items: [['Kék bögre', '4 900'], ['Asztali lámpa', '18 500'], ['Jegyzetfüzet', '2 400'], ['Kulacs', '7 200'], ['', '12 000'], ['Tolltartó', '3 600'], ['Falióra', '10 300']], ask: 'Ez miért vár?', name: 'Rendelések', others: { map: 'Térkép', chart: 'Látogatók', article: 'Mintamagazin' } },
  en: { shop: 'Sample Shop', title: 'Orders', add: 'New order', head: ['Number', 'Item', 'State', 'Price'], paid: 'Paid', waits: 'Waiting', sent: 'Sent', card: 'Card:', unit: '',
    items: [['Blue mug', '12.50'], ['Desk lamp', '49.00'], ['Notebook', '6.20'], ['Water bottle', '18.90'], ['', '31.00'], ['Pencil case', '9.40'], ['Wall clock', '27.30']], ask: 'Why is this waiting?', name: 'Orders', others: {} },
};

/** Runs in the editor's demo page. */
async function make(T) {
  const { newDoc, makeFx } = await import('/src/editor/doc.ts');
  const { renderSaved } = await import('/src/editor/render.ts');
  const { toAsset } = await import('/src/editor/state.svelte.ts');
  const { thumbnail } = await import('/src/editor/export.ts');
  const K = 2, W = 900, H = 520, sheet = document.createElement('canvas');
  sheet.width = W * K; sheet.height = H * K;
  const g = sheet.getContext('2d');
  g.scale(K, K); g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); g.textBaseline = 'middle';
  const say = (t, x, y, px = 15, color = '#26282b', bold = false) => { g.font = `${bold ? 700 : 400} ${px}px -apple-system, 'Segoe UI', sans-serif`; g.fillStyle = color; g.fillText(t, x, y); return g.measureText(t).width; };
  const box = (x, y, w, h, c, r = 0) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
  box(0, 0, W, 50, '#2f5f9e'); say(T.shop, 24, 25, 18, '#fff', true);
  say(T.title, 24, 84, 24, '#26282b', true); box(736, 66, 140, 36, '#1fa971', 9);
  g.textAlign = 'center'; say(T.add, 806, 84, 14, '#fff', true); g.textAlign = 'left';
  box(24, 120, 852, 38, '#f0f2f5', 7); T.head.forEach((t, i) => say(t, [40, 140, 520, 760][i], 139, 13, '#5b5f64', true));
  const row = (i) => 183 + i * 48; let card = 0, from = 0;
  T.items.forEach(([t, price], i) => {
    say(String(1048 - i), 40, row(i));
    if (t) say(t, 140, row(i));
    else { from = 140 + say(T.card + ' ', 140, row(i)); card = say('4111 1111 1111 1111', from, row(i)); }
    const s = [T.paid, T.waits, T.paid, T.sent, T.paid, T.sent, T.waits][i], c = { [T.paid]: '#1fa971', [T.waits]: '#e9a32b', [T.sent]: '#8d8f8c' }[s];
    box(520, row(i) - 4, 9, 9, c, 5); say(s, 538, row(i)); say(price + T.unit, 760, row(i));
    if (i < 6) box(24, row(i) + 24, 852, 1, '#e6e6e3');
  });
  const blob = await new Promise((ok) => sheet.toBlob(ok, 'image/png'));
  const doc = newDoc('base', W * K, H * K, K), at = (...v) => v.map((n) => n * K), box2 = (x1, y1, x2, y2) => { const [a, b, c, d] = at(x1, y1, x2, y2); return { x1: a, y1: b, x2: c, y2: d }; };
  const paint = '#D43D2A';
  doc.cuts = [{ dir: 'h', a: (row(2) - 12) * K, b: (row(3) + 10) * K }];
  doc.shapes = [
    { id: 'a', k: 'cover', mode: 'solid', c: '#141414', ...box2(from - 4, row(4) - 13, from + card + 4, row(4) + 13) },
    { id: 'b', k: 'ellipse', c: paint, w: 3.5 * K, hand: true, ...box2(504, row(1) - 21, 640, row(1) + 21) },
    { id: 'c', k: 'arrow', c: paint, w: 4 * K, ...box2(T.ask.length > 15 ? 445 : 432, row(1) - 4, 498, row(1)), ends: ['none', 'arrow'], bend: [at(455, row(1) - 26), at(478, row(1) - 14)] },
    { id: 'd', k: 'text', c: paint, t: T.ask, size: 21 * K, ...box2(T.ask.length > 15 ? 226 : 290, row(1) - 14, 0, 0) },
  ];
  doc.fx = makeFx({ round: { on: true, r: 16 }, shadow: { on: true, dist: 14, blur: 22, op: 50 }, back: { on: true, bg: 6, pad: 44 } });
  const assets = new Map([['base', await toAsset(blob)]]);
  const url = (c) => c.toDataURL('image/webp', 0.9);
  const it = items.get('orders');
  Object.assign(it, { doc, assets: new Map([['base', blob]]), w: W * K, h: H * K, name: T.name, title: '', thumb: URL.createObjectURL(await thumbnail(doc, assets)) });
  items.delete('phone'); for (const [k, name] of Object.entries(T.others)) items.get(k).name = name;
  await ed.refresh(); await ed.open('map'); await ed.open('orders'); ed.tool = 'arrow'; ed.sel = 'c';
  return { before: url(sheet), after: url(renderSaved(doc, assets)) };
}

const tmp = mkdtempSync(join(tmpdir(), 'perecix-pictures-'));
const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-pipe', `--user-data-dir=${tmp}/profile`, '--no-first-run', '--window-size=1280,800', '--force-device-scale-factor=2', '--hide-scrollbars', 'about:blank'], { stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe'] });
let id = 0, rest = '';
const waiting = new Map();
chrome.stdio[4].on('data', (d) => {
  rest += d;
  for (let i; (i = rest.indexOf('\0')) >= 0; rest = rest.slice(i + 1)) {
    const m = JSON.parse(rest.slice(0, i)), w = waiting.get(m.id);
    if (w) m.error ? w[1](new Error(m.error.message)) : w[0](m.result);
  }
});
const send = (method, params = {}, sessionId) => new Promise((ok, no) => { waiting.set(++id, [ok, no]); chrome.stdio[3].write(JSON.stringify({ id, method, params, sessionId }) + '\0'); });
const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
try {
  for (const lang of ['hu', 'en']) {
    const { targetId } = await send('Target.createTarget', { url: `${AT}/demo/?lang=${lang}&k=2` }), { sessionId: s } = await send('Target.attachToTarget', { targetId, flatten: true });
    const run = async (expression) => { const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }, s); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text); return r.result.value; };
    await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 2, mobile: false }, s);
    for (let n = 0; !(await run('!!globalThis.ed && !!document.querySelector("main canvas")?.width')); n++) { if (n > 200) throw new Error('the editor does not open: is "npm run dev" running?'); await wait(100); }
    for (const [name, url] of Object.entries(await run(`(${make})(${JSON.stringify(TEXTS[lang])})`))) writeFileSync(`${OUT}${name}-${lang}.webp`, Buffer.from(url.split(',')[1], 'base64'));
    await wait(1200);
    writeFileSync(`${OUT}editor-${lang}.webp`, Buffer.from((await send('Page.captureScreenshot', { format: 'webp', quality: 88 }, s)).data, 'base64'));
  }
} finally {
  chrome.kill(); await wait(300); rmSync(tmp, { recursive: true, force: true });
}
