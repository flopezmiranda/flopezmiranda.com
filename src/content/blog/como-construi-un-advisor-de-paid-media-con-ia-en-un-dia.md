---
title: 'Cómo construí un Advisor de Paid Media con IA en un día'
seoTitle: 'Cómo construir un Advisor de Paid Media con IA en 1 día'
description: 'Paso a paso para construir un asistente que une Google Ads y Meta Ads, normaliza los datos, muestra 26 semanas y los interpreta con IA sin inventar causas.'
pubDate: 2026-11-10
category: 'IA'
tags: ['IA', 'Google Ads', 'Meta Ads', 'Reportes', 'Paso a paso']
exclusive: true
tldr: 'Un Advisor de Paid Media se arma en cinco pasos: conectar Google Ads y Meta con APIs oficiales y OAuth en solo lectura; proteger tokens y credenciales en el backend; normalizar todo en una base común (semana, plataforma, campaña, inversión, clics, leads, CPL); visualizar 26 semanas de Google vs. Meta; e interpretar con IA separando dato, interpretación y qué revisar, sin inventar causas. La IA analiza; el humano decide.'
faq:
  - q: '¿Qué es un Advisor de Paid Media?'
    a: 'Es una herramienta interna que junta los datos de tus plataformas de anuncios en un solo lugar, los muestra semana a semana y usa IA para explicar qué cambió y qué revisar.'
  - q: '¿Qué datos necesita?'
    a: 'Una base común con semana, plataforma, campaña, inversión, clics, leads y CPL. Normalizar los datos de Google Ads y Meta en esa estructura es lo que permite compararlos.'
  - q: '¿Cómo se evita que la IA invente conclusiones?'
    a: 'Obligándola a separar tres cosas: el dato (qué cambió), la interpretación (con qué coincide, sin afirmar causa) y qué revisar (frecuencia, audiencia, calidad del lead). Una coincidencia no implica causa.'
  - q: '¿Es seguro conectar las cuentas?'
    a: 'Sí, si usas APIs oficiales con OAuth en modo solo lectura y guardas tokens y credenciales en el backend, nunca en el frontend.'
---

Me preguntaron cómo construiría una herramienta para analizar Google Ads y Meta en un solo lugar. Mi respuesta fue: *"constrúyelo"*. Así que lo hice, en un día, con ayuda de IA.

<figure>
<img src="/img/posts/como-construi-un-advisor-de-paid-media-con-ia-en-un-dia.webp" alt="Advisor de Paid Media: vista ilustrativa del panel con Google vs Meta en 26 semanas y los cinco pasos conecta, protege, normaliza, visualiza e interpreta" width="1080" height="1228" loading="lazy" decoding="async">
<figcaption>Vista ilustrativa del Advisor y los cinco pasos para construirlo.</figcaption>
</figure>

## ¿Qué hace el Advisor?

Junta los datos de Google Ads y Meta Ads, los muestra semana a semana durante 26 semanas, compara inversión, leads y [CPL](/glosario/cpl/) entre plataformas, y tiene un panel de IA que explica qué cambió.

## ¿Cuáles son los 5 pasos para construirlo?

### 1. Conecta

Google Ads y Meta con **APIs oficiales + OAuth**, en **solo lectura**. El Advisor mira; no toca la cuenta.

### 2. Protege

Tokens y credenciales en el backend. **Nunca** en el frontend.

### 3. Normaliza

Una base común para las dos plataformas: semana, plataforma, campaña, inversión, clics, leads y CPL. Este es el paso que más tiempo ahorra después: sin una base común, comparar Google y Meta es comparar peras con manzanas.

### 4. Visualiza

26 semanas, Google vs. Meta, semana a semana y su variación.

### 5. Interpreta

Aquí entra la IA, con una regla estricta: **dato, interpretación y qué revisar. Sin inventar causas.**

## ¿Cómo debería responder la IA?

Un ejemplo del formato:

- **Dato:** el CPL de Meta cambió frente a la semana anterior.
- **Interpretación:** coincide con un cambio de creatividad. No implica causa.
- **Qué revisar:** [frecuencia](/glosario/frecuencia/), audiencia y calidad del lead.

Esa separación es lo que hace útil al asistente. Una IA que dice *"el CPL subió porque cambiaste el creativo"* está adivinando. Una que dice *"coincide con un cambio de creatividad; revisa frecuencia y calidad del lead"* te ayuda a decidir.

## ¿Dónde queda el humano?

La IA analiza, construye, conecta datos y encuentra patrones. **El humano decide.**

Si quieres ver hacia dónde va esto cuando la IA además puede ejecutar acciones, lee [Google Ads MCP: la IA pasa del reporte a la operación](/blog/google-ads-mcp-la-ia-pasa-del-reporte-a-la-operacion/). Y si te interesa qué IA usar para este tipo de trabajo, revisé [ChatGPT vs. Claude vs. Gemini en 11 tareas de performance](/blog/chatgpt-vs-claude-vs-gemini-para-performance-marketing/).
