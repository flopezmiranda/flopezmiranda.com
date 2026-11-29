// Preguntas del diagnóstico de madurez. Dos por capa de la tabla; cada respuesta equivale a un nivel (0 a 5),
// en el mismo orden de los niveles de la tabla: Fundamentos, Operación, Escala, Inteligencia, Ventaja.
export interface Pregunta {
  capa: string;
  texto: string;
  /** Seis opciones: la primera vale 0 y la última 5 */
  opciones: [string, string, string, string, string, string];
}

export const PREGUNTAS: Pregunta[] = [
  {
    capa: 'Señales',
    texto: '¿Cómo le cuentas a las plataformas que alguien compró?',
    opciones: [
      'No lo medimos o no estoy seguro.',
      'Con el píxel instalado en el sitio.',
      'Con el píxel y además Conversions API desde el servidor.',
      'Además enviamos el valor de cada venta y subimos las ventas que pasan fuera de la web.',
      'Revisamos la calidad de la señal (coincidencias, duplicados) y la mejoramos.',
      'Enviamos un valor predictivo para que el algoritmo busque a los clientes que más valen.',
    ],
  },
  {
    capa: 'Señales',
    texto: '¿Qué pasa con las ventas que cierras por WhatsApp, teléfono o en tienda?',
    opciones: [
      'No las registramos.',
      'Las anotamos, pero no vuelven a las plataformas de anuncios.',
      'Sabemos cuántas son y cuánto se pierde de la medición.',
      'Las subimos a las plataformas como conversiones offline de vez en cuando.',
      'Se suben solas todos los días, con buen nivel de coincidencia.',
      'Llegan desde el CRM con su valor y calidad, y alimentan la optimización.',
    ],
  },
  {
    capa: 'Audiencias',
    texto: '¿Cómo decides a quién le muestras tus anuncios?',
    opciones: [
      'Promocionamos publicaciones sin definir mucho el público.',
      'Retargeting a quienes visitaron el sitio y audiencias personalizadas.',
      'Audiencias similares a nuestros clientes y excluimos a quienes ya compraron.',
      'Segmentación amplia: dejamos que el algoritmo encuentre a los compradores.',
      'Usamos nuestros datos propios para priorizar a los clientes de mayor valor.',
      'Cruzamos datos con plataformas o socios en entornos privados (clean rooms).',
    ],
  },
  {
    capa: 'Audiencias',
    texto: '¿Qué tan ordenada está tu base de clientes?',
    opciones: [
      'No tenemos una base de clientes.',
      'Tenemos una lista de correos o clientes, pero suelta.',
      'La subimos a las plataformas para excluir y crear audiencias similares.',
      'Se actualiza sola y está conectada a las plataformas.',
      'Está segmentada por valor (alto, medio, bajo) y la usamos en las campañas.',
      'Está integrada en una plataforma de datos y la compartimos de forma segura con socios.',
    ],
  },
  {
    capa: 'Creatividad',
    texto: '¿Cómo producen las piezas de sus anuncios?',
    opciones: [
      'Cuando hay tiempo, sin un proceso definido.',
      'Cada pieza tiene un gancho y un llamado a la acción claros.',
      'Producimos en varios formatos y usamos contenido de usuarios (UGC).',
      'Trabajamos por ángulos creativos y los testeamos entre sí.',
      'Renovamos antes de que se fatiguen y cuidamos que haya diversidad real.',
      'Usamos IA generativa para producir y variar creatividades a escala.',
    ],
  },
  {
    capa: 'Creatividad',
    texto: '¿Cómo deciden qué creatividad funciona?',
    opciones: [
      'Por gusto o intuición.',
      'Mirando cuál tiene más clics (CTR).',
      'Comparando formatos y quedándonos con el que vende más.',
      'Con tests ordenados: una hipótesis, una variable, un ganador.',
      'Seguimos frecuencia y fatiga, y tenemos un calendario de renovación.',
      'Un sistema genera, testea y aprende de forma continua con IA.',
    ],
  },
  {
    capa: 'Optimización',
    texto: '¿Cómo están armadas tus campañas?',
    opciones: [
      'Promociones sueltas, sin una estructura definida.',
      'Con el objetivo correcto (ventas) y un presupuesto definido.',
      'Elegimos la estrategia de puja y respetamos la fase de aprendizaje.',
      'Estructura consolidada: pocas campañas con más datos y landings optimizadas.',
      'Pujamos por valor (ROAS objetivo) y no solo por cantidad de ventas.',
      'Agentes de IA ajustan pujas y presupuesto, y nosotros supervisamos.',
    ],
  },
  {
    capa: 'Optimización',
    texto: '¿Cada cuánto hacen cambios o pruebas en las campañas?',
    opciones: [
      'Casi nunca las tocamos.',
      'Ajustamos presupuesto cuando algo anda mal.',
      'Esperamos a salir de la fase de aprendizaje antes de cambiar algo.',
      'Probamos estructuras y landings nuevas con cierta frecuencia.',
      'Tenemos un calendario de experimentos y documentamos lo que aprendemos.',
      'Los experimentos corren solos y se aplican los ganadores de forma automática.',
    ],
  },
  {
    capa: 'Métricas',
    texto: '¿Qué número miras primero para decidir?',
    opciones: [
      'Alcance, me gusta o seguidores.',
      'CPM y CTR.',
      'Costo por clic y tasa de conversión.',
      'Costo por adquisición (CPA) y ROAS.',
      'Costo de adquisición de cliente (CAC) y valor de vida (LTV).',
      'MER y período de recuperación del negocio completo.',
    ],
  },
  {
    capa: 'Métricas',
    texto: '¿Sabes cuánto puedes pagar como máximo por un cliente?',
    opciones: [
      'No.',
      'Sabemos cuánto gastamos, pero no cuánto deberíamos.',
      'Sabemos cuánto nos cuesta cada clic o cada contacto.',
      'Tenemos un CPA o ROAS objetivo calculado según el margen.',
      'Tenemos un CAC máximo calculado según el LTV.',
      'Las metas se definen con finanzas según payback y MER.',
    ],
  },
  {
    capa: 'Medición',
    texto: '¿Cómo sabes qué canal trajo cada venta?',
    opciones: [
      'No lo sabemos.',
      'Con UTMs y Google Analytics.',
      'Con atribución de último clic y ventanas definidas.',
      'Con atribución multitoque y etiquetado del lado del servidor.',
      'Con tests de incrementalidad y grupos de control.',
      'Con marketing mix modeling y triangulando varias fuentes.',
    ],
  },
  {
    capa: 'Medición',
    texto: 'Cuando la plataforma y Google Analytics no coinciden, ¿qué haces?',
    opciones: [
      'No lo revisamos.',
      'Le creemos a uno de los dos.',
      'Entendemos que usan distintas ventanas y modelos de atribución.',
      'Cruzamos con datos del servidor o del CRM.',
      'Validamos con pruebas de incrementalidad.',
      'Triangulamos MMM, incrementalidad y atribución para repartir el presupuesto.',
    ],
  },
];

