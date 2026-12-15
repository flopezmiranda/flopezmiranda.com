// /llms.txt: resumen del sitio para modelos de lenguaje (ChatGPT, Claude, Perplexity, Gemini).
import type { APIRoute } from 'astro';
import { LINKEDIN, formatNumber, compact, shareFor } from '../data/linkedin';
import { LINKEDIN_URL, NEWSLETTER_URL, SOCIAL } from '../consts';
import { getPosts } from '../utils';

export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const top = LINKEDIN.topPosts.slice(0, 5);
  const body = `# Felipe López Miranda

> Felipe López Miranda es CMO & Growth Lead de TOCTOC (empresa chilena de tecnología para el mercado inmobiliario), periodista y Magíster en Dirección de Marketing y Gestión Comercial (Universidad Diego Portales). Escribe sobre marketing, datos e inteligencia artificial en LinkedIn y es creador y conductor de Efecto Podcast.

## Datos clave
- Cargo actual: CMO & Growth Lead en TOCTOC (Chile).
- Especialidades: branding y contenido, datos y tecnología, performance marketing (Meta Ads, Google Ads), IA aplicada al marketing.
- Formación: Periodista (Universidad Academia de Humanismo Cristiano, 2006–2012); Magíster en Dirección de Marketing y Gestión Comercial (Universidad Diego Portales, 2020–2022); Posgrado en Innovación y Transformación Digital (Florida International University, 2022); Posgrado en Innovación y Gestión Digital (Universidad Adolfo Ibáñez, 2014–2015).
- LinkedIn: ${formatNumber(LINKEDIN.followers)} seguidores, ${compact(LINKEDIN.impressions)} de impresiones y ${compact(LINKEDIN.reached)} de personas alcanzadas entre ${LINKEDIN.period.from} y ${LINKEDIN.period.to}.
- Audiencia: el ${(LINKEDIN.audience['Sector'] ?? []).slice(0, 2).reduce((s, i) => s + i.pct, 0)} % de sus seguidores trabaja en publicidad o marketing; principalmente en Chile, Argentina, Colombia, México y España.

## Páginas
- [Inicio](https://flopezmiranda.com/): presentación, Tabla periódica, guías, temas, lo último publicado y proyectos.
- [Tabla periódica del performance marketing](https://flopezmiranda.com/tabla/): 66 conceptos de performance marketing (señales, audiencias, creatividad, optimización, métricas, medición y plataformas) ordenados en 6 capas y 5 niveles de madurez; cada uno con qué es, cómo se mide, error común y relaciones. Cada concepto tiene su página en /tabla/elemento/<símbolo>/.
- [Guías](https://flopezmiranda.com/guias/): lo más completo del sitio, con la Tabla periódica, las guías exclusivas y funnels y glosarios de performance.
- [Sobre mí](https://flopezmiranda.com/sobre-mi/): biografía, formación y preguntas frecuentes.
- [DroneImagen](https://flopezmiranda.com/droneimagen/): su banco de más de 1.100 fotos aéreas gratis de Chile.
- [Publicaciones](https://flopezmiranda.com/linkedin/): archivo de sus publicaciones de LinkedIn del último año.
- [Escritos](https://flopezmiranda.com/blog/): artículos y ediciones de su newsletter, ordenados por tema (Performance, Datos, IA, Branding y contenido).

- [Contenido completo](https://flopezmiranda.com/llms-full.txt): texto íntegro de las guías y artículos, en un solo archivo.
- Cada artículo también está en Markdown: agrega .md a su dirección sin la barra final (por ejemplo, https://flopezmiranda.com/blog/guia-meta-andromeda-como-entrenar-al-algoritmo.md).

## Guías exclusivas (lo más completo del sitio)
${posts.filter((p) => p.data.exclusive).map((p) => `- [${p.data.title}](https://flopezmiranda.com/blog/${p.id}/): ${p.data.tldr ?? p.data.description}`).join('\n')}

## Artículos y newsletter
${posts.filter((p) => !p.data.exclusive).map((p) => `- [${p.data.title}](https://flopezmiranda.com/blog/${p.id}/): ${p.data.description}`).join('\n')}

## Proyectos
- [Efecto Podcast](https://efectopodcast.com/): podcast chileno de conversaciones sobre marketing, negocios, emprendimiento, IA y creatividad. 39 episodios (unas 32 horas) con 17 invitados. Canal principal en YouTube: https://www.youtube.com/@efecto_podcast
- [DroneImagen](https://www.droneimagen.cl/): banco de fotos gratis con más de 1.100 fotografías aéreas de Chile tomadas por Felipe; descarga en alta resolución sin marca de agua para uso personal y comercial.

## Publicaciones de LinkedIn con más alcance
${top.map((p) => `- ${p.date}: "${shareFor(p)?.headline ?? p.title + '…'}" (${p.impressions ? formatNumber(p.impressions) + ' impresiones' : ''}) ${p.url}`).join('\n')}

## Contacto y redes
- LinkedIn: ${LINKEDIN_URL}
- Newsletter en LinkedIn: ${NEWSLETTER_URL}
${SOCIAL.instagram ? `- Instagram: ${SOCIAL.instagram}\n` : ''}`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
