// Graba la Tabla periódica con navegación simulada (un cursor que la recorre), para LinkedIn y otros usos.
// Uso (con el sitio corriendo en http://localhost:4321, por ejemplo con `npm run preview`):
//   node scripts/video-tabla.cjs [salida.mp4] [--foto]               → video cuadrado 1080×1080
//   node scripts/video-tabla.cjs [salida.gif] --vertical [--foto]    → vertical 600×800 (GIF si la salida termina en .gif)
//   Agrega --ancho=1875 para grabar en alta resolución (la altura se calcula proporcional: 1875×2500).
// Requiere Playwright y ffmpeg. Toma la tabla real del sitio: si cambias los datos, vuelve a correrlo.
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const URL = process.env.TABLA_URL || 'http://localhost:4321/tabla/';
const OUT = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : 'tabla-periodica.mp4';
const FOTO = process.argv.includes('--foto');
const VERTICAL = process.argv.includes('--vertical');
// Página que se graba: en cuadrado, la tabla y la ficha caben lado a lado; en vertical, la ficha va debajo
const VW = VERTICAL ? 900 : 1320;
const VH = VERTICAL ? 1200 : 1320;
const ANCHO = +(process.argv.find((a) => a.startsWith('--ancho='))?.split('=')[1] || 0);
const OUT_W = ANCHO || (VERTICAL ? 600 : 1080);
const OUT_H = Math.round((OUT_W * VH) / VW);
// Se graba directo en la resolución pedida (más nítido que agrandar después)
const DPR = Math.max(1, OUT_W / VW);
const FPS = 30;
const GIF = OUT.endsWith('.gif');

// Ajustes visuales solo para el video: sin menú ni pie, contenido centrado y firma abajo
const CSS_COMUN = `
  html, body { overflow: hidden !important; scrollbar-width: none; }
  .bar, .skip, body > footer, .hint { display: none !important; }
  .lead a { pointer-events: none; }
  .el, .chip, .rx a, .nav a, .full { transition: transform .15s, opacity .2s, box-shadow .15s, background .15s; }
  .el.hov { transform: translateY(-2px); box-shadow: 0 6px 16px -8px rgba(0,0,0,.35); }
  .vc-firma { position: fixed; left: 0; right: 0; bottom: 0; height: 70px; display: flex; align-items: center; justify-content: space-between; padding: 0 36px; border-top: 1px solid var(--line); font-size: 18px; color: var(--mut); background: var(--bg); z-index: 50; }
  .vc-firma b { color: var(--ink); }
  .vc-firma span { display: flex; gap: 7px; align-items: center; }
  .vc-firma i { width: 12px; height: 12px; border-radius: 50%; display: inline-block; }
  #vc-cursor { position: fixed; left: 0; top: 0; width: 30px; height: 30px; z-index: 100; pointer-events: none; transform: translate(-100px,-100px); filter: drop-shadow(0 2px 3px rgba(0,0,0,.35)); }
  .vc-click { position: fixed; width: 44px; height: 44px; margin: -22px 0 0 -22px; border-radius: 50%; border: 3px solid #14171c; z-index: 99; pointer-events: none; animation: vc-click .5s ease-out forwards; }
  @keyframes vc-click { from { transform: scale(.3); opacity: .9; } to { transform: scale(1.4); opacity: 0; } }
  #vc-key { position: fixed; z-index: 60; display: flex; gap: 8px; opacity: 0; transition: opacity .2s; }
  #vc-key.on { opacity: 1; }
  #vc-key kbd { font: 700 26px/1 system-ui, sans-serif; min-width: 54px; height: 54px; display: grid; place-items: center; border-radius: 10px; background: #14171c; color: #fff; box-shadow: 0 4px 0 #000; }
`;

