---
title: 'Hook Rate y Hold Rate: cómo leer una creatividad en Meta Ads'
seoTitle: 'Hook Rate y Hold Rate: qué son y cómo calcularlos en Meta'
description: 'Qué son el Hook Rate y el Hold Rate, cómo se calculan en Meta Ads y cómo usarlos para diagnosticar una creatividad antes de culpar al CPA o al ROAS.'
pubDate: 2026-11-04
category: 'Performance'
tags: ['Meta Ads', 'Creatividad', 'Métricas', 'Mapa conceptual']
exclusive: true
tldr: 'El Hook Rate es el porcentaje de impresiones que ven 3 segundos o más de tu video (reproducciones de 3 s ÷ impresiones). El Hold Rate es el porcentaje de esas reproducciones que llegan a ThruPlay (ThruPlays ÷ reproducciones de 3 s). Juntos miden la atención, el primer eslabón de la cadena: si ahí falla, ni el CTR, ni el CPA ni el ROAS se activan.'
faq:
  - q: '¿Qué es el Hook Rate en Meta Ads?'
    a: 'Es el porcentaje de impresiones en que la persona vio al menos 3 segundos del video. Se calcula dividiendo las reproducciones de 3 segundos por las impresiones. Mide si la creatividad detiene el scroll.'
  - q: '¿Qué es el Hold Rate?'
    a: 'Es el porcentaje de las reproducciones de 3 segundos que llegan a ThruPlay (15 segundos o el video completo si es más corto). Se calcula como ThruPlays dividido por reproducciones de 3 segundos. Mide si la creatividad mantiene la atención después del gancho.'
  - q: '¿Qué hago si mi ROAS cae y la segmentación no cambió?'
    a: 'Vuelve a mirar el hook. Si el Hook Rate o el Hold Rate bajaron, el problema está en la atención: el anuncio dejó de detener el scroll o de retener. Todo lo que viene después (clics, conversiones, ingresos) depende de ese primer paso.'
  - q: '¿Qué métricas vienen después del Hook y Hold Rate?'
    a: 'En engagement, CTR de enlace, CPC, reproducciones y ThruPlays. En conversión, conversiones, CPA y tasa de conversión (CVR). En negocio, ROAS, ingresos y valor por conversión.'
---

Cuando una campaña en Meta empieza a rendir peor, lo primero que miramos casi siempre es el CPA o el ROAS. Es lógico: son los números que le importan al negocio. Pero son también los **últimos** de la cadena. Si quieres saber *por qué* cayeron, tienes que mirar el primer eslabón: la atención.

Para eso armé este mapa conceptual. Se lee de izquierda a derecha, desde que alguien ve tu anuncio hasta que paga.

<figure>
<img src="/img/posts/hook-rate-y-hold-rate-como-leer-una-creatividad-en-meta-ads.webp" alt="Mapa conceptual de Hook Rate y Hold Rate: atención, engagement, conversión y negocio, con las métricas de cada etapa en Meta Ads" width="1600" height="1376" loading="lazy" decoding="async">
<figcaption>Mapa conceptual: cómo leer una creatividad en Meta Ads, de la atención al negocio.</figcaption>
</figure>

## ¿Cómo se lee una creatividad de principio a fin?

Una creatividad pasa por cuatro etapas, y cada una alimenta a la siguiente:

1. **Atención:** ¿detiene el scroll y mantiene la mirada?
2. **Engagement:** ¿genera interés e interacción?
3. **Conversión:** ¿convierte ese interés en resultados?
4. **Negocio:** ¿aporta al objetivo del negocio?

La atención *genera* engagement, el engagement *se convierte en* conversión y la conversión *sostiene* el negocio. Por eso la flecha punteada del mapa vuelve desde el negocio al inicio: **si el ROAS cae, vuelve a mirar el hook.**

## ¿Qué es el Hook Rate y cómo se calcula?

El [Hook Rate](/glosario/hook-rate/) es el porcentaje de impresiones en que la persona vio **3 segundos o más** del video.

> **Hook Rate = reproducciones de 3 s ÷ impresiones**

Responde una sola pregunta: ¿tu anuncio detiene el scroll? Si el número es bajo, el problema está en los primeros segundos: la primera imagen, la primera frase, el primer movimiento.

## ¿Qué es el Hold Rate y en qué se diferencia?

El [Hold Rate](/glosario/hold-rate/) toma a los que ya se detuvieron y pregunta: *y de esos, ¿cuántos se quedan?*

> **Hold Rate = ThruPlays ÷ reproducciones de 3 s**

Un anuncio puede tener un gran gancho y perder a todos en el segundo cinco. Eso pasa cuando el hook promete algo que el resto del video no cumple, o cuando la narrativa se alarga sin razón.

Estas dos métricas son el foco del mapa, porque **si la atención falla, nada de lo que sigue se activa**.

## ¿Qué métricas se miran en cada etapa?

| Etapa | Se mide con |
|---|---|
| Atención | Hook Rate, Hold Rate |
| Engagement | CTR (enlace), CPC, reproducciones ≥ 3 s, ThruPlays |
| Conversión | Conversiones, CPA (costo por conversión), CVR (tasa de conversión) |
| Negocio | ROAS, revenue (ingresos), valor por conversión |

Si quieres revisar si tu ROAS da para ser rentable, usa la [calculadora de ROAS](/herramientas/calculadora-roas/).

## ¿Cómo usar el Hook Rate y el Hold Rate en el día a día?

**1. Diagnostica la creatividad.** El Hook y el Hold te dicen qué piezas atraen y cuáles retienen la atención. Compáralas entre sí, no contra un número mágico de internet.

**2. Optimiza la ejecución.** Ajusta hooks, narrativa, duración y formatos según cómo rinde cada pieza. Hook bajo: cambia los primeros segundos. Hook alto y Hold bajo: revisa el desarrollo del video.

**3. Escala con criterio.** Prioriza las creatividades que mantienen la atención **y además** convierten (CPA / ROAS). Un video que retiene pero no vende es entretenimiento, no performance.

## ¿Por qué esto importa más con la IA de Meta?

Porque hoy el creativo es la principal señal con la que el algoritmo decide a quién mostrar tu anuncio. Lo explico en detalle en la [guía de Meta Andromeda](/blog/guia-meta-andromeda-como-entrenar-al-algoritmo/). Si la atención no funciona, el algoritmo no tiene de qué aprender.
