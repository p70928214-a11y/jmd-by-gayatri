import { Quote } from 'lucide-react'
import { Reveal } from '@/components/shared/reveal'
import { SectionHeading } from '@/components/shared/section-heading'
import { cn } from '@/lib/utils'

const TESTIMONIALS = [
  {
    name: 'Rahul Mehta',
    quote:
      'Had a really good experience with Jai Mata Di Real Estate Agency. They understood my requirements properly and helped me explore good property options. Very helpful team!',
  },
  {
    name: 'Priya Sharma',
    quote:
      'Very smooth experience from start to finish. The team was supportive, answered all my questions and made the process much easier. Would definitely recommend!',
  },
  {
    name: 'Amit Patel',
    quote:
      'Good service and professional communication. I was looking for a property in Mumbai and got proper guidance throughout. Overall a great experience.',
  },
  {
    name: 'Sneha Desai',
    quote:
      'Really appreciate their transparency and the way they handled my queries. The team was approachable and made the entire process hassle-free.',
  },
  {
    name: 'Karan Shah',
    quote:
      'Had a positive experience with the team. They were responsive, understood what I was looking for and helped me explore suitable options. Thank you!',
  },
]

function getInitials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
}

export function TestimonialsSection() {
  return (
    <section aria-labelledby="testimonials-heading" className="bg-ivory py-16 text-charcoal sm:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading id="testimonials-heading" eyebrow="Testimonials" title="What Our Clients Say" />

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {TESTIMONIALS.map((testimonial, index) => (
            <li
              key={testimonial.name}
              className={cn('h-full', index < 2 ? 'lg:col-span-3' : 'lg:col-span-2', index === 4 && 'sm:col-span-2 lg:col-span-2')}
            >
              <Reveal delay={(index % 3) * 100} className="h-full">
                <figure className="flex h-full flex-col justify-between gap-8 rounded-2xl border border-line bg-white p-7 sm:p-8">
                  <div className="flex flex-col gap-5">
                    <Quote className="size-6 text-gold" aria-hidden="true" />
                    <blockquote
                      className={cn(
                        'font-serif leading-snug text-pretty',
                        index < 2 ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl',
                      )}
                    >
                      <p>{testimonial.quote}</p>
                    </blockquote>
                  </div>
                  <figcaption className="flex items-center gap-3 border-t border-line pt-5">
                    <span
                      aria-hidden="true"
                      className="flex size-10 items-center justify-center rounded-full bg-charcoal text-xs font-medium tracking-wider text-ivory"
                    >
                      {getInitials(testimonial.name)}
                    </span>
                    <span className="text-sm font-medium">{testimonial.name}</span>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
