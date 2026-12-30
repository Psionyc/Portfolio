import { defineCollection, defineContentConfig } from '@nuxt/content'
import { z } from 'zod'

export default defineContentConfig({
  collections: {
    pages: defineCollection({
      type: 'page',
      source: { include: 'en/**/*.md', prefix: '/' },
      schema: z.object({
        date: z.string().optional(),
        image: z.string().optional(),
        readingTime: z.string().optional(),
      }),
    }),
  },
})
