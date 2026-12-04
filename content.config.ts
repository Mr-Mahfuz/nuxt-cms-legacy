import {
  defineContentConfig,
  defineCollection
} from '@nuxt/content'

import { z } from 'zod'

const blockSchema = z.object({
  id: z.string().optional(),
  type: z.string(),
  props: z.record(z.any()).optional(),
  children: z.array(z.any()).optional()
})

const seoSchema = z.object({
  title: z.string().optional(),
  description: z.string().optional(),
  image: z.string().optional(),
  noIndex: z.boolean().default(false),
  canonical: z.string().optional()
}).optional()

export default defineContentConfig({
  collections: {
    pages: defineCollection({
      type: 'page',
      source: '*.md',
      schema: z.object({
        status: z.enum(['draft', 'published']).default('published'),
        seo: seoSchema,
        blocks: z.array(blockSchema).default([])
      })
    }),

    works: defineCollection({
      type: 'page',
      source: 'works/**/*.md',
      schema: z.object({
        status: z.enum(['draft', 'published']).default('published'),
        seo: seoSchema,
        client: z.string(),
        year: z.union([z.string(), z.number()]),
        category: z.string(),
        description: z.string().optional(),
        cover: z.string().optional(),
        featured: z.boolean().default(false),
        services: z.array(z.string()).default([]),
        technologies: z.array(z.string()).default([]),
        website: z.string().optional(),
        location: z.string().optional(),
        theme: z.string().optional(),
        mockupType: z.enum(['desktop', 'mobile']).optional(),
        videoSrc: z.string().optional(),
        metric: z.string().optional(),
        blocks: z.array(blockSchema).default([])
      })
    }),

    clients: defineCollection({
      type: 'page',
      source: 'clients/**/*.md',
      schema: z.object({
        status: z.enum(['draft', 'published']).default('published'),
        seo: seoSchema,
        name: z.string(),
        logo: z.string().optional(),
        website: z.string().optional(),
        industry: z.string().optional(),
        description: z.string().optional(),
        blocks: z.array(blockSchema).default([])
      })
    }),

    products: defineCollection({
      type: 'page',
      source: 'products/**/*.md',
      schema: z.object({
        status: z.enum(['draft', 'published']).default('published'),
        seo: seoSchema,
        name: z.string(),
        tagline: z.string().optional(),
        description: z.string().optional(),
        image: z.string().optional(),
        icon: z.string().optional(),
        mockupType: z.enum(['desktop', 'mobile']).optional(),
        features: z.array(z.string()).default([]),
        website: z.string().optional(),
        blocks: z.array(blockSchema).default([])
      })
    }),

    posts: defineCollection({
      type: 'page',
      source: 'posts/**/*.md',
      schema: z.object({
        status: z.enum(['draft', 'published']).default('published'),
        seo: seoSchema,
        type: z.enum(['reel', 'feed', 'article']).default('article'),
        title: z.string(),
        description: z.string().optional(),
        date: z.string().optional(),
        readTime: z.string().optional(),
        category: z.string().optional(),
        image: z.string().optional(),
        author: z.object({
          name: z.string(),
          avatar: z.string().optional(),
          role: z.string().optional()
        }).optional(),
        blocks: z.array(blockSchema).default([])
      })
    })
  }
})