---
title: 'Gemini Decision 2: la IA de Google que no redacta, decide'
seoTitle: 'Gemini Decision 2: cómo usarlo para calificar leads'
description: 'Gemini Decision 2 responde preguntas cerradas con probabilidades. Cómo usarlo en marketing para calificar leads y devolver mejores señales a Google y Meta.'
pubDate: 2026-12-16
category: 'IA'
tags: ['Gemini', 'Google', 'IA', 'Leads', 'Lead scoring']
exclusive: true
tldr: 'Gemini Decision 2 es un modelo de Google hecho para decidir, no para redactar: le haces preguntas cerradas y devuelve una probabilidad entre 0 y 1. En marketing sirve para calificar leads (¿tiene intención real?) y devolver esa señal a Google Ads y Meta. Pruébalo primero con 50 leads antiguos donde ya sabes quién compró.'
faq:
  - q: '¿Qué es Gemini Decision 2?'
    a: 'Es un modelo de IA de Google hecho para decidir, no para redactar. Le das preguntas cerradas y responde con un número entre 0 y 1: mientras más cerca de 1, más seguro está de que la respuesta es sí.'
  - q: '¿Qué formatos acepta Gemini Decision 2?'
    a: 'Cinco: texto, imagen, audio, video y PDF. Sirve para formularios, chats de WhatsApp, notas del CRM, grabaciones de llamadas, imágenes, videos o documentos.'
  - q: '¿Cuánto cuesta Gemini Decision 2?'
    a: 'Según Google, US$0,10 por millón de tokens de entrada, con 256 mil tokens de contexto, hasta 1.000 preguntas por consulta y respuestas en 120 a 170 milisegundos.'
  - q: '¿Dónde puedo probar Gemini Decision 2 sin código?'
    a: 'En Google AI Studio (aistudio.google.com), que tiene un Decisions Playground para probar preguntas. Para automatizar, se conecta vía API desde una planilla de Google, tu CRM o un webhook.'
  - q: '¿Gemini Decision 2 predice qué lead va a comprar?'
    a: 'No adivina el futuro. Mide señales en lo que el lead escribió o dijo. Por eso conviene probarlo primero con leads antiguos donde ya sabes quién compró, y ajustar las preguntas hasta que los puntajes separen bien.'
---

Google lanzó **Gemini Decision 2**, un modelo de IA hecho para decidir, no para redactar. Le haces preguntas cerradas y te devuelve probabilidades para actuar. ¿Cómo se lleva esto a marketing y a performance? Lo explico con peras y manzanas.

<figure>
<img src="/img/posts/gemini-decision-2-ia-para-decidir-y-calificar-leads.webp" alt="Infografía: Gemini Decision 2, no redacta, decide. Una llamada, un chat y un formulario pasan por la pregunta ¿tiene intención real? y salen con puntajes 0,90 puja más, 0,68 revisa y 0,30 no pujes. 5 formatos, 120 a 170 ms, US$0,10 por millón de tokens y 256 mil tokens de contexto" width="1440" height="1080" loading="lazy" decoding="async">
<figcaption>Tres leads, una pregunta y tres decisiones. Leads y puntajes de ejemplo; datos de Google, 15 de diciembre de 2026.</figcaption>
</figure>

## ¿Qué es Gemini Decision 2, explicado con frutas?

Imagina que tienes una frutería y te llegan mil cajas al día.

Un **chatbot** es como un ayudante conversador. Le muestras una manzana y te escribe un párrafo: "Es una manzana roja, de buen aspecto, probablemente dulce…". Suena bien, pero tú solo querías saber si ponerla a la venta.

**Gemini Decision 2 es como un inspector en la puerta.** No conversa. Le das las preguntas antes y responde con un número:

- ¿Está madura? → 0,95
- ¿Está machucada? → 0,10
- ¿Es pera? → 0,02

Mientras más cerca de 1, más seguro está de que la respuesta es "sí". Con esos números, **tú pones la regla**: madura sobre 0,80 va a la vitrina, entre 0,50 y 0,80 la revisa una persona, y bajo 0,50 no se vende. Él inspecciona, pero la frutería la manejas tú.

## ¿Cómo se usa en marketing de performance?

Cambia la fruta por leads. Google y Meta te traen cajas todo el día. Si a todas les dices "gracias, me sirvió", te seguirán trayendo de todo, incluso fruta mala. Si les avisas cuáles venían buenas, aprenden a traerte más de esas. **Eso es mejorar la señal**, y es la base del [lead scoring](/glosario/lead-scoring/).

En el ejemplo de la gráfica, la pregunta es **"¿Tiene intención real?"**:

- **Llamada** ("Quiero visitar el sábado") → 0,90 → puja más.
- **Chat** ("¿Aceptan subsidio?") → 0,68 → que un ejecutivo lo revise.
- **Formulario** ("Solo estoy mirando") → 0,30 → no pujes.

## ¿Qué datos le puedes pasar?

Cinco formatos: texto, imagen, audio, video y PDF. Es decir, texto de formularios, chats de WhatsApp, notas del [CRM](/glosario/crm/), grabaciones de llamadas, imágenes, videos o documentos.

Según Google: responde en 120 a 170 milisegundos, cuesta US$0,10 por millón de tokens de entrada, lee 256 mil tokens de contexto de una vez y acepta hasta 1.000 preguntas por consulta.

## ¿Qué no hace Gemini Decision 2?

**No adivina el futuro.** Que una manzana esté madura no significa que alguien la vaya a comprar. Por eso conviene probarlo primero con leads antiguos, donde ya sabes quién compró.

## ¿Cómo probarlo paso a paso?

1. **Junta 50 leads antiguos** en una planilla: qué escribieron y si cerraron. Borra nombres, RUT, teléfonos y correos.
2. **Entra a Google AI Studio** (aistudio.google.com) y abre el Decisions Playground.
3. **Pega un lead y haz una pregunta de sí o no.** Define qué es cada cosa: "¿Tiene intención real?" Sí: pide precio y compró. No: solo mira.
4. **Anota el puntaje** y repite con unos 20 leads.
5. **Compara.** ¿Los que cerraron sacaron más? Si no, cambia la pregunta. Si sí, define tus cortes.
6. **Automatiza** con una clave API de AI Studio conectada a la planilla, para que cada lead nuevo se puntúe solo. No encontré un conector listo en Zapier para este modelo; habría que llamarlo por [webhook](/glosario/webhook/).
7. **Devuelve la señal.** Sube los leads buenos con su valor a Google Ads con Data Manager, que Google presenta como la vía más simple, y a Meta por la [API de conversiones](/tabla/elemento/ca/).

Los pasos 1 a 5 los haces tú en una tarde. Para el 6 y el 7 conviene sumar a alguien técnico.

Si quieres entender por qué la señal importa tanto, lee [el motor de Meta Ads: 12 señales que entrenan al algoritmo](/blog/el-motor-de-meta-ads-12-senales-que-entrenan-al-algoritmo/) y [el funnel de Meta Ads de diciembre de 2026](/blog/funnel-de-meta-ads-diciembre-2026-un-sistema-que-opera/).

Gemini Decision 2 calza con lo que Google anticipa para el próximo año: revisa [las 5 tendencias de marketing para 2027](/blog/google-anticipa-5-tendencias-de-marketing-para-2027/).
