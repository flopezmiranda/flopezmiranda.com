---
title: 'Google Ads MCP: la IA pasa del reporte a la operación'
seoTitle: 'Google Ads MCP: qué puede hacer la IA y qué todavía no'
description: 'Google Ads liberó su servidor MCP oficial. Qué puede hacer ya un agente de IA en tu cuenta, qué todavía no puede y cómo trabajar con aprobación humana.'
pubDate: 2026-11-10
category: 'IA'
tags: ['Google Ads', 'MCP', 'Agentes de IA', 'Automatización']
exclusive: true
tldr: 'Google Ads liberó su servidor MCP oficial (versión 0.0.6, 2 de noviembre). Con él, un agente de IA ya puede crear recursos de texto e imagen, enlaces de sitio y textos destacados, subir videos a YouTube y crear y aplicar etiquetas. Todavía no puede cambiar presupuestos o pujas, pausar campañas, agregar palabras clave ni crear campañas completas. Las herramientas de escritura vienen activadas por defecto: configura accesos y exige aprobación.'
faq:
  - q: '¿Qué es el MCP de Google Ads?'
    a: 'Es el servidor oficial de Model Context Protocol de Google Ads. Permite que un agente de IA consulte la cuenta y ejecute algunas acciones directamente, en lugar de solo leer reportes.'
  - q: '¿Qué puede hacer un agente de IA con el MCP de Google Ads?'
    a: 'Crear recursos de texto e imagen, enlaces de sitio y textos destacados; subir videos a YouTube (herramienta en modo local); y crear, modificar, eliminar y aplicar etiquetas a campañas, grupos de anuncios y palabras clave.'
  - q: '¿Qué no puede hacer todavía?'
    a: 'Cambiar presupuestos o pujas, pausar campañas, agregar palabras clave ni crear campañas completas. Además, crear un recurso no lo asocia a una campaña: ese paso sigue pendiente.'
  - q: '¿Es seguro conectar un agente a mi cuenta de Google Ads?'
    a: 'Depende de cómo lo configures. Las herramientas de escritura vienen habilitadas por defecto, así que conviene limitar accesos y trabajar con un flujo donde la IA propone y una persona confirma.'
---

Hasta ahora, la IA en Google Ads servía sobre todo para **leer**: resumir reportes, encontrar anomalías, sugerir cambios. Con el MCP oficial de Google Ads, la IA está saliendo del reporte y entrando a la operación.

<figure>
<img src="/img/posts/google-ads-mcp-la-ia-pasa-del-reporte-a-la-operacion.webp" alt="Infografía Google Ads liberó su MCP: lo que la IA ya puede hacer, lo que todavía no y el flujo consultar, detectar, proponer y confirmar" width="1080" height="1350" loading="lazy" decoding="async">
<figcaption>Google Ads MCP, servidor oficial, versión 0.0.6 del 2 de noviembre.</figcaption>
</figure>

## ¿Qué es un MCP y por qué importa en Google Ads?

[MCP (Model Context Protocol)](/glosario/mcp/) es un estándar para que los agentes de IA se conecten con herramientas externas. Que Google Ads tenga un servidor MCP **oficial** significa que un agente puede consultar tu cuenta y ejecutar acciones en ella con reglas definidas por Google, no con integraciones caseras.

## ¿Qué puede hacer ya la IA en tu cuenta?

- Crear recursos de texto e imagen, enlaces de sitio y textos destacados.
- Subir videos a YouTube (herramienta en modo local).
- Crear, modificar y eliminar etiquetas.
- Aplicarlas a campañas, grupos de anuncios y palabras clave.

**Ojo:** crear un recurso **no** lo asocia a una campaña. Ese paso todavía falta.

## ¿Qué todavía no puede hacer?

- Cambiar presupuestos o pujas.
- Pausar campañas.
- Agregar palabras clave.
- Crear campañas completas.

Jefe, respire. Todavía necesitamos su presupuesto.

## ¿Cómo debería ser el flujo de trabajo?

**La IA propone, tú confirmas.** El flujo que recomiendo tiene cuatro pasos:

1. **Consultar:** el agente lee la cuenta (por ejemplo, *"revisa el CPL de los últimos 30 días"*).
2. **Detectar:** encuentra lo que cambió o lo que no cuadra.
3. **Proponer:** sugiere una acción concreta.
4. **Confirmar:** una persona aprueba antes de ejecutar.

## ¿Qué riesgo hay?

Las herramientas de escritura **vienen habilitadas por defecto**. Configura accesos y respeta la aprobación. Ejecutar más rápido también puede ser equivocarse más rápido.

Si quieres ver cómo armé un asistente que lee datos de Google y Meta sin tocar la cuenta, lee [cómo construí un Advisor de Paid Media en un día](/blog/como-construi-un-advisor-de-paid-media-con-ia-en-un-dia/).

Y si quieres ver cómo Google imagina el marketing con agentes, lee [sus 5 predicciones para 2027](/blog/google-anticipa-5-tendencias-de-marketing-para-2027/).
