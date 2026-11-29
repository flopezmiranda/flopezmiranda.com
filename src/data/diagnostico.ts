// Diagnóstico de madurez en performance marketing: 20 casos reales, algunos capciosos.
// Cada opción suma de 0 a 5 puntos (la mejor respuesta suma 5), así que el puntaje total va de 0 a 100.
// `rel` son los símbolos de la tabla periódica que explican la respuesta.
export interface Opcion {
  t: string;
  p: 0 | 1 | 2 | 3 | 4 | 5;
}
export interface Pregunta {
  capa: string;
  texto: string;
  opciones: Opcion[];
  explicacion: string;
  rel: string[];
}

const CRUDAS: Pregunta[] = [
  // ——— Señales ———
  {
    capa: 'Señales',
    texto: 'Instalaste Conversions API además del píxel y ahora Meta reporta casi el doble de compras que tu tienda. ¿Qué es lo más probable?',
    opciones: [
      { t: 'La API está recuperando las ventas que el píxel perdía por bloqueadores y cookies.', p: 1 },
      { t: 'Es normal: las plataformas siempre se atribuyen de más. No hay nada que corregir.', p: 1 },
      { t: 'Los eventos del navegador y del servidor no se están deduplicando: falta el mismo ID de evento en ambos.', p: 5 },
      { t: 'Meta cambió su ventana de atribución por defecto.', p: 0 },
    ],
    explicacion: 'La API sí recupera ventas, pero nunca al doble. Cuando el mismo evento llega desde el navegador y desde el servidor sin un ID compartido, Meta cuenta dos compras donde hubo una. El algoritmo aprende de datos inflados.',
    rel: ['Ca', 'Px', 'Cs'],
  },
  {
    capa: 'Señales',
    texto: 'El 60% de tus ventas se cierra por WhatsApp, así que optimizas las campañas al evento “clic a WhatsApp”. ¿Cuál es el principal riesgo?',
    opciones: [
      { t: 'Ninguno: es la señal más cercana a la venta que tienes disponible.', p: 1 },
      { t: 'Que el algoritmo aprenda a traer personas que hacen clic y conversan, pero no compran.', p: 5 },
      { t: 'Que suba el costo por clic.', p: 0 },
      { t: 'Que WhatsApp limite la cuenta por recibir demasiados mensajes.', p: 0 },
    ],
    explicacion: 'El algoritmo optimiza exactamente lo que le pides. Si la señal es el clic, encuentra a quienes hacen clic. La solución es devolver las ventas cerradas en WhatsApp como conversiones (offline o por API) para que aprenda de compradores reales.',
    rel: ['Hn', 'Of', 'Wa'],
  },
  {
    capa: 'Señales',
    texto: '¿Qué señal le enseña más al algoritmo a encontrar buenos clientes?',
    opciones: [
      { t: 'Visitas a la página de producto: hay muchas más que compras y el algoritmo necesita volumen.', p: 0 },
      { t: 'Compras con su valor ajustado por margen o por el valor esperado del cliente.', p: 5 },
      { t: 'Compras con el valor de la boleta.', p: 3 },
      { t: 'Agregar al carro, porque está a medio camino entre volumen y calidad.', p: 2 },
    ],
    explicacion: 'El valor de la boleta ya es buena señal, pero trata igual una venta de $50.000 con 10% de margen que una con 60%. Enviar margen o valor predictivo le enseña a buscar a los clientes que de verdad te dejan plata.',
    rel: ['Vc', 'Vp', 'Ev'],
  },
  {
    capa: 'Señales',
    texto: 'La “calidad de coincidencia de eventos” de tus compras en Meta es 9 de 10. ¿Qué significa?',
    opciones: [
      { t: 'Que tus conversiones están bien medidas y completas.', p: 1 },
      { t: 'Que el 90% de tus ventas se atribuye correctamente a Meta.', p: 0 },
      { t: 'Que los eventos que envías traen buenos datos para identificar a la persona, pero no dice si estás enviando todos los eventos.', p: 5 },
      { t: 'Que ya puedes desinstalar el píxel y quedarte solo con la API.', p: 0 },
    ],
    explicacion: 'Pregunta capciosa: un 9 habla de la calidad de los datos de cada evento (correo, teléfono, IP), no de la cobertura. Puedes tener 9/10 y aun así estar enviando la mitad de tus ventas.',
    rel: ['Cs', 'Rs', 'Ca'],
  },
  // ——— Audiencias ———
  {
    capa: 'Audiencias',
    texto: 'Excluyes a tus compradores de los últimos 180 días en todas las campañas de captación y el CPA sube 35%. ¿Qué haces?',
    opciones: [
      { t: 'Quito la exclusión: así el CPA vuelve a la normalidad.', p: 0 },
      { t: 'Mantengo la exclusión y mido el costo por cliente nuevo: antes el CPA probablemente estaba inflado con clientes que iban a comprar igual.', p: 5 },
      { t: 'Bajo el presupuesto hasta que el CPA se estabilice.', p: 1 },
      { t: 'Muevo esa plata a retargeting, que tiene mejor CPA.', p: 1 },
    ],
    explicacion: 'Un CPA más bajo no siempre es mejor. Si las campañas de captación se llevan el crédito de clientes que ya te compraban, el número se ve bien pero no crece el negocio. Lo que importa es cuánto cuesta un cliente nuevo.',
    rel: ['Ex', 'CAC', 'In'],
  },
  {
    capa: 'Audiencias',
    texto: 'La segmentación amplia (sin intereses) en Meta suele funcionar mejor cuando…',
    opciones: [
      { t: 'La cuenta es nueva y no tiene historial, porque así el algoritmo explora más.', p: 1 },
      { t: 'Vendes algo de nicho muy específico.', p: 1 },
      { t: 'La cuenta tiene buen volumen de conversiones y la creatividad se encarga de llamar al público correcto.', p: 5 },
      { t: 'El presupuesto es bajo y necesitas el CPM más barato.', p: 0 },
    ],
    explicacion: 'Lo amplio funciona porque el algoritmo usa tus conversiones para encontrar compradores, y la creatividad hace el trabajo que antes hacían los intereses. Sin señales y sin creatividad clara, lo amplio es solo disperso.',
    rel: ['Br', 'Aa', 'Hk'],
  },
  {
    capa: 'Audiencias',
    texto: 'Una audiencia similar al 1% de tus 300 mejores clientes rinde peor que una similar al 1% de todos tus clientes. ¿La explicación más probable?',
    opciones: [
      { t: 'Las audiencias similares ya no funcionan.', p: 1 },
      { t: 'Hay que ampliarla al 10%.', p: 1 },
      { t: 'Los mejores clientes no usan redes sociales.', p: 0 },
      { t: 'La lista es demasiado chica para que la plataforma modele bien: una base pequeña da una audiencia ruidosa.', p: 5 },
    ],
    explicacion: 'Con pocas personas en la base, el modelo no encuentra patrones confiables. Muchas veces es mejor una base grande con valor (para que la plataforma pondere) que una lista chica de “los mejores”.',
    rel: ['Lk', 'Vl', 'Dp'],
  },
  // ——— Creatividad ———
  {
    capa: 'Creatividad',
    texto: 'Un anuncio tiene el mejor CTR de la cuenta y el peor CPA. ¿Qué es lo más probable?',
    opciones: [
      { t: 'Hay que darle más presupuesto: con más datos el CPA va a bajar.', p: 0 },
      { t: 'El gancho atrae curiosos que no van a comprar, o lo que promete el anuncio no coincide con la landing.', p: 5 },
      { t: 'Hay que cambiar la imagen y mantener el texto.', p: 1 },
      { t: 'Un CTR alto siempre termina bajando el CPA; hay que esperar.', p: 0 },
    ],
    explicacion: 'Un CTR alto dice que el anuncio llama la atención, no que atraiga compradores. Los ganchos de pura curiosidad llenan la landing de gente que no tiene intención de comprar.',
    rel: ['Hk', 'CTR', 'Lp'],
  },
  {
    capa: 'Creatividad',
    texto: 'La frecuencia de tu campaña principal subió de 1,8 a 3,5 en tres semanas y el CPA se duplicó. ¿Qué haces primero?',
    opciones: [
      { t: 'Duplico la campaña para reiniciar el aprendizaje.', p: 0 },
      { t: 'Bajo la puja para pagar menos por cada impresión.', p: 0 },
      { t: 'Amplío la audiencia.', p: 2 },
      { t: 'Sumo ángulos creativos nuevos, no solo variaciones de color o texto.', p: 5 },
    ],
    explicacion: 'Es fatiga creativa: la misma gente ve lo mismo demasiadas veces. Ampliar la audiencia ayuda poco si el mensaje está gastado. Duplicar campañas hace que compitan entre sí.',
    rel: ['Fa', 'Ag', 'Di'],
  },
  {
    capa: 'Creatividad',
    texto: 'Tienes 10 anuncios activos: misma persona, mismo fondo, mismo formato y distintos textos. ¿Qué tan diversa es tu creatividad para el algoritmo?',
    opciones: [
      { t: 'Muy diversa: son 10 anuncios distintos.', p: 0 },
      { t: 'Poco: probablemente los trata casi como el mismo anuncio y compiten por el mismo público.', p: 5 },
      { t: 'Depende del CTR de cada uno.', p: 1 },
      { t: 'Suficiente, si cada uno tiene un llamado a la acción distinto.', p: 1 },
    ],
    explicacion: 'Los sistemas de entrega actuales agrupan las creatividades que se ven parecidas. La diversidad real viene de cambiar el ángulo, el formato, la persona y el contexto, no el texto.',
    rel: ['Di', 'Fm', 'Ga'],
  },
  // ——— Optimización ———
  {
    capa: 'Optimización',
    texto: 'Una campaña nueva lleva 3 días en fase de aprendizaje con un CPA 40% sobre tu meta. ¿Qué haces?',
    opciones: [
      { t: 'Bajo el presupuesto a la mitad para perder menos.', p: 0 },
      { t: 'Cambio la segmentación para corregir el rumbo.', p: 0 },
      { t: 'Reviso que el seguimiento esté bien y espero sin tocarla, salvo que el gasto sea insostenible.', p: 5 },
      { t: 'Creo una copia con otra segmentación y dejo que compitan.', p: 1 },
    ],
    explicacion: 'Cada cambio importante reinicia el aprendizaje. Los primeros días siempre son más caros. Mientras la medición funcione, lo más rentable suele ser darle tiempo y datos.',
    rel: ['Fl', 'Pj', 'Pr'],
  },
  {
    capa: 'Optimización',
    texto: 'Tienes 12 campañas activas con $10.000 diarios cada una. ¿Qué es lo más probable?',
    opciones: [
      { t: 'Está bien diversificado: menos riesgo si una falla.', p: 0 },
      { t: 'Depende del objetivo de cada una.', p: 2 },
      { t: 'Ninguna junta datos suficientes para aprender bien: conviene consolidar.', p: 5 },
      { t: 'Hay que subir el presupuesto total.', p: 1 },
    ],
    explicacion: 'Repartir poca plata en muchas campañas fragmenta las señales. Cada campaña necesita decenas de conversiones a la semana para optimizar bien. Una estructura consolidada aprende más rápido.',
    rel: ['Ec', 'Fl', 'Pr'],
  },
  {
    capa: 'Optimización',
    texto: 'Tu ROAS histórico es 3 y configuras un ROAS objetivo de 5. ¿Qué suele pasar?',
    opciones: [
      { t: 'El ROAS sube a 5.', p: 0 },
      { t: 'El ROAS sube a un punto medio, cerca de 4.', p: 1 },
      { t: 'La campaña gasta mucho menos y el volumen cae, porque deja de entrar a la mayoría de las subastas.', p: 5 },
      { t: 'Nada: el objetivo es solo una referencia.', p: 0 },
    ],
    explicacion: 'El ROAS objetivo es una restricción, no un deseo. Si está muy por sobre lo que la cuenta logra, el sistema solo puja donde cree que puede cumplirlo, y eso es poco inventario. Se sube de a poco.',
    rel: ['Pv', 'Pj', 'ROAS'],
  },
  {
    capa: 'Optimización',
    texto: 'Tu costo por clic es razonable y estable, pero el CPA es alto. ¿Dónde buscas primero?',
    opciones: [
      { t: 'En la tasa de conversión: landing, oferta, velocidad y fricción del checkout.', p: 5 },
      { t: 'En la creatividad.', p: 2 },
      { t: 'En la puja.', p: 1 },
      { t: 'En la segmentación.', p: 1 },
    ],
    explicacion: 'CPA = costo por clic ÷ tasa de conversión. Si el clic está bien, el problema está después del clic. Duplicar la conversión de la landing tiene el mismo efecto que pagar la mitad por cada clic.',
    rel: ['CVR', 'Lp', 'CPA'],
  },
  // ——— Métricas ———
  {
    capa: 'Métricas',
    texto: 'Tu ROAS en Meta es 4 y tu margen bruto es 25%. ¿Estás ganando plata?',
    opciones: [
      { t: 'Sí: ROAS 4 es muy bueno.', p: 0 },
      { t: 'Sí: cada $1 invertido trae $4.', p: 0 },
      { t: 'Depende del costo por clic.', p: 1 },
      { t: 'Probablemente no: con 25% de margen el equilibrio es ROAS 4, y eso antes de envío, pasarela y devoluciones.', p: 5 },
    ],
    explicacion: 'El ROAS no dice nada sin el margen. Con 25% de margen te quedan $25 de cada $100 vendidos, justo lo que pagaste en anuncios con ROAS 4. Con los costos variables, estás perdiendo.',
    rel: ['ROAS', 'CPA', 'MER'],
  },
  {
    capa: 'Métricas',
    texto: 'El ROAS de cada plataforma sube mes a mes, pero el MER del negocio (ventas totales ÷ inversión total) baja. ¿Qué es lo más probable?',
    opciones: [
      { t: 'Todo bien: las plataformas están optimizando mejor.', p: 0 },
      { t: 'Hay un error en el cálculo del MER.', p: 1 },
      { t: 'Las plataformas se atribuyen ventas que habrían ocurrido igual, o se cuentan la misma venta entre ellas.', p: 5 },
      { t: 'El MER no sirve cuando hay varios canales.', p: 0 },
    ],
    explicacion: 'Si cada plataforma dice que rinde mejor pero el negocio no vende más por cada peso invertido, alguien se está llevando crédito que no le corresponde. El MER no se puede inflar con atribución.',
    rel: ['MER', 'Lc', 'Tn'],
  },
  {
    capa: 'Métricas',
    texto: 'Bajaste el CAC 30% con una promoción agresiva de primera compra. ¿Qué revisas antes de celebrar?',
    opciones: [
      { t: 'Nada: menor CAC siempre es mejor.', p: 0 },
      { t: 'El CTR de los anuncios de la promoción.', p: 0 },
      { t: 'La recompra y el LTV de esos clientes, y el margen que dejó la promoción.', p: 5 },
      { t: 'Que el CPM no haya subido.', p: 1 },
    ],
    explicacion: 'Las promociones agresivas suelen atraer clientes que compran una vez y no vuelven. Si el LTV cae más que el CAC, cada cliente vale menos que antes, aunque haya costado menos.',
    rel: ['CAC', 'LTV', 'Pb'],
  },
  // ——— Medición ———
  {
    capa: 'Medición',
    texto: 'Google Analytics atribuye 120 ventas a Meta y Meta reporta 300. ¿Cuál es el número correcto?',
    opciones: [
      { t: 'El de Google Analytics, porque es independiente.', p: 1 },
      { t: 'El de Meta, porque ve las ventas de quienes vieron el anuncio sin hacer clic.', p: 1 },
      { t: 'El promedio: 210.', p: 0 },
      { t: 'Ninguno es “el correcto”: usan modelos y ventanas distintas. El efecto real se responde con incrementalidad.', p: 5 },
    ],
    explicacion: 'Pregunta capciosa: los dos números son correctos según su propia regla. GA4 suele subvalorar a las redes (último clic) y Meta suele sobrevalorarse (vistas y ventanas largas). Para decidir presupuesto, lo que importa es cuántas ventas no habrían ocurrido sin el anuncio.',
    rel: ['Lc', 'Vw', 'In'],
  },
  {
    capa: 'Medición',
    texto: 'Haces un test apagando Meta en algunas regiones durante dos semanas y las ventas casi no cambian. ¿Qué concluyes?',
    opciones: [
      { t: 'Meta no funciona: hay que apagarlo.', p: 1 },
      { t: 'Que en ese período el efecto incremental fue bajo. Antes de decidir, reviso el diseño: duración, tamaño de las regiones y estacionalidad.', p: 5 },
      { t: 'El test está mal hecho: Meta siempre trae ventas.', p: 0 },
      { t: 'Hay que subir la inversión para que el efecto se note.', p: 1 },
    ],
    explicacion: 'Un test de incrementalidad es evidencia poderosa, pero no infalible. Dos semanas pueden no captar el efecto de campañas con ciclos de compra largos. Se repite, se triangula y recién ahí se mueve presupuesto.',
    rel: ['In', 'Hd', 'Tn'],
  },
  {
    capa: 'Medición',
    texto: '¿Para qué sirve mejor un marketing mix modeling (MMM)?',
    opciones: [
      { t: 'Para saber qué persona compró después de ver qué anuncio.', p: 0 },
      { t: 'Para optimizar anuncios individuales día a día.', p: 0 },
      { t: 'Para reemplazar el píxel cuando se pierden las cookies.', p: 1 },
      { t: 'Para repartir el presupuesto entre canales y saber dónde empiezan los rendimientos decrecientes.', p: 5 },
    ],
    explicacion: 'El MMM trabaja con datos agregados (inversión y ventas por semana), no con personas. No sirve para decisiones de anuncio a anuncio, pero es la mejor herramienta para decidir cuánto poner en cada canal.',
    rel: ['Mm', 'Tn', 'In'],
  },
];

