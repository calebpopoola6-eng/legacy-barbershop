// Owner-editable business details. Confirm the schedule before publishing it as verified hours.
export const business = {
  name: 'Legacy Barbershop',
  street: '426 N Main St',
  city: 'Conroe, TX 77301',
  phone: '(936) 232-7184',
  hours: [
    { days: 'Tuesday–Saturday', time: '9 AM–5 PM' },
    { days: 'Sunday–Monday', time: 'Closed' },
  ],
  hoursConfirmed: false,
}

export const telephone = `tel:+1${business.phone.replace(/\D/g, '')}`
const address = encodeURIComponent(`${business.street}, ${business.city}`)
export const directions = `https://www.google.com/maps/dir/?api=1&destination=${address}`
export const googleMap = `https://www.google.com/maps?q=${address}&z=17&output=embed`

export type Service = {
  title: string
  description: string
  price: string | null
}

// Replace each null with the shop's confirmed display price. A missing price always routes to the phone.
export const services: Service[] = [
  { title: 'Classic Haircuts', description: 'A traditional cut shaped to your hair and how you like to wear it. Talk through the length, part, and finish with your barber.', price: null },
  { title: 'Skin Fades', description: 'A close fade that starts at the skin and blends into the length above. Choose how high you want the transition to sit.', price: null },
  { title: 'Tapers', description: 'A gradual blend around the temples, ears, and neckline that keeps the natural shape and fullness of your cut.', price: null },
  { title: 'Lineups and Edge-Ups', description: 'Clean, defined edges at the hairline and temples. A precise touch-up that keeps the shape of your cut between visits.', price: null },
  { title: 'Straight-Razor Detailing', description: 'Careful straight-razor work to sharpen the lines around your beard or neckline and finish the edges cleanly.', price: null },
  { title: 'Shaves', description: 'A traditional barber shave with close, deliberate strokes and attention to the way your beard grows.', price: null },
]

export const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HairSalon',
  name: business.name,
  telephone: telephone.slice(4),
  description: 'Neighborhood barbershop in Conroe, Texas. Classic haircuts, skin fades, tapers, lineups, straight-razor detailing and shaves. Call to book.',
  address: { '@type': 'PostalAddress', streetAddress: business.street, addressLocality: 'Conroe', addressRegion: 'TX', postalCode: '77301', addressCountry: 'US' },
  hasMap: `https://www.google.com/maps/search/?api=1&query=${address}`,
  hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Barber services', itemListElement: services.map(service => ({ '@type': 'Service', name: service.title })) },
}
