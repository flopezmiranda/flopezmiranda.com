// Menú principal del sitio. Cada categoría tiene su página general (href) y sus subcategorías (items).
// Para agregar una página al menú, súmala a "items" de su categoría.
import { LINKEDIN_URL } from '../consts';

export type MenuItem = { href: string; label: string; text?: string; external?: boolean; tag?: string };
export type MenuSection = { label: string; href: string; external?: boolean; blurb: string; cta: string; items: MenuItem[] };

export const MENU: MenuSection[] = [
  {
    label: 'Tabla',
    blurb: 'Los conceptos clave del performance marketing, ordenados como una tabla periódica.',
    cta: 'Ver la tabla',
    href: '/tabla/',
    items: [
      { href: '/tabla/', label: 'Tabla periódica del performance', tag: 'Tp', text: 'Los conceptos clave, por capa y nivel de madurez.' },
      { href: '/tabla/sobre-la-tabla/', label: 'Cómo leer la tabla', tag: '?', text: 'Qué significa cada color, capa y símbolo.' },
      { href: '/glosario/', label: 'Glosario de marketing, datos e IA', tag: 'Gl', text: 'Cada término explicado en simple.' },
    ],
  },
  {
    label: 'Guías',
    blurb: 'Guías exclusivas y profundas sobre Meta, Google Ads e IA, listas para aplicar.',
    cta: 'Ver todas las guías',
    href: '/guias/',
    items: [
      { href: '/guias/', label: 'Todas las guías', tag: '★', text: 'Guías, funnels y recursos listos para usar.' },
      { href: '/blog/guia-meta-andromeda-como-entrenar-al-algoritmo/', label: 'Meta Andromeda', tag: 'Me', text: 'Cómo entrenar al algoritmo de Meta para vender más.' },
      { href: '/blog/guia-ai-max-y-performance-max-google-ads/', label: 'AI Max y Performance Max', tag: 'Gg', text: 'Google Ads cuando la IA decide.' },
      { href: '/blog/tiempos-de-aprendizaje-y-senales-que-prioriza-la-ia/', label: 'Tiempos de aprendizaje y señales', tag: 'Ti', text: 'Por qué tus campañas con IA necesitan paciencia.' },
    ],
  },
  {
    label: 'Herramientas',
    blurb: 'Calculadoras y diagnósticos gratuitos para decidir con números, no con intuición.',
    cta: 'Ver todas las herramientas',
    href: '/herramientas/',
    items: [
      { href: '/herramientas/', label: 'Todas las herramientas', tag: '★', text: 'Calculadoras y diagnósticos gratuitos.' },
      { href: '/herramientas/diagnostico-madurez/', label: 'Diagnóstico de madurez', tag: 'Dx', text: 'Qué tan preparado está tu marketing.' },
      { href: '/herramientas/calculadora-hoyo-negro/', label: 'Calculadora de hoyo negro', tag: 'Hn', text: 'Las ventas que la plataforma no ve.' },
      { href: '/herramientas/calculadora-roas/', label: 'Calculadora de ROAS', tag: 'RO', text: 'El ROAS mínimo para no perder plata.' },
      { href: '/herramientas/calculadora-cac-ltv/', label: 'Calculadora de CAC y LTV', tag: 'LTV', text: 'Cuánto cuesta y cuánto deja un cliente.' },
      { href: '/herramientas/calculadora-presupuesto/', label: 'Calculadora de presupuesto', tag: '$', text: 'Cuánto invertir para llegar a tu meta.' },
      { href: '/herramientas/calculadora-test-ab/', label: 'Calculadora de test A/B', tag: 'A/B', text: 'Cuántos visitantes necesita tu test.' },
    ],
  },
  {
    label: 'Escritos',
    blurb: 'Artículos, newsletter y análisis semanales sobre marketing, datos e IA.',
    cta: 'Ver todos los escritos',
    href: '/blog/',
    items: [
      { href: '/blog/', label: 'Todos los escritos', tag: '★', text: 'Artículos y newsletter, ordenados por tema.' },
      { href: '/blog/?cat=Performance', label: 'Performance marketing', tag: 'Pf', text: 'Meta Ads, Google Ads e inversión en medios.' },
      { href: '/blog/?cat=Datos', label: 'Datos y analítica', tag: 'Da', text: 'Funnels, señales y métricas que explican el negocio.' },
      { href: '/blog/?cat=IA', label: 'Inteligencia artificial', tag: 'IA', text: 'IA aplicada a las campañas.' },
      { href: '/blog/?cat=Branding%20y%20contenido', label: 'Branding y contenido', tag: 'Br', text: 'Marcas con algo que decir.' },
      { href: '/blog/?cat=Newsletter', label: 'Newsletter', tag: 'Nw', text: 'Todas las ediciones.' },
      { href: '/linkedin/', label: 'Publicaciones de LinkedIn', tag: 'in', text: 'Los análisis cortos de cada semana.' },
    ],
  },
  {
    label: 'Podcast',
    blurb: 'Efecto Podcast: conversaciones con líderes de marketing, IA y negocios.',
    cta: 'Ir a Efecto Podcast',
    href: 'https://efectopodcast.com/',
    external: true,
    items: [
      { href: 'https://efectopodcast.com/', label: 'Efecto Podcast', tag: '▶', text: 'Conversaciones sobre marketing, IA y negocios.', external: true },
      { href: 'https://efectopodcast.com/guias/', label: 'Guías del podcast', tag: 'Gu', text: 'Lo que aprendimos de los invitados.', external: true },
      { href: 'https://efectopodcast.com/invitados/', label: 'Invitados', tag: 'In', text: 'Líderes y fundadores que pasaron por el estudio.', external: true },
    ],
  },
  {
    label: 'Sobre mí',
    blurb: 'Quién soy, en qué trabajo y cómo contactarme.',
    cta: 'Conocer más',
    href: '/sobre-mi/',
    items: [
      { href: '/sobre-mi/', label: 'Sobre mí', tag: 'FL', text: 'Quién soy y en qué trabajo.' },
      { href: '/droneimagen/', label: 'DroneImagen', tag: 'Di', text: 'Banco de fotos aéreas de Chile.' },
      { href: '/contacto/', label: 'Contacto', tag: '@', text: 'Escríbeme.' },
      { href: LINKEDIN_URL, label: 'LinkedIn', tag: 'in', text: 'Sígueme en LinkedIn.', external: true },
    ],
  },
];
