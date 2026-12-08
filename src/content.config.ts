import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const proyectos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/proyectos' }),
  schema: z.object({
    titulo: z.string(),
    resumen: z.string(),
    stack: z.array(z.string()),
    miParte: z.string(),
    usoIA: z.string().optional(),
    destacado: z.boolean().default(false),
    demo: z.string().url().optional(),
    repo: z.string().url().optional(),
    imagen: z.string().optional(),
    orden: z.number().default(99),
  }),
});

const bitacora = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/bitacora' }),
  schema: z.object({
    titulo: z.string(),
    fecha: z.coerce.date(),
    etiqueta: z.string(),
  }),
});

const capitulos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/capitulos' }),
  schema: z.object({
    numero: z.number(),
    titulo: z.string(),
    periodo: z.string(),
  }),
});

export const collections = { proyectos, bitacora, capitulos };
