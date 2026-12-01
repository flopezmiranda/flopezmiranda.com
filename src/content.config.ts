import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    /** Título más corto solo para Google (unos 60 caracteres), si el título es largo */
    seoTitle: z.string().optional(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    /** Tema: Performance | Branding y contenido | Datos | IA */
    category: z.enum(['Performance', 'Branding y contenido', 'Datos', 'IA']),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    /** Enlace a la publicación original en LinkedIn */
    originalUrl: z.string().url().optional(),
    /** Serie a la que pertenece (por ejemplo, la newsletter) */
    series: z.string().optional(),
    edition: z.number().optional(),
    /** Contenido escrito solo para este sitio (no publicado en LinkedIn) */
    exclusive: z.boolean().default(false),
    /** Respuesta corta al inicio (AEO: lo que citan buscadores y asistentes de IA) */
    tldr: z.string().optional(),
    /** Preguntas frecuentes al final, con datos estructurados FAQPage */
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  }),
});

export const collections = { blog };
