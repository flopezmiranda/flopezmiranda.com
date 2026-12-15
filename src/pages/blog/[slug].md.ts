// /blog/<slug>.md: cada artículo en Markdown limpio, para agentes y asistentes de IA.
import type { APIRoute, GetStaticPaths } from 'astro';
import { getPosts } from '../../utils';
import { SITE_URL } from '../../seo';

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getPosts();
  return posts.map((post) => ({ params: { slug: post.id }, props: { post } }));
};

export const GET: APIRoute = ({ props }) => {
  const { post } = props as { post: Awaited<ReturnType<typeof getPosts>>[number] };
  const d = post.data;
  const fecha = (x: Date) => x.toISOString().slice(0, 10);
  const partes = [
    `# ${d.title}`,
    '',
    `> ${d.description}`,
    '',
    `- Autor: Felipe López Miranda (${SITE_URL}/sobre-mi/)`,
    `- Publicado: ${fecha(d.pubDate)}${d.updatedDate ? ` · Actualizado: ${fecha(d.updatedDate)}` : ''}`,
    `- Tema: ${d.category}`,
    `- URL: ${SITE_URL}/blog/${post.id}/`,
    '',
    ...(d.tldr ? ['## Respuesta rápida', '', d.tldr, ''] : []),
    (post.body ?? '').replace(/\]\(\//g, `](${SITE_URL}/`).replace(/src="\//g, `src="${SITE_URL}/`).trim(),
    '',
    ...(d.faq.length ? ['## Preguntas frecuentes', '', ...d.faq.flatMap((f) => [`### ${f.q}`, '', f.a, ''])] : []),
  ];
  return new Response(partes.join('\n'), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
