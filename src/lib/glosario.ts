// Glosario de marketing, datos e IA: junta los términos de src/data/glosario/*.json y los 66 elementos de la tabla.
import { ELEMENTOS } from './tabla';

interface Crudo {
  t: string; // término
  d: string; // definición
  u: string; // para qué sirve
  a?: string[]; // otros nombres
  p?: string; // plataforma o empresa
  e?: string; // estado (beta, anunciado…)
  f?: string; // fuente oficial
}

export interface Termino {
  termino: string;
  slug: string;
  url: string;
  categoria: string;
  catSlug: string;
  definicion: string;
  uso: string;
  alias: string[];
  plataforma?: string;
  logo?: string;
  estado?: string;
  fuente?: string;
  letra: string;
  /** Viene de la Tabla periódica: su ficha está en /tabla/elemento/… */
  tabla?: { simbolo: string; color: string };
  relacionados: Termino[];
}

export const CATEGORIAS: Record<string, string> = {
  'ia-plataformas': 'IA en plataformas',
  ia: 'Inteligencia artificial',
  metricas: 'Métricas',
  medicion: 'Medición y datos',
  audiencias: 'Audiencias',
  creatividad: 'Creatividad',
  campanas: 'Campañas y medios',
  seo: 'SEO, AEO y GEO',
  contenido: 'Contenido y redes',
  crm: 'CRM y ventas',
  ecommerce: 'Ecommerce',
  estrategia: 'Estrategia y marca',
  apps: 'Apps y mobile',
  datos: 'Datos y estadística',
  web: 'Web y UX',
  plataformas: 'Plataformas y formatos',
  medios: 'Medios tradicionales',
  martech: 'Herramientas martech',
  investigacion: 'Investigación de mercado',
  finanzas: 'Finanzas para marketers',
  'b2b-pr': 'B2B y relaciones públicas',
  tabla: 'Tabla periódica',
};

// Color de cada categoría (puntos, franjas y tarjetas del glosario)
export const COLORES: Record<string, string> = {
  'ia-plataformas': '#7c5cff',
  ia: '#a855f7',
  metricas: '#10b981',
  medicion: '#f97316',
  audiencias: '#8b5cf6',
  creatividad: '#ec4899',
  campanas: '#f59e0b',
  seo: '#0ea5e9',
  contenido: '#e11d48',
  crm: '#14b8a6',
  ecommerce: '#22c55e',
  estrategia: '#245ce6',
  apps: '#06b6d4',
  datos: '#64748b',
  web: '#3b82f6',
  plataformas: '#6366f1',
  medios: '#d97706',
  martech: '#0891b2',
  investigacion: '#84cc16',
  finanzas: '#059669',
  'b2b-pr': '#db2777',
  tabla: '#94a3b8',
};

// Términos para empezar (se muestran destacados en la portada del glosario)
export const DESTACADOS = [
  'AI Max para Search', 'Advantage+', 'Andromeda', 'Smart+', 'Hoyo negro', 'Incrementalidad', 'POAS', 'LLM', 'RAG',
  'Agente de IA', 'GEO', 'AI Overviews', 'Customer journey', 'Marketing mix modeling',
];

// Logo de cada plataforma (public/img/logos/)
const LOGOS: [RegExp, string][] = [
  [/google ads/i, 'googleads'],
  [/merchant|google/i, 'google'],
  [/meta/i, 'meta'],
  [/tiktok/i, 'tiktok'],
  [/linkedin/i, 'linkedin'],
  [/pinterest/i, 'pinterest'],
  [/amazon/i, 'amazon'],
  [/openai/i, 'openai'],
  [/perplexity/i, 'perplexity'],
  [/spotify/i, 'spotify'],
];

export const slugify = (t: string) =>
  t
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const letraDe = (t: string) => {
  const c = t.normalize('NFD').replace(/[̀-ͯ]/g, '').charAt(0).toUpperCase();
  return /[A-Z]/.test(c) ? c : '#';
};

const archivos = import.meta.glob<{ default: Crudo[] }>('../data/glosario/*.json', { eager: true });

const propios: Termino[] = Object.entries(archivos).flatMap(([ruta, mod]) => {
  const catSlug = ruta.split('/').pop()!.replace('.json', '');
  return mod.default.map((x) => {
    const slug = slugify(x.t);
    const logo = x.p ? LOGOS.find(([re]) => re.test(x.p!))?.[1] : undefined;
    return {
      termino: x.t,
      slug,
      url: `/glosario/${slug}/`,
      categoria: CATEGORIAS[catSlug] ?? catSlug,
      catSlug,
      definicion: x.d,
      uso: x.u,
      alias: x.a ?? [],
      plataforma: x.p,
      logo: logo ? `/img/logos/${logo}.png` : undefined,
      estado: x.e,
      fuente: x.f,
      letra: letraDe(x.t),
      relacionados: [],
    };
  });
});

const deTabla: Termino[] = ELEMENTOS.map((e) => ({
  termino: e.nombre,
  slug: slugify(e.nombre),
  url: e.url,
  categoria: CATEGORIAS.tabla,
  catSlug: 'tabla',
  definicion: e.que_es,
  uso: e.como_se_mide,
  alias: e.simbolo !== e.nombre ? [e.simbolo] : [],
  letra: letraDe(e.nombre),
  tabla: { simbolo: e.simbolo, color: e.capa.color },
  relacionados: [],
}));

const orden = new Intl.Collator('es', { sensitivity: 'base', numeric: true });
export const TERMINOS: Termino[] = [...propios, ...deTabla].sort((a, b) => orden.compare(a.termino, b.termino));

// Relacionados: términos que se mencionan en la definición, más otros de la misma categoría
const escapar = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const patrones = TERMINOS.map((t) => ({
  t,
  re: new RegExp(
    `(?<![\\p{L}\\p{N}])(?:${[t.termino, ...t.alias].filter((n) => n.length >= 3).map(escapar).join('|')})(?![\\p{L}\\p{N}])`,
    'iu',
  ),
}));
for (const t of TERMINOS) {
  const texto = `${t.definicion} ${t.uso}`;
  const mencionados = patrones.filter((p) => p.t !== t && p.re.test(texto)).map((p) => p.t);
  // Primero los de la misma plataforma, después el resto de la categoría
  const mismos = TERMINOS.filter((o) => o !== t && o.catSlug === t.catSlug && !mencionados.includes(o)).sort(
    (x, y) => Number(!!t.plataforma && y.plataforma === t.plataforma) - Number(!!t.plataforma && x.plataforma === t.plataforma),
  );
  const misma = mismos.filter((o) => t.plataforma && o.plataforma === t.plataforma);
  const otros = mismos.filter((o) => !misma.includes(o));
  // Vecinos de categoría elegidos de forma estable según el término
  const k = t.slug.length % Math.max(1, otros.length);
  t.relacionados = [...mencionados, ...misma, ...otros.slice(k), ...otros.slice(0, k)].slice(0, 8);
}

export const PROPIOS = TERMINOS.filter((t) => !t.tabla);
export const LETRAS = [...new Set(TERMINOS.map((t) => t.letra))].sort((a, b) => (a === '#' ? 1 : b === '#' ? -1 : a.localeCompare(b)));
