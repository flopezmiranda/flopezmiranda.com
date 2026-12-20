---
title: 'Meta detecta compras dentro del chat: qué son las auto-detected purchases'
seoTitle: 'Auto-detected purchases: Meta detecta compras en el chat'
description: 'Meta Ads suma la métrica auto-detected purchases: estima compras leyendo conversaciones de WhatsApp, Instagram y Messenger. Cómo verla y cómo usarla bien.'
pubDate: 2026-12-12
category: 'Datos'
tags: ['Meta Ads', 'WhatsApp', 'Medición', 'Atribución', 'Mensajería']
exclusive: true
tldr: 'Desde diciembre de 2026, Ads Manager tiene la métrica auto-detected purchases: Meta lee la secuencia de una conversación en WhatsApp, Instagram o Messenger y, si el usuario pregunta, recibe un link y confirma el pedido, la cuenta como compra estimada. Es una señal complementaria, no una venta confirmada: compárala con tu CRM y, si vendes por chat, envía tú el evento de compra real.'
faq:
  - q: '¿Qué son las auto-detected purchases de Meta?'
    a: 'Son compras que Meta infiere a partir de señales dentro de una conversación de WhatsApp, Instagram o Messenger: el usuario pregunta por un producto, el negocio comparte un link para comprar y el usuario confirma que hizo el pedido.'
  - q: '¿Cuál es la diferencia entre compras reported y auto-detected?'
    a: 'Reported son las compras que informa tu negocio con integraciones o eventos. Auto-detected son las que Meta estima a partir de señales en el chat.'
  - q: '¿Dónde veo las auto-detected purchases en Ads Manager?'
    a: 'En Columns, Breakdown, By Action, Messaging Purchase Source. Ahí aparecen separadas las compras reported y las auto-detected.'
  - q: '¿Puedo confiar en las auto-detected purchases para decidir presupuesto?'
    a: 'No como fuente única. Meta la define como una métrica estimada y en desarrollo: no es una transacción confirmada y no reemplaza las ventas de tu CRM. Compárala con tus ventas reales antes de mover presupuesto.'
---

Muchas ventas no pasan por una web: se cierran en un chat de WhatsApp, Instagram o Messenger. Hasta ahora, si no enviabas ese evento, para Meta esa venta no existía. Desde diciembre de 2026, **Ads Manager tiene una métrica nueva: auto-detected purchases.**

<figure>
<img src="/img/posts/meta-auto-detected-purchases-compras-detectadas-en-el-chat.webp" alt="Infografía: Meta detecta compras dentro del chat. Messaging Purchase Source separa compras reported y auto-detected en WhatsApp, Instagram y Messenger. Métrica estimada, no reemplaza las ventas de tu CRM" width="1440" height="1080" loading="lazy" decoding="async">
<figcaption>Reported y auto-detected: las dos fuentes de compras por mensajería en Meta Ads.</figcaption>
</figure>

## ¿Cómo detecta Meta una compra dentro del chat?

Meta lee la secuencia de la conversación:

1. El usuario pregunta por un producto.
2. El negocio le comparte un link para comprar.
3. El usuario confirma que hizo el pedido.

Con eso, Meta la cuenta como **compra detectada automáticamente**.

## ¿Qué diferencia hay entre compras reported y auto-detected?

Desde ahora vas a ver dos fuentes de compras:

- **Reported:** las que informa tu negocio con integraciones o eventos.
- **Auto-detected:** las que Meta infiere a partir de señales en el chat.

Para ver la diferencia en Ads Manager: **Columns → Breakdown → By Action → Messaging Purchase Source.**

## ¿Es una venta real?

No necesariamente. **Meta la define como una métrica estimada y en desarrollo.** No es una transacción confirmada y no reemplaza las ventas reales de tu [CRM](/glosario/crm/). Además, por ahora no está disponible en Europa ni en Japón.

## ¿Por qué importa para los funnels conversacionales?

Porque Meta ya no se conforma con mirar qué evento le llega desde tu web: ahora intenta entender qué pasa dentro del chat. Y vuelve a lo de siempre: **el algoritmo optimiza con las señales que tiene. Si tú no le das la señal, la va a inferir.**

## ¿Cómo usar las auto-detected purchases?

1. **Úsala como señal complementaria**, no como fuente de verdad.
2. **Compárala contra tu CRM** antes de tomar decisiones de presupuesto.
3. **Si vendes por chat, envía tú el evento de compra real** con la [API de conversiones](/tabla/elemento/ca/). Una compra estimada sirve, pero una compra confirmada vale más.

Es la misma lección de [Meta mide conversiones en el celular](/blog/meta-ads-mide-conversiones-en-el-celular-mas-atribucion-no-es-mas-ventas/): más atribución no es más ventas. Si vendes por [anuncios Click-to-WhatsApp](/glosario/anuncios-click-to-whatsapp/), revisa también [el funnel de Meta Ads de diciembre de 2026](/blog/funnel-de-meta-ads-diciembre-2026-un-sistema-que-opera/).
