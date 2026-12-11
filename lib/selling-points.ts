export type SellingPoint = {
  title: string
  image: string
  imageAlt: string
}

/*
 * Edit these labels once the applicable offer terms are confirmed.
 * The asterisk marks each offer as subject to terms shown in SELLING_POINTS_NOTE.
 */
export const SELLING_POINTS: readonly SellingPoint[] = [
  {
    title: '0% Brokerage*',
    image: '/images/usp-brokerage.png',
    imageAlt: 'Modern Mumbai apartment living room overlooking the city skyline',
  },
  {
    title: 'Assured Gifts*',
    image: '/images/usp-gifts.png',
    imageAlt: 'Wrapped gift box beside a set of house keys',
  },
  {
    title: 'Guaranteed Lowest Price*',
    image: '/images/usp-price.png',
    imageAlt: 'Residential tower facade in Mumbai at dusk',
  },
  {
    title: 'Pay 10% Now, 90% on Possession*',
    image: '/images/usp-payment.png',
    imageAlt: 'Residential building under construction with a tower crane',
  },
  {
    title: 'Free Consultancy*',
    image: '/images/usp-consultancy.png',
    imageAlt: 'Property consultants reviewing floor plans',
  },
  {
    title: 'Free Legal Advice*',
    image: '/images/usp-legal.png',
    imageAlt: 'Property documents and a fountain pen on a desk',
  },
]

export const SELLING_POINTS_NOTE = '*Offers are subject to applicable terms and conditions. Please contact us for details.'
