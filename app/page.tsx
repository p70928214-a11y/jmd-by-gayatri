import type { Metadata } from 'next'
import { AboutPreviewSection } from '@/components/home/about-preview-section'
import { ContactPreviewSection } from '@/components/home/contact-preview-section'
import { EmiCalculatorSection } from '@/components/home/emi-calculator-section'
import { EnquiryCtaSection } from '@/components/home/enquiry-cta-section'
import { SellingPointsSection } from '@/components/home/selling-points-section'
import { FeaturedPropertiesSection } from '@/components/home/featured-properties-section'
import { HeroSection } from '@/components/home/hero-section'
import { PropertyCategoriesSection } from '@/components/home/property-categories-section'
import { PropertySearchSection } from '@/components/home/property-search-section'
import { ServicesSection } from '@/components/home/services-section'
import { TestimonialsSection } from '@/components/home/testimonials-section'
import { WhyChooseSection } from '@/components/home/why-choose-section'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Zero Brokerage Properties in Mumbai',
  description:
    'Explore under-construction and ready-to-move-in homes, plus residential and commercial property opportunities across Mumbai, subject to applicable terms.',
  alternates: { canonical: '/' },
}

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  name: SITE.name,
  description: SITE.description,
  url: SITE.url,
  telephone: SITE.phoneNumber,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'The Hub Mall, Service Rd, Aarey Milk Colony, Goregaon East',
    addressLocality: 'Mumbai',
    addressRegion: 'Maharashtra',
    postalCode: SITE.postalCode,
    addressCountry: 'IN',
  },
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <HeroSection />
      <PropertySearchSection />
      <SellingPointsSection />
      <FeaturedPropertiesSection />
      <AboutPreviewSection />
      <PropertyCategoriesSection />
      <WhyChooseSection />
      <ServicesSection />
      <EmiCalculatorSection />
      <TestimonialsSection />
      <EnquiryCtaSection />
      <ContactPreviewSection />
    </>
  )
}
