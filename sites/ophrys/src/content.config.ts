import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** One file per gown in src/content/gowns. The words below the --- are the gown's story. */
const gowns = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/gowns' }),
  schema: z.object({
    name: z.string(),
    order: z.number(),
    collection: z.enum(['glasshouse', 'understory', 'deep', 'wing', 'strata']),
    // what it was drawn from
    common: z.string(),
    latin: z.string().optional(),
    kind: z.enum(['Flower', 'Fern and tree', 'Fungus and lichen', 'Sea life', 'Water', 'Insect', 'Bird', 'Stone and salt']),
    fact: z.string(),
    // how it looks
    line: z.string(),
    silhouette: z.enum(['Column', 'A-line', 'Ball gown', 'Mermaid', 'Cape', 'Coat', 'Caftan', 'Cocoon']),
    sleeves: z.enum(['Long', 'Open or cape', 'Sleeveless', 'Strapless']),
    colours: z.array(z.enum(['White', 'Black', 'Grey', 'Brown', 'Red', 'Pink', 'Purple', 'Blue', 'Green', 'Gold'])),
    occasions: z.array(z.enum(['Wedding', 'Engagement', 'Gala', 'Red carpet', 'Reception', 'Evening'])),
    details: z.array(z.object({ title: z.string(), text: z.string(), shot: z.enum(['back', 'bodice', 'cloth', 'hem']) })),
    cloth: z.array(z.string()),
    // how it sells. price: null shows "Price on request" and sends an order request instead of taking payment
    price: z.number().positive().nullable().default(null),
    availability: z.enum(['Made to order', 'Ready to ship', 'Waiting list', 'Sold']).default('Made to order'),
    sizes: z.array(z.string()).optional(),
    madeToMeasure: z.boolean().default(true),
    leadTime: z.string().nullable().default(null),
    unrepeatable: z.string().optional(),
    added: z.coerce.date(),
    // how its page looks
    composition: z.enum(['portrait', 'panorama', 'strip', 'mirror']),
    theme: z.object({ paper: z.string(), ink: z.string(), tone: z.string() }),
  }),
});

export const collections = { gowns };
