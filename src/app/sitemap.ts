import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    {
      url: 'https://pikibu.vercel.app/login',
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: 'https://pikibu.vercel.app/register',
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://pikibu.vercel.app/privacy',
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.5,
    },
  ]
}
