// Imágenes para compartir (1200×630) del diagnóstico: una general y una por cada puntaje de 0 a 100.
import fs from 'node:fs';
import path from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { NIVELES_DIAG, nivelDe, PREGUNTAS } from '../data/diagnostico';

const NAVY = '#0b1b3a', CYAN = '#00b3ff', BLUE = '#245ce6', SOFT = '#9fb0cc', LINE = '#1f3352';
const dir = path.join(process.cwd(), 'node_modules/@fontsource');
const font = (file: string, name: string, weight: 500 | 700 | 800) => ({ name, data: fs.readFileSync(path.join(dir, file)), weight, style: 'normal' as const });
let fonts: ReturnType<typeof font>[] | null = null;
const getFonts = () =>
  (fonts ??= [font('poppins/files/poppins-latin-800-normal.woff', 'P', 800), font('poppins/files/poppins-latin-700-normal.woff', 'P', 700), font('inter/files/inter-latin-500-normal.woff', 'I', 500)]);

type Node = { type: string; props: { style?: Record<string, unknown>; children?: unknown } };
const h = (style: Record<string, unknown>, ...children: unknown[]): Node => ({
  type: 'div',
  props: { style: { display: 'flex', boxSizing: 'border-box', ...style }, children: children.length === 1 ? children[0] : children },
});

async function render(tree: Node) {
  const svg = await satori(tree as never, { width: 1200, height: 630, fonts: getFonts() });
  return new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
}

/** Escala 0–100 con los seis niveles y, si hay puntaje, un marcador */
function escala(puntaje: number | null) {
  const tramos = NIVELES_DIAG.map((n, i) => ({ ...n, hasta: NIVELES_DIAG[i + 1]?.desde ?? 101 }));
  const actual = puntaje === null ? null : nivelDe(puntaje);
  return h({ flexDirection: 'column', width: '100%', gap: 10 },
    h({ width: '100%', gap: 6 },
      ...tramos.map((t) =>
        h({ width: `${t.hasta - t.desde}%`, height: 14, borderRadius: 7, background: actual && t.nombre === actual.nombre ? CYAN : actual && t.desde < actual.desde ? '#2b5fae' : LINE }))),
    h({ width: '100%', gap: 6 },
      ...tramos.map((t) =>
        h({ width: `${t.hasta - t.desde}%`, fontFamily: 'I', fontSize: 15, color: actual && t.nombre === actual.nombre ? '#ffffff' : SOFT }, t.nombre))));
}

const pie = (texto: string) =>
  h({ width: '100%', justifyContent: 'space-between', alignItems: 'center', fontFamily: 'I', fontSize: 22, color: SOFT },
    h({ alignItems: 'center', gap: 14 },
      h({ width: 40, height: 40, borderRadius: 20, background: BLUE, color: '#fff', fontFamily: 'P', fontWeight: 800, fontSize: 16, alignItems: 'center', justifyContent: 'center' }, 'FL'),
      h({ color: '#ffffff', fontFamily: 'P', fontWeight: 700 }, 'Felipe López Miranda')),
    h({}, texto));

export async function imagenDiagnostico(puntaje: number | null) {
  const marco = (...hijos: unknown[]) =>
    h({ width: 1200, height: 630, background: NAVY, padding: '56px 64px', flexDirection: 'column', justifyContent: 'space-between', color: '#ffffff' }, ...hijos);
  const kicker = h({ fontFamily: 'P', fontWeight: 700, fontSize: 20, letterSpacing: '0.14em', color: CYAN }, 'DIAGNÓSTICO DE MADUREZ EN PERFORMANCE MARKETING');

  if (puntaje === null) {
    return render(marco(
      h({ flexDirection: 'column', gap: 18 },
        kicker,
        h({ fontFamily: 'P', fontWeight: 800, fontSize: 68, lineHeight: 1.05, letterSpacing: '-0.02em', maxWidth: 980 }, '¿Cuánto sabes realmente de performance marketing?'),
        h({ fontFamily: 'I', fontSize: 28, color: SOFT }, `${PREGUNTAS.length} casos reales · algunos capciosos · puntaje de 0 a 100`)),
      escala(null),
      pie('flopezmiranda.com/herramientas')));
  }

  const n = nivelDe(puntaje);
  return render(marco(
    h({ flexDirection: 'column', gap: 6 },
      kicker,
      h({ alignItems: 'flex-end', gap: 28, marginTop: 10 },
        h({ alignItems: 'flex-end' },
          h({ fontFamily: 'P', fontWeight: 800, fontSize: 190, lineHeight: 0.9, color: CYAN, letterSpacing: '-0.04em' }, String(puntaje)),
          h({ fontFamily: 'P', fontWeight: 700, fontSize: 56, color: SOFT, marginBottom: 14, marginLeft: 8 }, '/100')),
        h({ flexDirection: 'column', marginBottom: 18 },
          h({ fontFamily: 'I', fontSize: 26, color: SOFT }, 'Mi nivel'),
          h({ fontFamily: 'P', fontWeight: 800, fontSize: 60, lineHeight: 1 }, n.nombre)))),
    escala(puntaje),
    pie('¿Cuánto sacas tú? flopezmiranda.com')));
}
