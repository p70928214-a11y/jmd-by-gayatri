import { Quote } from 'lucide-react'
import { SectionHeading } from '@/components/shared/section-heading'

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

function TestimonialList({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 gap-6 pr-6">
      {TESTIMONIALS.map((testimonial) => (
        <li key={testimonial.name} className="w-80 shrink-0 sm:w-96">
          <figure className="flex h-full flex-col justify-between gap-6 rounded-2xl border border-beige bg-ivory p-7">
            <div className="flex flex-col gap-4">
              <Quote className="size-6 text-gold-strong" aria-hidden="true" />
              <blockquote className="font-serif text-lg leading-snug text-pretty">
                <p>{testimonial.quote}</p>
              </blockquote>
            </div>
            <figcaption className="flex items-center gap-3 border-t border-beige pt-5">
              <span
                aria-hidden="true"
                className="flex size-10 items-center justify-center rounded-full bg-charcoal text-xs font-medium tracking-wider text-ivory"
              >
                {getInitials(testimonial.name)}
              </span>
              <span className="text-sm font-medium">{testimonial.name}</span>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  )
}

export function TestimonialsSection() {
  return (
    <section aria-labelledby="testimonials-heading" className="bg-white py-16 text-charcoal sm:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading id="testimonials-heading" eyebrow="Testimonials" title="What Our Clients Say" />
      </div>

      <div className="group mt-12 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <div className="animate-marquee flex w-max group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]">
          <TestimonialList />
          <TestimonialList hidden />
        </div>
      </div>
    </section>
  )
}
