import type { MetadataRoute } from 'next'
import { PROPERTIES } from '@/lib/properties'
import { SITE } from '@/lib/site'

const STATIC_PATHS = ['/', '/properties', '/about', '/services', '/contact', '/privacy']

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = STATIC_PATHS.map((path) => ({
    url: `${SITE.url}${path}`,
    lastModified: new Date(),
  }))

  const propertyRoutes = PROPERTIES.map((property) => ({
    url: `${SITE.url}/properties/${property.slug}`,
    lastModified: new Date(property.addedOn),
  }))

  return [...staticRoutes, ...propertyRoutes]
}
