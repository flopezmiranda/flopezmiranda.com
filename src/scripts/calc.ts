// Lógica compartida de las calculadoras: lee los campos del formulario, calcula y escribe los resultados.
const clpFmt = new Intl.NumberFormat('es-CL', { maximumFractionDigits: 0 });
const numFmt = new Intl.NumberFormat('es-CL', { maximumFractionDigits: 1 });
const ok = (n: number) => Number.isFinite(n) && !Number.isNaN(n);

export const clp = (n: number) => (ok(n) ? `$${clpFmt.format(Math.round(n))}` : '—');
export const num = (n: number) => (ok(n) ? numFmt.format(n) : '—');
export const ent = (n: number) => (ok(n) ? clpFmt.format(Math.ceil(n)) : '—');
export const pct = (n: number) => (ok(n) ? `${numFmt.format(n * 100)}%` : '—');
export const veces = (n: number) => (ok(n) ? `${new Intl.NumberFormat('es-CL', { maximumFractionDigits: 2 }).format(n)}x` : '—');

export type Salida = Record<string, string | undefined> & { _veredicto?: string; _tono?: 'ok' | 'warn' | 'bad' };

/** Conecta el formulario con ese id a su función de cálculo. Los campos se leen por su atributo name
 *  y los resultados se escriben en los elementos [data-out="nombre"] dentro de [data-for="id"]. */
export function calculadora(id: string, calcular: (v: Record<string, number>) => Salida) {
  const form = document.getElementById(id) as HTMLFormElement | null;
  if (!form) return;
  const salida = document.querySelector(`[data-for="${id}"]`) ?? document;
  const correr = () => {
    const v: Record<string, number> = {};
    for (const el of Array.from(form.elements) as HTMLInputElement[]) {
      if (!el.name || ((el.type === 'radio' || el.type === 'checkbox') && !el.checked)) continue;
      v[el.name] = parseFloat(String(el.value).replace(',', '.'));
    }
    const r = calcular(v);
    for (const [k, texto] of Object.entries(r)) {
      if (k.startsWith('_')) continue;
      salida.querySelectorAll(`[data-out="${k}"]`).forEach((out) => (out.textContent = texto ?? '—'));
    }
    const ver = salida.querySelector('[data-out="_veredicto"]') as HTMLElement | null;
    if (ver) {
      ver.textContent = r._veredicto ?? '';
      ver.hidden = !r._veredicto;
      if (r._tono) ver.dataset.tone = r._tono;
    }
  };
  form.addEventListener('input', correr);
  // Un evento en GA4 la primera vez que alguien cambia un dato
  form.addEventListener('input', () => (window as unknown as { evento?: (n: string, d: object) => void }).evento?.('calculadora_uso', { calculadora: id }), { once: true });
  form.addEventListener('submit', (e) => e.preventDefault());
  correr();
}
