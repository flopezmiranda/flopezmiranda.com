// Menú principal del sitio. Cada categoría tiene su página general (href) y sus subcategorías (items).
// Para agregar una página al menú, súmala a "items" de su categoría.
import { LINKEDIN_URL } from '../consts';

export type MenuItem = { href: string; label: string; text?: string; external?: boolean };
export type MenuSection = { label: string; href: string; external?: boolean; items: MenuItem[] };

export const MENU: MenuSection[] = [
  {
    label: 'Tabla',
    href: '/tabla/',
    items: [
      { href: '/tabla/', label: 'Tabla periódica del performance', text: 'Los conceptos clave, por capa y nivel de madurez.' },
      { href: '/tabla/sobre-la-tabla/', label: 'Cómo leer la tabla', text: 'Qué significa cada color, capa y símbolo.' },
      { href: '/glosario/', label: 'Glosario de marketing, datos e IA', text: 'Cada término explicado en simple.' },
    ],
  },
  {
    label: 'Guías',
    href: '/guias/',
    items: [
      { href: '/guias/', label: 'Todas las guías', text: 'Guías, funnels y recursos listos para usar.' },
      { href: '/blog/guia-meta-andromeda-como-entrenar-al-algoritmo/', label: 'Meta Andromeda', text: 'Cómo entrenar al algoritmo de Meta para vender más.' },
      { href: '/blog/guia-ai-max-y-performance-max-google-ads/', label: 'AI Max y Performance Max', text: 'Google Ads cuando la IA decide.' },
      { href: '/blog/tiempos-de-aprendizaje-y-senales-que-prioriza-la-ia/', label: 'Tiempos de aprendizaje y señales', text: 'Por qué tus campañas con IA necesitan paciencia.' },
    ],
  },
  {
    label: 'Herramientas',
    href: '/herramientas/',
    items: [
      { href: '/herramientas/', label: 'Todas las herramientas', text: 'Calculadoras y diagnósticos gratuitos.' },
      { href: '/herramientas/diagnostico-madurez/', label: 'Diagnóstico de madurez', text: 'Qué tan preparado está tu marketing.' },
      { href: '/herramientas/calculadora-hoyo-negro/', label: 'Calculadora de hoyo negro', text: 'Las ventas que la plataforma no ve.' },
      { href: '/herramientas/calculadora-roas/', label: 'Calculadora de ROAS', text: 'El ROAS mínimo para no perder plata.' },
      { href: '/herramientas/calculadora-cac-ltv/', label: 'Calculadora de CAC y LTV', text: 'Cuánto cuesta y cuánto deja un cliente.' },
      { href: '/herramientas/calculadora-presupuesto/', label: 'Calculadora de presupuesto', text: 'Cuánto invertir para llegar a tu meta.' },
      { href: '/herramientas/calculadora-test-ab/', label: 'Calculadora de test A/B', text: 'Cuántos visitantes necesita tu test.' },
    ],
  },
  {
    label: 'Escritos',
    href: '/blog/',
    items: [
      { href: '/blog/', label: 'Todos los escritos', text: 'Artículos y newsletter, ordenados por tema.' },
      { href: '/blog/?cat=Performance', label: 'Performance marketing', text: 'Meta Ads, Google Ads e inversión en medios.' },
      { href: '/blog/?cat=Datos', label: 'Datos y analítica', text: 'Funnels, señales y métricas que explican el negocio.' },
      { href: '/blog/?cat=IA', label: 'Inteligencia artificial', text: 'IA aplicada a las campañas.' },
      { href: '/blog/?cat=Branding%20y%20contenido', label: 'Branding y contenido', text: 'Marcas con algo que decir.' },
      { href: '/blog/?cat=Newsletter', label: 'Newsletter', text: 'Todas las ediciones.' },
      { href: '/linkedin/', label: 'Publicaciones de LinkedIn', text: 'Los análisis cortos de cada semana.' },
    ],
  },
  {
    label: 'Podcast',
    href: 'https://efectopodcast.com/',
    external: true,
    items: [
      { href: 'https://efectopodcast.com/', label: 'Efecto Podcast', text: 'Conversaciones sobre marketing, IA y negocios.', external: true },
      { href: 'https://efectopodcast.com/guias/', label: 'Guías del podcast', text: 'Lo que aprendimos de los invitados.', external: true },
      { href: 'https://efectopodcast.com/invitados/', label: 'Invitados', text: 'Líderes y fundadores que pasaron por el estudio.', external: true },
    ],
  },
  {
    label: 'Sobre mí',
    href: '/sobre-mi/',
    items: [
      { href: '/sobre-mi/', label: 'Sobre mí', text: 'Quién soy y en qué trabajo.' },
      { href: '/droneimagen/', label: 'DroneImagen', text: 'Banco de fotos aéreas de Chile.' },
      { href: '/contacto/', label: 'Contacto', text: 'Escríbeme.' },
      { href: LINKEDIN_URL, label: 'LinkedIn', text: 'Sígueme en LinkedIn.', external: true },
    ],
  },
];
