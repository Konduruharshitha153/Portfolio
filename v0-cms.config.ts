import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export const portfolioProfileSchema = z.object({
  status: z.enum(['draft', 'published']).default('published'),
  name: fields.text(),
  role: fields.text(),
  location: fields.text(),
  email: fields.email(),
  phone: fields.text(),
  linkedinName: fields.text(),
  linkedinUrl: fields.url(),
  githubProfileUrl: fields.url(),
  resumeViewUrl: fields.url(),
  resumeDownloadUrl: fields.url(),
  intro: fields.textarea(),
  summary: fields.textarea(),
  strengths: z.array(z.string()),
  stats: z.array(z.object({ value: z.string(), label: z.string() })),
  education: z.array(z.object({
    degree: z.string(),
    institution: z.string(),
    location: z.string(),
    period: z.string(),
    result: z.string(),
  })),
  experience: z.array(z.object({
    role: z.string(),
    company: z.string(),
    period: z.string(),
    summary: z.string(),
    highlights: z.array(z.string()),
  })),
  skills: z.array(z.string()),
  tools: z.array(z.string()),
  projects: z.array(z.object({
    title: z.string(),
    category: z.string(),
    summary: z.string(),
    stack: z.array(z.string()),
    highlights: z.array(z.string()),
    tint: z.enum(['violet', 'blue', 'pink', 'cyan']),
    githubUrl: fields.url().optional(),
    liveDemoUrl: fields.url().optional(),
    image: fields.image().optional(),
    imageAlt: fields.text().optional(),
  })),
  certifications: z.array(z.string()),
})

export type PortfolioProfile = z.output<typeof portfolioProfileSchema>

export default defineConfig({
  collections: {
    profile: defineCollection({
      label: 'Portfolio Profile',
      body: false,
      titleField: 'name',
      schema: portfolioProfileSchema,
    }),
  },
})