// Orden de las opciones mezclado de forma fija (siempre el mismo), para que la mejor respuesta no quede siempre en el mismo lugar
function mezclar<T>(arr: T[], semilla: number) {
  const a = [...arr];
  let x = semilla * 9301 + 49297;
  for (let i = a.length - 1; i > 0; i--) {
    x = (x * 9301 + 49297) % 233280;
    const j = Math.floor((x / 233280) * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
export const PREGUNTAS: Pregunta[] = CRUDAS.map((q, i) => ({ ...q, opciones: mezclar(q.opciones, i + 7) }));

export const PUNTAJE_MAX = PREGUNTAS.reduce((s, q) => s + Math.max(...q.opciones.map((o) => o.p)), 0);

/** Niveles del puntaje 0–100, alineados con los niveles de la tabla */
export const NIVELES_DIAG = [
  { desde: 0, nombre: 'Punto de partida', texto: 'Todavía faltan las bases: medir bien las ventas, entender qué optimiza el algoritmo y leer las métricas con el margen en la mano. Aquí está el salto más rápido.' },
  { desde: 20, nombre: 'Fundamentos', texto: 'Conoces los conceptos básicos, pero algunas trampas clásicas todavía te pueden costar plata: atribución, fatiga y fase de aprendizaje. El siguiente salto es operar con método.' },
  { desde: 40, nombre: 'Operación', texto: 'Operas con método y entiendes cómo funcionan las plataformas. El siguiente salto es escalar: mejores señales, creatividad diversa y estructura consolidada.' },
  { desde: 60, nombre: 'Escala', texto: 'Tomas buenas decisiones en la mayoría de los casos y sabes desconfiar de los números fáciles. El siguiente salto es medir el efecto real: incrementalidad, LTV y señales de valor.' },
  { desde: 75, nombre: 'Inteligencia', texto: 'Piensas el performance como un sistema y casi no caes en las trampas. El siguiente salto es convertirlo en ventaja: valor predictivo, MMM y triangulación.' },
  { desde: 90, nombre: 'Ventaja', texto: 'Dominas el sistema completo, de la señal a la medición. Tu desafío es mantenerte al día, porque lo que hoy es ventaja mañana es lo básico.' },
];

export const nivelDe = (puntaje: number) => [...NIVELES_DIAG].reverse().find((n) => puntaje >= n.desde)!;
export const indiceNivel = (puntaje: number) => NIVELES_DIAG.indexOf(nivelDe(puntaje));
