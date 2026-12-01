// Enlaces internos automáticos: la primera vez que un escrito menciona un concepto de la Tabla periódica
// (ROAS, Conversions API, fase de aprendizaje...), se enlaza a la página de ese elemento.
// Lo usan los escritos del blog (al final del build, en astro.config.mjs) y las publicaciones de LinkedIn.

/** [expresión, slug del elemento, ¿distingue mayúsculas?]. Las frases largas van antes que las cortas. */
export const TERMINOS = [
  ['Conversions API|API de conversiones|CAPI', 'ca', false],
  ['conversiones offline|conversión offline|ventas offline', 'of', false],
  ['valor de conversión|valores de conversión', 'vc', false],
  ['eventos? de conversión', 'ev', false],
  ['píxel de Meta|píxel de Facebook|píxel|pixel de Meta', 'px', false],
  ['calidad de la señal|calidad de señal', 'cs', false],
  ['retargeting|remarketing', 'rt', false],
  ['audiencias? personalizadas?|custom audiences?', 'ac', false],
  ['audiencias? similares|lookalikes?', 'lk', false],
  ['segmentación amplia', 'br', false],
  ['Advantage\\+ Audience|audiencias? automáticas?', 'aa', false],
  ['first[- ]party data|datos propios|datos de primera mano', 'dp', false],
  ['clean rooms?', 'cl', false],
  ['llamados? a la acción|call to action', 'ct', false],
  ['UGC|contenido generado por (?:los )?usuarios', 'ug', true],
  ['ángulos? creativos?', 'ag', false],
  ['testing creativo|tests? creativos?', 'ts', false],
  ['fatiga creativa|fatiga publicitaria', 'fa', false],
  ['diversidad creativa', 'di', false],
  ['IA generativa|creatividad generativa', 'ga', false],
  ['fase de aprendizaje|learning phase', 'fl', false],
  ['puja por valor|ROAS objetivo|tROAS|value[- ]based bidding', 'pv', false],
  ['estrategias? de puja', 'pj', false],
  ['estructura consolidada|consolidar campañas|consolidación de campañas', 'ec', false],
  ['landing pages?|páginas? de destino', 'lp', false],
  ['experimentación continua', 'xp', false],
  ['agentes de IA|agentes de optimización', 'ia', false],
  ['CPM', 'cpm', true],
  ['CTR', 'ctr', true],
  ['CPC', 'cpc', true],
  ['tasa de conversión|CVR', 'cvr', false],
  ['CPA|costo por adquisición', 'cpa', false],
  ['ROAS', 'roas', true],
  ['CAC', 'cac', true],
  ['LTV|CLV|valor de vida del cliente|lifetime value', 'ltv', false],
  ['MER', 'mer', true],
  ['payback|período de recuperación', 'pb', false],
  ['parámetros UTM|UTMs?', 'ut', false],
  ['Google Analytics|GA4', 'an', false],
  ['atribución de último clic|último clic|last click', 'lc', false],
  ['ventanas? de atribución', 'vw', false],
  ['atribución multitoque|multi-touch', 'mt', false],
  ['server[- ]side|del lado del servidor', 'tg', false],
  ['incrementalidad', 'in', false],
  ['grupos? de control|holdout', 'hd', false],
  ['marketing mix modeling|MMM', 'mm', false],
  ['triangulación', 'tn', false],
  ['Meta Ads|Facebook Ads', 'me', false],
  ['Google Ads', 'go', false],
  ['YouTube', 'yt', false],
  ['TikTok', 'tk', false],
  ['LinkedIn Ads', 'li', false],
  ['retail media', 'rm', false],
  ['WhatsApp', 'wa', false],
  ['motores de respuesta|ChatGPT|Perplexity', 'ai', false],
].map(([expr, slug, mayus]) => ({
  slug,
  re: new RegExp(`(?<![\\p{L}\\p{N}_])(?:${expr})(?![\\p{L}\\p{N}_])`, mayus ? 'u' : 'iu'),
}));

export const MAX_ENLACES = 8;
const SALTAR = new Set(['a', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'code', 'pre', 'script', 'style', 'button', 'figcaption']);
export const urlElemento = (slug) => `/tabla/elemento/${slug}/`;

/** ¿El texto menciona el elemento? (para el índice inverso "Dónde lo explico") */
export function menciona(texto, slug) {
  return TERMINOS.some((t) => t.slug === slug && t.re.test(texto));
}

/** Corta un texto en trozos [texto, {slug, match}, texto...] enlazando la primera mención de cada término aún no usado. */
function trozar(texto, estado) {
  const salida = [];
  let resto = texto;
  while (estado.n < MAX_ENLACES) {
    let mejor = null;
    for (const t of TERMINOS) {
      if (estado.usados.has(t.slug)) continue;
      const m = t.re.exec(resto);
      if (m && (!mejor || m.index < mejor.m.index)) mejor = { t, m };
    }
    if (!mejor) break;
    const { t, m } = mejor;
    if (m.index > 0) salida.push(resto.slice(0, m.index));
    salida.push({ slug: t.slug, texto: m[0] });
    estado.usados.add(t.slug);
    estado.n++;
    resto = resto.slice(m.index + m[0].length);
  }
  if (resto) salida.push(resto);
  return salida;
}

const nuevoEstado = (excluir = []) => ({ usados: new Set(excluir), n: 0 });

/** Para HTML ya armado (publicaciones de LinkedIn). */
export function enlazarHtml(html, { excluir = [] } = {}) {
  const estado = nuevoEstado(excluir);
  const pila = [];
  return html
    .split(/(<[^>]+>)/)
    .map((tok) => {
      if (tok.startsWith('<')) {
        const m = tok.match(/^<\/?([a-zA-Z0-9]+)/);
        if (m) {
          const tag = m[1].toLowerCase();
          if (SALTAR.has(tag)) {
            if (tok.startsWith('</')) pila.pop();
            else if (!tok.endsWith('/>')) pila.push(tag);
          }
        }
        return tok;
      }
      if (pila.length || !tok.trim()) return tok;
      return trozar(tok, estado)
        .map((x) => (typeof x === 'string' ? x : `<a class="term" href="${urlElemento(x.slug)}">${x.texto}</a>`))
        .join('');
    })
    .join('');
}