// Cuadrado 1080×1080: tabla y ficha lado a lado, buscador bajo la tabla
const CSS_CUADRADO = `
  body { min-height: 100vh; display: flex; flex-direction: column; justify-content: center; padding-bottom: 70px; box-sizing: border-box; }
  #panel { position: static !important; align-self: stretch !important; }
  .layout > section { display: flex; flex-direction: column; }
  .layout .tools { margin-top: auto !important; flex: none !important; }
  .band { padding-left: 36px !important; padding-right: 36px !important; }
  #contenido > .band:first-child { padding-top: 0; padding-bottom: 18px; }
  h1 { max-width: none !important; font-size: 50px !important; }
  .lead { max-width: 900px !important; }
  .layout { grid-template-columns: minmax(0, 1fr) 300px !important; gap: 24px !important; }
  .scroll { overflow: visible !important; }
  .pt { grid-template-columns: 86px repeat(12, minmax(0, 1fr)) !important; grid-template-rows: auto repeat(5, auto) 34px auto !important; row-gap: 14px !important; }
  .fh { padding-bottom: 8px !important; }
  .layout .tools { max-width: none; margin-top: 18px; }
  .layout .legend { flex-wrap: nowrap; }
  .layout .chip { padding: 0 12px; }
  .layout .count { display: none; }
  #vc-key { right: 380px; bottom: 110px; }
`;

// Vertical 600×800: título y buscador arriba, tabla a todo el ancho y ficha en dos columnas abajo
const CSS_VERTICAL = `
  body { padding: 30px 0 56px; box-sizing: border-box; }
  .band { padding: 0 22px !important; }
  #contenido > .band:first-child { padding-bottom: 14px !important; }
  .top { flex-direction: column !important; align-items: stretch !important; gap: 12px !important; }
  h1 { max-width: none !important; font-size: 44px !important; line-height: 1.04 !important; margin: 0 !important; }
  .lead, .count { display: none !important; }
  .tools { max-width: none !important; flex: none !important; gap: 10px !important; }
  input[type=search] { height: 42px !important; font-size: 15px !important; }
  .legend { flex-wrap: nowrap !important; gap: 5px !important; }
  .chip { font-size: 13px !important; min-height: 34px !important; padding: 0 10px !important; gap: 6px !important; }
  .layout { gap: 14px !important; padding-top: 0 !important; }
  .scroll { overflow: visible !important; }
  .pt { min-width: 0 !important; grid-template-columns: 66px repeat(12, minmax(0, 1fr)) !important; grid-template-rows: auto repeat(5, auto) 14px auto !important; gap: 5px !important; }
  .fh { font-size: 12px !important; gap: 5px !important; }
  .pl { font-size: 11px !important; }
  .pl b { font-size: 19px !important; }
  #panel { position: static !important; padding: 16px 18px !important; display: grid; grid-template-columns: 1fr 1fr; column-gap: 22px; align-content: start; }
  #panel .tag, #panel .nav { display: none !important; }
  .ph { margin-bottom: 4px !important; gap: 12px !important; }
  .big { width: 74px !important; height: 80px !important; }
  .big b { font-size: 30px !important; } .big b.l3 { font-size: 24px !important; } .big b.l4 { font-size: 20px !important; }
  #panel h2 { font-size: 21px !important; }
  .meta { font-size: 12px !important; }
  dt, .dt { font-size: 12px !important; margin-top: 10px !important; }
  dd { font-size: 14px !important; line-height: 1.4 !important; }
  .rx a { font-size: 13px !important; min-height: 36px !important; }
  .full { margin-top: 14px !important; min-height: 40px !important; }
  .vc-firma { height: 56px !important; font-size: 15px !important; padding: 0 22px !important; }
  #vc-key { right: 22px; top: 30px; }
`;
const CSS = CSS_COMUN + (VERTICAL ? CSS_VERTICAL : CSS_CUADRADO);

