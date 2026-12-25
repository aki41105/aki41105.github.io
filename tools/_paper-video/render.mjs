/* 解説動画を書き出す。
   使い方：node tools/_paper-video/render.mjs hai ja 出力.mp4
   確かめ：node tools/_paper-video/render.mjs hai ja --stills フォルダ 2,9,30   （その秒の静止画だけ）
   表紙：node tools/_paper-video/render.mjs hai ja --poster 出力.webp   （--og は SNS の見出し絵）
   Google Chrome で1コマずつ描き、encode.swift（macOS の AVFoundation）で MP4 にまとめる。 */
import { spawn, spawnSync } from 'node:child_process';
import { createServer } from 'node:http';
import { copyFileSync, mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url)), ROOT = resolve(HERE, '../..');
const [film, lang, out, dir, times] = process.argv.slice(2);
const FPS = 24;
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff': 'font/woff' };

const server = createServer((req, res) => {
  try {
    const path = join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
    let body = readFileSync(path);
    if (!path.startsWith(ROOT)) throw 0;
    if (extname(path) === '.js') body = body.toString().replace(/^---\n[\s\S]*?\n---\n/, '');
    res.writeHead(200, { 'content-type': TYPE[extname(path)] || 'application/octet-stream' }).end(body);
  } catch { res.writeHead(404).end(); }
}).listen(0, '127.0.0.1');
await new Promise(r => server.on('listening', r));

const work = mkdtempSync(join(tmpdir(), 'paper-video-'));
const CHROMES = 6;   // 裏のタブは画像の読み込みが止まるので、タブではなく Chrome を分けて並べる
const chromes = [];
const open = async (_, k) => {
  const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--no-first-run', '--remote-debugging-port=0', `--user-data-dir=${work}/profile${k}`, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  chromes.push(chrome);
  const port = await new Promise(r => chrome.stderr.on('data', d => { const m = /127\.0\.0\.1:(\d+)\//.exec(d); if (m) r(m[1]); }));
  const page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(p => p.type === 'page');
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise(r => ws.addEventListener('open', r));
  let id = 0; const wait = new Map();
  ws.addEventListener('message', e => { const m = JSON.parse(e.data); if (m.id) { wait.get(m.id)(m); wait.delete(m.id); } });
  const send = (method, params = {}) => new Promise(r => { wait.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
  const run = async expression => { const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }); if (r.result.exceptionDetails) throw Error(r.result.exceptionDetails.exception?.description); return r.result.result.value; };
  await send('Page.navigate', { url: `http://127.0.0.1:${server.address().port}/tools/_paper-video/stage.html?v=${film}&lang=${lang}` });
  for (let i = 0; !(await run('!!window.ready').catch(() => 0)); i++) { if (i > 50) throw Error('stage.html が開かない'); await new Promise(r => setTimeout(r, 200)); }
  await run('window.ready.then(() => 1)');
  /* canvas の中身をそのまま受け取る（画面の写しより速く、色も変わらない）。 */
  const shot = async (t, type, q) => Buffer.from(await run(`seek(${t}); document.getElementById('c').toDataURL('${type}', ${q}).split(',')[1]`), 'base64');
  return { run, shot, close: () => ws.close() };
};
const tabs = [];
try {
  tabs.push(await open(0, 0));
  const duration = await tabs[0].run('window.duration');
  if (out === '--poster' || out === '--og') {
    const data = await tabs[0].run(`poster('${out.slice(2)}'); document.getElementById('c').toDataURL('image/webp', .86).split(',')[1]`);
    writeFileSync(resolve(dir), Buffer.from(data, 'base64'));
  } else if (out === '--stills') {
    mkdirSync(dir, { recursive: true });
    for (const t of times.split(',')) writeFileSync(join(dir, `${film}_${lang}_${t.padStart(5, '0')}.jpg`), await tabs[0].shot(+t, 'image/jpeg', .9));
  } else {
    mkdirSync(join(work, 'f'));
    const n = Math.round(duration * FPS);
    let next = 0;
    tabs.push(...await Promise.all(Array.from({ length: CHROMES - 1 }, (_, i) => open(0, i + 1))));
    await Promise.all(tabs.map(async tab => { while (next < n) { const i = next++; writeFileSync(join(work, 'f', `${String(i).padStart(5, '0')}.jpg`), await tab.shot(i / FPS, 'image/jpeg', .95)); } }));
    const r = spawnSync('swift', [join(HERE, 'encode.swift'), join(work, 'f'), String(n), String(FPS), join(work, 'out.mp4')], { stdio: 'inherit' });
    if (r.status) throw Error('encode に失敗');
    copyFileSync(join(work, 'out.mp4'), resolve(out));   // 書き出しの途中のファイルを残さない
    console.log(`${out} ${duration.toFixed(1)} 秒 ${n} コマ`);
  }
} finally {
  tabs.forEach(t => t.close()); chromes.forEach(c => c.kill()); server.close();
  await new Promise(r => setTimeout(r, 500));
  rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
}
process.exit();   // 残った接続を待たない
