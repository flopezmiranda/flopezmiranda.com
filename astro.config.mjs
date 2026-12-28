// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import { execSync } from 'node:child_process';

const SITE = 'https://flopezmiranda.com';
// Fecha de la última revisión de las páginas fijas (inicio, sobre mí, legales…). Cámbiala al editarlas.
const PAGES_UPDATED = '2026-11-07';

// --- Fechas reales para el sitemap (Bing y Google las usan para decidir qué volver a rastrear) ---
const blogDir = './src/content/blog';
const gitFecha = (archivo) => {
  try {
    return execSync(`git log -1 --format=%cs -- "${archivo}"`).toString().trim() || undefined;
  } catch {
    return undefined;
  }
};
const articles = fs
  .readdirSync(blogDir)
  .filter((f) => /\.mdx?$/.test(f))
  .map((f) => {
    const fm = fs.readFileSync(`${blogDir}/${f}`, 'utf8').split('---')[1] ?? '';
    const get = (k) => fm.match(new RegExp(`^${k}:\\s*'?([^'\\n]+)'?`, 'm'))?.[1]?.trim();
    return {
      path: `/blog/${f.replace(/\.mdx?$/, '')}/`,
      // La más reciente entre la fecha del artículo y su último cambio en GitHub (una nota nueva con fecha antigua cuenta como reciente)
      date: [get('updatedDate') ?? get('pubDate'), gitFecha(`${blogDir}/${f}`)].filter(Boolean).sort().at(-1),
      draft: get('draft') === 'true',
      exclusive: get('exclusive') === 'true',
    };
  })
  .filter((a) => !a.draft);
const hasPosts = articles.length > 0;

const readJson = (f) => (fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : []);
const posts = [...readJson('./src/data/linkedin-manual-posts.json'), ...readJson('./src/data/linkedin-posts.json')].filter((p) => p.recent);
const tagSlug = (t) => t.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-');
const latest = (dates) => dates.filter(Boolean).sort().at(-1);

const lastmod = new Map();
const priority = new Map();
for (const a of articles) {
  lastmod.set(a.path, a.date);
  priority.set(a.path, a.exclusive ? 0.9 : 0.7);
}
for (const p of posts) {
  if (!p.slug) continue;
  lastmod.set(`/linkedin/${p.slug}/`, p.date);
  priority.set(`/linkedin/${p.slug}/`, 0.5);
}
const tagDates = {};
for (const p of posts) for (const t of p.tags ?? []) tagDates[tagSlug(t)] = latest([tagDates[tagSlug(t)], p.date]);
for (const [slug, date] of Object.entries(tagDates)) lastmod.set(`/linkedin/tema/${slug}/`, date);
const latestPost = latest(posts.map((p) => p.date));
const latestArticle = latest(articles.map((a) => a.date));
lastmod.set('/linkedin/', latestPost);
lastmod.set('/blog/', latestArticle);

priority.set('/', 1.0);

// --- Páginas fijas (herramientas, guías, sobre mí…): la fecha del último cambio de su archivo en GitHub ---
const fechaGit = (path) => {
  const base = `src/pages${path.replace(/\/$/, '')}`;
  const archivo = [`${base}.astro`, `${base}/index.astro`].find((f) => fs.existsSync(f));
  if (!archivo) return undefined;
  try {
    return execSync(`git log -1 --format=%cs -- "${archivo}"`).toString().trim() || undefined;
  } catch {
    return undefined;
  }
};
lastmod.set('/', latest([latestPost, latestArticle, fechaGit('/'), PAGES_UPDATED]));
// --- Tabla periódica: la fecha es la del último cambio del archivo de datos en GitHub ---
let tablaUpdated = PAGES_UPDATED;
try {
  tablaUpdated = execSync('git log -1 --format=%cs -- src/data/tabla-periodica.json src/pages/tabla').toString().trim() || PAGES_UPDATED;
} catch {}
const tabla = JSON.parse(fs.readFileSync('./src/data/tabla-periodica.json', 'utf8'));
lastmod.set('/tabla/', tablaUpdated);
lastmod.set('/tabla/sobre-la-tabla/', tablaUpdated);
priority.set('/tabla/', 0.9);
priority.set('/tabla/sobre-la-tabla/', 0.6);
for (const e of tabla.elementos) {
  const slug = (e.slug ?? e.simbolo).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  lastmod.set(`/tabla/elemento/${slug}/`, tablaUpdated);
  priority.set(`/tabla/elemento/${slug}/`, 0.7);
}
for (const p of ['/blog/', '/linkedin/', '/sobre-mi/', '/guias/', '/herramientas/', '/glosario/']) priority.set(p, 0.8);
// Glosario: la fecha es la del último cambio de sus datos en GitHub
let glosarioUpdated = PAGES_UPDATED;
try {
  glosarioUpdated = execSync('git log -1 --format=%cs -- src/data/glosario src/pages/glosario src/lib/glosario.ts').toString().trim() || new Date().toISOString().slice(0, 10);
} catch {}
for (const p of ['diagnostico-madurez', 'calculadora-hoyo-negro', 'calculadora-roas', 'calculadora-cac-ltv', 'calculadora-presupuesto', 'calculadora-test-ab']) priority.set(`/herramientas/${p}/`, 0.7);
for (const p of ['/privacidad/', '/cookies/', '/terminos/']) priority.set(p, 0.2);

import { enlazarHtml } from './src/lib/enlaces.mjs';

export default defineConfig({
  site: SITE,
  trailingSlash: 'ignore',
  integrations: [
    mdx(),
    {
      // Enlaces automáticos a la Tabla periódica dentro del cuerpo de cada escrito (ver src/lib/enlaces.mjs)
      name: 'enlaces-tabla',
      hooks: {
        'astro:build:done': ({ dir }) => {
          const base = new URL('blog/', dir);
          if (!fs.existsSync(base)) return;
          for (const slug of fs.readdirSync(base)) {
            const file = new URL(`${slug}/index.html`, base);
            if (!fs.existsSync(file)) continue;
            const html = fs.readFileSync(file, 'utf8');
            const nuevo = html.replace(/<!--enlaces:inicio-->([\s\S]*?)<!--enlaces:fin-->/, (_, cuerpo) => enlazarHtml(cuerpo));
            if (nuevo !== html) fs.writeFileSync(file, nuevo);
          }
        },
      },
    },
    sitemap({
      filter: (page) => (hasPosts || !page.includes('/blog/')) && !page.includes('/diagnostico-madurez/resultado/') &&
        // Fichas cortas del glosario y de la tabla: siguen en el sitio, pero fuera de Google (calidad para AdSense)
        !/\/glosario\/[^/]+\/$/.test(page) && !page.includes('/tabla/elemento/'),
      serialize: (item) => {
        const path = new URL(item.url).pathname;
        const date = lastmod.get(path) ?? (path.startsWith('/glosario/') ? glosarioUpdated : undefined) ?? fechaGit(path) ?? PAGES_UPDATED;
        return { ...item, lastmod: new Date(date).toISOString(), priority: priority.get(path) ?? (path.startsWith('/glosario/') ? 0.5 : 0.6) };
      },
    }),
  ],
});
