import { MessageCircle, Phone } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { EnquiryForm } from '@/components/forms/enquiry-form'
import { PropertyCard } from '@/components/properties/property-card'
import { PropertyGallery } from '@/components/properties/property-gallery'
import { PropertyInformation } from '@/components/properties/property-information'
import { siteButtonVariants } from '@/components/shared/button-styles'
import { ReelEmbed } from '@/components/shared/reel-embed'
import { SectionHeading } from '@/components/shared/section-heading'
import {
  getPropertyBySlug,
  getSimilarProperties,
  PROPERTIES,
} from '@/lib/properties'
import { CALL_HREF, propertyEnquiryMessage, SITE, whatsappUrl } from '@/lib/site'
import { cn } from '@/lib/utils'

type PropertyPageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return PROPERTIES.map((property) => ({ slug: property.slug }))
}

export async function generateMetadata({ params }: PropertyPageProps): Promise<Metadata> {
  const { slug } = await params
  const property = getPropertyBySlug(slug)
  if (!property) return { title: 'Property not found' }

  const cover = property.images[0]
  return {
    title: property.title,
    description: property.description,
    alternates: { canonical: `/properties/${property.slug}` },
    openGraph: cover ? { images: [{ url: cover.src, alt: cover.alt }] } : undefined,
  }
}

export default async function PropertyDetailPage({ params }: PropertyPageProps) {
  const { slug } = await params
  const property = getPropertyBySlug(slug)
  if (!property) notFound()

  const contactNumber = property.enquiryContact ?? SITE.whatsappNumber
  const contactHref = `tel:+${contactNumber.replace(/\D/g, '')}`
  const similarProperties = getSimilarProperties(property)
  const enquiryMessage = propertyEnquiryMessage(property.title)

  return (
    <article className="mx-auto max-w-7xl px-5 pt-32 pb-24 lg:px-8 lg:pt-40">
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-charcoal/70">
          <li>
            <Link href="/" className="hover:text-charcoal">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/properties" className="hover:text-charcoal">
              Properties
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-charcoal">
            {property.title}
          </li>
        </ol>
      </nav>

      <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="space-y-12 lg:col-span-7">
          {property.reelId ? (
            <ReelEmbed
              reelId={property.reelId}
              title={`Instagram reel: ${property.title}`}
              className="mx-auto aspect-[9/16] max-w-sm"
            />
          ) : (
            <PropertyGallery images={property.images} title={property.title} />
          )}
          <PropertyInformation property={property} />
        </div>

        <aside className="lg:col-span-5">
          <div className="space-y-8 lg:sticky lg:top-28">
            <section
              id="enquiry"
              aria-labelledby="enquiry-heading"
              className="scroll-mt-28 rounded-2xl border border-line bg-white p-6 sm:p-8"
            >
              <h2 id="enquiry-heading" className="font-serif text-3xl">
                Interested in This Property?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
                Share your details and our team will respond to your enquiry about {property.title}.
              </p>
              <div className="mt-8">
                <EnquiryForm
                  sourcePage={`/properties/${property.slug}`}
                  propertyName={property.title}
                  propertyId={property.id}
                  propertyLocation={property.location}
                  propertyConfiguration={property.specifications?.bhk}
                  defaultEnquiryType="buying"
                  variant="property"
                />
              </div>
            </section>

            <div className="grid grid-cols-2 gap-3">
              <a href={contactHref} className={cn(siteButtonVariants({ tone: 'outline' }), 'w-full px-4')}>
                <Phone aria-hidden="true" />
                Call Now
              </a>
              <a
                href={whatsappUrl(enquiryMessage, contactNumber)}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(siteButtonVariants({ tone: 'outline' }), 'w-full px-4')}
              >
                <MessageCircle aria-hidden="true" />
                WhatsApp Enquiry
              </a>
            </div>
          </div>
        </aside>
      </div>

      {similarProperties.length > 0 && (
        <section aria-labelledby="similar-heading" className="mt-24 border-t border-line pt-16">
          <SectionHeading id="similar-heading" eyebrow="Similar Properties" title="You May Also Like" />
          <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {similarProperties.map((similar) => (
              <li key={similar.id} className="h-full">
                <PropertyCard property={similar} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  )
}
