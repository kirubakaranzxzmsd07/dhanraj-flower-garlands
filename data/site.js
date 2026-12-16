// Your shop details. Change these and the whole site updates.
export const site = {
  name: 'Poomaalai',
  tamil: 'பூமாலை',
  tagline: 'Hand-tied flower garlands',
  phone: '+91 00000 00000',
  whatsapp: '910000000000', // country code + number, no spaces or +
  instagram: 'https://www.instagram.com/',
  address: ['Shop address, street name', 'Your city, Tamil Nadu'],
  mapLink: 'https://maps.google.com',
  hours: [
    ['Mon – Sat', '6 am – 9 pm'],
    ['Sunday', '6 am – 1 pm'],
  ],
}

// Menu links, in page order. Each id is a section on the page.
export const links = [
  { id: 'home', label: 'Home' },
  { id: 'garlands', label: 'Garlands' },
  { id: 'work', label: 'Our work' },
  { id: 'occasions', label: 'Occasions' },
  { id: 'process', label: 'How we make' },
  { id: 'order', label: 'Order' },
]

// Opens WhatsApp with a message already typed
export function whatsapp(text) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`
}