/** Qué significa cada nivel global (0 = punto de partida) */
export const NIVELES_DIAG = [
  {
    nombre: 'Punto de partida',
    texto: 'Todavía faltan las bases: medir las ventas, definir objetivos y mirar métricas simples. La buena noticia es que aquí está el salto más rápido.',
  },
  {
    nombre: 'Fundamentos',
    texto: 'Tienes lo básico funcionando: píxel, objetivos y métricas de superficie. El siguiente salto es operar con método: señales desde el servidor, audiencias propias y estructura.',
  },
  {
    nombre: 'Operación',
    texto: 'Tus campañas funcionan con método y sabes lo que pasa en cada etapa. El siguiente salto es escalar: enviar el valor de las ventas, abrir la segmentación y testear ángulos creativos.',
  },
  {
    nombre: 'Escala',
    texto: 'Puedes subir la inversión sin que todo se rompa. El siguiente salto es la inteligencia: usar tus datos propios, pujar por valor y medir el efecto real con incrementalidad.',
  },
  {
    nombre: 'Inteligencia',
    texto: 'Decides con datos propios y mides lo que de verdad mueve el negocio. El siguiente salto es convertirlo en ventaja: valor predictivo, modelos de mix y agentes de IA.',
  },
  {
    nombre: 'Ventaja',
    texto: 'Tu sistema de performance es una ventaja competitiva. El desafío ahora es mantenerla: la tecnología cambia rápido y lo que hoy es ventaja mañana es lo básico.',
  },
];
