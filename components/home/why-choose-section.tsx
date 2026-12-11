import { Reveal } from '@/components/shared/reveal'
import { SectionHeading } from '@/components/shared/section-heading'

const PRINCIPLES = [
  {
    title: 'Zero Brokerage Fees',
    description: 'A focus on property opportunities with a zero-brokerage offering, subject to applicable terms.',
  },
  {
    title: 'Property Opportunities Across Mumbai',
    description: 'Explore residential and commercial property options in different parts of Mumbai.',
  },
  {
    title: 'Under-Construction & Ready-To-Move-In',
    description: 'Discover both ongoing development opportunities and homes ready for possession.',
  },
  {
    title: 'Customer-Focused Assistance',
    description: 'Connect with the team for property enquiries and assistance during your property search.',
  },
]

export function WhyChooseSection() {
  return (
    <section aria-labelledby="why-choose-heading" className="bg-white py-16 text-charcoal sm:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          singleLine
          id="why-choose-heading"
          tone="light"
          eyebrow="Why Choose Us"
          title="A Transparent Approach to Property."
        />

        <ol className="mt-12 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map((principle, index) => (
            <li key={principle.title}>
              <Reveal delay={index * 100}>
                <span className="block h-px w-full bg-gold/60" aria-hidden="true" />
                <p className="mt-6 font-serif text-lg text-gold">{String(index + 1).padStart(2, '0')}</p>
                <h3 className="mt-3 font-serif text-2xl leading-tight">{principle.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-charcoal/75">{principle.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
