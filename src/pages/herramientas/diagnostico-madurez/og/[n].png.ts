// Genera /herramientas/diagnostico-madurez/og/general.png y una imagen por cada puntaje (0.png a 100.png).
import type { APIRoute, GetStaticPaths } from 'astro';
import { imagenDiagnostico } from '../../../../lib/diagnostico-og';

export const getStaticPaths: GetStaticPaths = () => [
  { params: { n: 'general' }, props: { puntaje: null } },
  ...Array.from({ length: 101 }, (_, i) => ({ params: { n: String(i) }, props: { puntaje: i } })),
];

export const GET: APIRoute = async ({ props }) => {
  const png = await imagenDiagnostico((props as { puntaje: number | null }).puntaje);
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
