/* 解説動画の部品。絵（人物・ロボット・背景）は 絵/ の画像を置き、字とグラフだけをここで描く。 */
const FILMS = {};
const K = (() => {
  const g = document.getElementById('c').getContext('2d', { willReadFrequently: true }), W = 1920, H = 1080;
  const INK = '#203653', SUB = '#485a70', LINK = '#943b20', CREAM = '#fffaf0', LINE = '#cbbda6';
  const COLOR = { dep: '#a93a35', uni: '#9c5608', coord: '#1f6296', words: '#1f6296', voice: '#2f7a5b', video: '#9c5608', all: '#943b20', hi: '#943b20', sub: SUB };
  const TINT = { dep: '#e9b3a4', uni: '#f0c891', coord: '#a9cbe6', words: '#a9cbe6', voice: '#b4d3bd', video: '#f0c891', all: '#f1a46e' };
  const pics = {};
  const load = names => Promise.all([...new Set(names)].map(n => {
    const i = pics[n] = new Image();
    i.src = `絵/${n}.webp`;
    return i.decode();
  }));
  const clamp = v => Math.max(0, Math.min(1, v));
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const ease = p => p * p * (3 - 2 * p);
  const out = p => 1 - (1 - p) ** 3;
  const show = (t, a, d = .45) => out(seg(t, a, a + d));
  const pop = (t, a, d = .35) => { const p = seg(t, a, a + d); return p <= 0 ? 0 : p >= 1 ? 1 : 1 + 1.9 * (p - 1) ** 3 + .9 * (p - 1) ** 2; };
  const group = (o, fn, { x = 0, y = 0, s = 1, r = 0 } = {}) => { if (o <= 0 || s <= 0) return; g.save(); g.globalAlpha *= clamp(o); g.translate(x, y); g.rotate(r); g.scale(s, s); fn(); g.restore(); };

  /* 絵。x は足もとの中心、y は足もと、h は高さ。 */
  const pic = (n, x, y, h, { flip = false, r = 0, o = 1, mid = false } = {}) => {
    if (o <= 0) return;
    const i = pics[n], w = h * i.naturalWidth / i.naturalHeight;
    group(o, () => { if (flip) g.scale(-1, 1); g.drawImage(i, -w / 2, mid ? -h / 2 : -h, w, h); }, { x, y, r });
  };
  /* 題の字の下に、紙の色を薄くひく。 */
  const wash = (x0, y0, x1, y1, a = .9) => { const f = g.createLinearGradient(x0, y0, x1, y1); f.addColorStop(0, `rgba(251,241,224,${a})`); f.addColorStop(.55, `rgba(251,241,224,${a * .8})`); f.addColorStop(1, 'rgba(251,241,224,0)'); g.fillStyle = f; g.fillRect(0, 0, W, H); };
  /* 背景。画面いっぱいに置く。z は寄り、cx・cy は寄る所（0〜1）。 */
  const bg = (n, { z = 1, cx = .5, cy = .5, o = 1, veil = 0 } = {}) => {
    const i = pics[n], k = Math.max(W / i.naturalWidth, H / i.naturalHeight) * z, w = i.naturalWidth * k, h = i.naturalHeight * k;
    group(o, () => g.drawImage(i, (W - w) * cx, (H - h) * cy, w, h));
    if (veil) { g.fillStyle = `rgba(251,241,224,${veil})`; g.fillRect(0, 0, W, H); }
  };
  /* 角の丸い窓に、背景の絵を入れる。 */
  const pane = (n, x, y, w, h, { z = 1, cx = .5, cy = .5, draw } = {}) => {
    const i = pics[n], k = Math.max(w / i.naturalWidth, h / i.naturalHeight) * z, iw = i.naturalWidth * k, ih = i.naturalHeight * k;
    g.save(); g.beginPath(); g.roundRect(x, y, w, h, 20); g.clip(); g.drawImage(i, x + (w - iw) * cx, y + (h - ih) * cy, iw, ih); if (draw) draw(); g.restore();
  };
  const paper = () => { g.fillStyle = '#fbf1e0'; g.fillRect(0, 0, W, H); };

  /* 字。{coord:…} の形で色を変える。小数点が消えないように、小数のある行は字間を自動でつめない。 */
  const parts = (s, fill) => { const a = []; s.replace(/\{(\w+):([^}]*)\}|([^{]+)/g, (_, c, x, y) => a.push(c ? [x, COLOR[c]] : [y, fill])); return a; };
  const width = (s, size) => { font(s, size); return parts(s).reduce((w, [x]) => w + g.measureText(x).width, 0); };
  const font = (s, size, ls = 0) => { g.font = `${size}px "Yusei Magic", "Hiragino Sans", sans-serif`; g.fontKerning = /\.\d/.test(s) ? 'none' : 'normal'; g.letterSpacing = `${ls}px`; };
  const text = (x, y, s, { size = 40, fill = INK, align = 'left', o = 1, ls = 0 } = {}) => {
    if (o <= 0) return;
    s = String(s); font(s, size, ls);
    const ps = parts(s, fill), w = ps.reduce((w, [x]) => w + g.measureText(x).width, 0);
    let at = x - (align === 'center' ? w / 2 : align === 'right' ? w : 0);
    group(o, () => { g.textAlign = 'left'; for (const [p, c] of ps) { g.fillStyle = c; g.fillText(p, at, y); at += g.measureText(p).width; } });
  };
  const lines = (x, y, arr, opt = {}) => arr.forEach((s, i) => text(x, y + i * (opt.lh || (opt.size || 40) * 1.35), s, opt));
  const rect = (x, y, w, h, { fill = CREAM, stroke = null, sw = 4, r = 24, o = 1 } = {}) => group(o, () => { g.beginPath(); g.roundRect(x, y, w, h, r); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = sw; g.stroke(); } });
  const card = (x, y, w, h, o = 1, fill = 'rgba(255,250,240,.93)') => rect(x, y, w, h, { fill, stroke: 'rgba(103,65,44,.28)', sw: 3, r: 26, o });
  const line = (pts, { c = INK, sw = 5, dash = [], o = 1 } = {}) => group(o, () => { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.strokeStyle = c; g.lineWidth = sw; g.lineCap = g.lineJoin = 'round'; g.setLineDash(dash); g.stroke(); });
  const dot = (x, y, r, fill, stroke, sw = 5) => { if (r <= 0) return; g.beginPath(); g.arc(x, y, r, 0, 7); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = sw; g.stroke(); } };
  const arrow = (x1, y1, x2, y2, p = 1, { c = INK, sw = 6 } = {}) => {
    if (p <= 0) return;
    const x = x1 + (x2 - x1) * p, y = y1 + (y2 - y1) * p, a = Math.atan2(y2 - y1, x2 - x1), k = d => [x - 22 * Math.cos(a + d), y - 22 * Math.sin(a + d)];
    line([[x1, y1], [x, y]], { c, sw }); line([k(.5), [x, y], k(-.5)], { c, sw });
  };
  /* 手で引いたような下線。 */
  const under = (x, y, w, p = 1, c = '#f1a46e') => { if (p <= 0) return; g.save(); g.beginPath(); g.rect(x - 10, y - 30, (w + 20) * p, 60); g.clip(); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + w * .3, y - 9, x + w * .62, y - 2); g.quadraticCurveTo(x + w * .8, y + 3, x + w, y - 4); g.strokeStyle = c; g.lineWidth = 11; g.lineCap = 'round'; g.stroke(); g.restore(); };
  const ring = (x, y, rx, ry, p, c = '#f1a46e') => { if (p <= 0) return; g.beginPath(); g.ellipse(x, y, rx, ry, -.1, -2, -2 + 6.5 * p); g.strokeStyle = c; g.lineWidth = 12; g.lineCap = 'round'; g.stroke(); };
  const mark = (x, y, ok, p, c) => group(p > 0 ? 1 : 0, () => ok ? dot(0, 0, 25, null, c, 9) : (line([[-20, -20], [20, 20]], { c, sw: 9 }), line([[20, -20], [-20, 20]], { c, sw: 9 })), { x, y, s: p });
  /* 吹き出し。(x, y) はしっぽの先、side はしっぽの付く側（-1 左、1 右）。 */
  const bubble = (x, y, s, { side = -1, size = 44, p = 1, fill = CREAM, color = INK } = {}) => {
    if (p <= 0) return;
    const w = Math.max(width(s, size) + 64, 120), h = size * 1.75, bx = side < 0 ? -36 : 36 - w;
    group(1, () => {
      g.beginPath(); g.roundRect(bx, -h - 34, w, h, h / 2); g.fillStyle = fill; g.strokeStyle = INK; g.lineWidth = 4; g.fill(); g.stroke();
      const q = -side; g.beginPath(); g.moveTo(q * 8, -37); g.lineTo(0, 0); g.lineTo(q * 40, -37); g.fill(); g.lineJoin = 'round'; g.beginPath(); g.moveTo(q * 8, -34); g.lineTo(0, 0); g.lineTo(q * 40, -34); g.stroke();
      text(bx + w / 2, -34 - h / 2 + size * .35, s, { size, align: 'center', fill: color });
    }, { x, y, s: p });
  };

  /* 表紙に置く、再生の印と長さ。 */
  const playMark = (x, y, seconds, ja) => {
    const s = ja ? `${seconds}秒・音なし` : `${seconds} s, no sound`;
    rect(x - 78, y - 64, width(s, 42) + 208, 128, { r: 64, fill: 'rgba(255,250,240,.95)', stroke: 'rgba(103,65,44,.28)', sw: 3 });
    dot(x, y, 46, LINK); g.beginPath(); g.moveTo(x - 14, y - 23); g.lineTo(x + 26, y); g.lineTo(x - 14, y + 23); g.closePath(); g.fillStyle = '#fffaf0'; g.lineJoin = 'round'; g.fill();
    text(x + 72, y + 15, s, { size: 42 });
  };

  /* 登場人物の動き。 */
  const walk = (names, t, x, y, h, { flip = false, o = 1 } = {}) => { const k = t * 2.7; pic(names[Math.floor(k) % names.length], x, y - Math.abs(Math.sin(k * Math.PI)) * h * .014, h, { flip, o }); };

  /* 字幕と場面の切りかわり。 */
  const caption = (film, t) => {
    const c = film.captions.find(c => t >= c.a && t < c.b);
    if (!c) return;
    const ls = c.text.split('\n'), size = 50, o = Math.min(seg(t, c.a, c.a + .35), 1 - seg(t, c.b - .3, c.b)), h = ls.length > 1 ? 176 : 112, y = 1046 - h, w = Math.max(...ls.map(s => width(s, size))) + 130;
    group(o, () => { card((W - w) / 2, y, w, h, 1, 'rgba(255,250,240,.95)'); lines(W / 2, y + (ls.length > 1 ? 74 : 73), ls, { size, align: 'center', lh: 68 }); });
  };
  const paperReset = () => { g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; paper(); };
  const render = (film, t) => {
    paperReset();
    for (const s of film.scenes) if (t >= s.a && t < s.b + .4) group(s.a === 0 ? 1 : seg(t, s.a, s.a + .4), () => { paper(); s.draw(t - s.a, s.b - s.a); });
    caption(film, t);
  };
  /* 場面の長さと字幕を順に並べる。字幕の時刻は場面の中の秒。 */
  const film = (images, list) => {
    let a = 0; const scenes = [], captions = [];
    for (const [d, draw, ...caps] of list) { scenes.push({ a, b: a + d, draw }); for (const [p, q, s] of caps) captions.push({ a: a + p, b: a + q, text: s }); a += d; }
    return { images, scenes, captions, duration: a };
  };
  return { g, W, H, INK, SUB, LINK, LINE, COLOR, TINT, load, clamp, seg, ease, out, show, pop, group, pic, wash, bg, pane, paper, text, lines, width, rect, card, line, dot, arrow, under, ring, mark, bubble, playMark, walk, paperReset, render, film };
})();