// Cursor y utilidades que viven dentro de la página
const SETUP = (vertical) => {
  // Cuadrado: el buscador y los filtros van debajo de la tabla (sin espacios vacíos)
  if (!vertical) document.querySelector('.layout > section').append(document.querySelector('.tools'));
  // Vertical: la ficha se divide en dos columnas (qué es / cómo se mide / error, y con qué reacciona)
  const columnas = (root) => {
    if (!vertical || root.querySelector('.c1')) return;
    const c1 = document.createElement('div'), c2 = document.createElement('div');
    c1.className = 'c1'; c2.className = 'c2';
    [...root.children].forEach((n) => (n.matches('.ph, dl, .tag') ? c1 : c2).append(n));
    root.append(c1, c2);
  };
  document.querySelectorAll('template[id^="f-"]').forEach((t) => columnas(t.content));
  columnas(document.getElementById('panel'));
  // La ficha siempre mide lo mismo (la más larga), así nada salta de posición al cambiar de elemento
  const panel = document.getElementById('panel');
  const inicial = [...panel.childNodes].map((n) => n.cloneNode(true));
  let max = 0;
  document.querySelectorAll('template[id^="f-"]').forEach((t) => {
    panel.replaceChildren(t.content.cloneNode(true));
    max = Math.max(max, panel.scrollHeight);
  });
  panel.replaceChildren(...inicial);
  panel.style.minHeight = max + 'px';
  const c = document.createElement('div');
  c.id = 'vc-cursor';
  c.innerHTML = '<svg viewBox="0 0 24 24" width="30" height="30"><path d="M4 2l15 11-6.5 1 3.8 7.2-3 1.6-3.8-7.3L4 20z" fill="#fff" stroke="#14171c" stroke-width="1.6" stroke-linejoin="round"/></svg>';
  document.body.append(c);
  const k = document.createElement('div');
  k.id = 'vc-key';
  document.body.append(k);
  const f = document.createElement('div');
  f.className = 'vc-firma';
  const colors = ['#45bfff', '#a98bff', '#ff7f9e', '#ffb92e', '#3fd1a6', '#ff935c'];
  f.innerHTML = `<b>Felipe López Miranda</b><span>${colors.map((x) => `<i style="background:${x}"></i>`).join('')}&nbsp; flopezmiranda.com/tabla</span>`;
  document.body.append(f);
  const pos = vertical ? { x: 450, y: 1120 } : { x: 760, y: 1180 };
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const place = () => (c.style.transform = `translate(${pos.x - 6}px, ${pos.y - 3}px)`);
  place();
  let hov = null;
  window.vc = {
    move(sel, ms = 900) {
      const el = typeof sel === 'string' ? document.querySelector(sel) : sel;
      const r = el.getBoundingClientRect();
      const to = { x: r.left + r.width * 0.55, y: r.top + r.height * 0.55 };
      const from = { ...pos };
      const t0 = performance.now();
      return new Promise((res) => {
        const step = (now) => {
          const t = Math.min(1, (now - t0) / ms);
          const e = ease(t);
          pos.x = from.x + (to.x - from.x) * e;
          pos.y = from.y + (to.y - from.y) * e - Math.sin(Math.PI * t) * 30;
          place();
          if (t < 1) requestAnimationFrame(step);
          else {
            hov?.classList.remove('hov');
            hov = el.classList.contains('el') ? el : null;
            hov?.classList.add('hov');
            res();
          }
        };
        requestAnimationFrame(step);
      });
    },
    click(sel) {
      const el = typeof sel === 'string' ? document.querySelector(sel) : sel;
      const ring = document.createElement('div');
      ring.className = 'vc-click';
      ring.style.left = pos.x + 'px';
      ring.style.top = pos.y + 'px';
      document.body.append(ring);
      setTimeout(() => ring.remove(), 600);
      hov?.classList.remove('hov');
      hov = null;
      el.click();
      if (el.matches('input')) el.focus();
    },
    key(label, on) {
      k.innerHTML = label ? `<kbd>${label}</kbd>` : '';
      k.classList.toggle('on', !!on);
    },
  };
};

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: VW, height: VH }, deviceScaleFactor: DPR, colorScheme: 'light', reducedMotion: 'no-preference' });
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.addStyleTag({ content: CSS });
  await page.evaluate(SETUP, VERTICAL);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);

  if (FOTO) {
    await page.screenshot({ path: OUT.replace(/\.(mp4|gif)$/, '') + '.png' });
    await browser.close();
    return;
  }

  // Grabación con alta calidad: capturas JPEG por CDP, armadas después con ffmpeg
  const dir = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'vtabla-'));
  const cdp = await page.context().newCDPSession(page);
  const frames = [];
  cdp.on('Page.screencastFrame', async (f) => {
    const n = frames.length;
    const file = path.join(dir, `f${String(n).padStart(6, '0')}.jpg`);
    fs.writeFileSync(file, Buffer.from(f.data, 'base64'));
    frames.push({ file, t: f.metadata.timestamp });
    cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {});
  });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: Math.round(VW * DPR), maxHeight: Math.round(VH * DPR), everyNthFrame: 1 });

  const w = (ms) => page.waitForTimeout(ms);
  const move = (sel, ms) => page.evaluate(([s, m]) => window.vc.move(s, m), [sel, ms]);
  const click = (sel) => page.evaluate((s) => window.vc.click(s), sel);
  const key = (label, on) => page.evaluate(([l, o]) => window.vc.key(l, o), [label, on]);

  // --- Guion de la navegación (~30 s) ---
  await w(1500);
  await move('#el-roas', 1300); await w(350); await click('#el-roas'); await w(2600);
  await move('#panel .rx a[data-go="pv"]', 1000); await w(300); await click('#panel .rx a[data-go="pv"]'); await w(2300);
  await move('#el-xp', 700);
  for (let i = 0; i < 2; i++) { await key('→', true); await page.keyboard.press('ArrowRight'); await w(1100); }
  await key('', false); await w(400);
  await move('#q', 1100); await w(200); await click('#q'); await w(300);
  await page.keyboard.type('fatiga', { delay: 140 }); await w(900);
  await page.keyboard.press('Enter'); await w(2300);
  await page.evaluate(() => { const q = document.getElementById('q'); q.value = ''; q.dispatchEvent(new Event('input')); });
  await move('.chip[data-k="Medición"]', 1000); await w(250); await click('.chip[data-k="Medición"]'); await w(1300);
  await move('#el-in', 900); await w(300); await click('#el-in'); await w(2500);
  await move('.chip[data-k="Medición"]', 900); await w(200); await click('.chip[data-k="Medición"]'); await w(600);
  await move('#el-wa', 1200); await w(300); await click('#el-wa'); await w(2000);
  await move('#panel .full', 1000); await w(2500);

  await cdp.send('Page.stopScreencast');
  await browser.close();

  // Arma el video respetando el tiempo real de cada captura
  const list = frames.map((f, i) => `file '${f.file}'\nduration ${((frames[i + 1]?.t ?? f.t + 1 / FPS) - f.t).toFixed(4)}`).join('\n');
  fs.writeFileSync(path.join(dir, 'lista.txt'), list + `\nfile '${frames.at(-1).file}'\n`);
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', path.join(dir, 'lista.txt'),
    '-vf', `fps=${FPS},scale=${OUT_W}:${OUT_H}:flags=lanczos`, '-c:v', 'libx264', '-preset', 'slow', '-crf', '14', '-pix_fmt', 'yuv444p', path.join(dir, 'base.mp4')]);
  if (GIF) {
    // GIF: 15 cuadros por segundo y paleta propia, para que pese poco y los colores de las capas se mantengan
    execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', path.join(dir, 'base.mp4'),
      '-vf', `fps=15,scale=${OUT_W}:${OUT_H}:flags=lanczos,split[a][b];[a]palettegen=max_colors=256:stats_mode=full[p];[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle`, OUT]);
  }
  {
    // Siempre se guarda también el MP4 (colores exactos y mucho más liviano). El MP4 exige medidas pares: 1875 → 1876
    const mp4 = GIF ? OUT.replace(/\.gif$/, '.mp4') : OUT;
    execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', path.join(dir, 'base.mp4'),
      '-vf', `scale=${OUT_W + (OUT_W % 2)}:${OUT_H + (OUT_H % 2)}:flags=lanczos`, '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', mp4]);
  }
  fs.rmSync(dir, { recursive: true, force: true });
  console.log(`Listo: ${OUT} (${frames.length} capturas)`);
})();
