// Your shop details. Text written as { ta: '...', en: '...' } has Tamil and English.
export const site = {
  name: { ta: 'தன்ராஜ் பூமாலைகள்', en: 'Dhanraj Flower Garlands' },
  short: { ta: 'தன்ராஜ்', en: 'Dhanraj' },
  town: { ta: 'ஸ்ரீரங்கம்', en: 'Srirangam' },
  url: 'https://dhanraj-flower-garlands.vercel.app', // the live site (change it if you buy a domain)
  phone: '+91 98654 23079',
  whatsapp: '919865423079', // country code + number, no spaces or +
  instagram: 'https://www.instagram.com/',
  mapLink: 'https://maps.google.com/?q=Srirangam,+Trichy',
  address: { ta: 'ஸ்ரீரங்கம், திருச்சி', en: 'Srirangam, Trichy' },
  hours: {
    ta: [
      ['திங்கள் – சனி', 'காலை 6 – இரவு 9'],
      ['ஞாயிறு', 'காலை 6 – மதியம் 1'],
    ],
    en: [
      ['Mon – Sat', '6 am – 9 pm'],
      ['Sunday', '6 am – 1 pm'],
    ],
  },
}

// Menu links, in page order. Each id is a section on the page.
export const links = [
  { id: 'garlands', label: { ta: 'மாலைகள்', en: 'Garlands' } },
  { id: 'work', label: { ta: 'படைப்புகள்', en: 'Our work' } },
  { id: 'occasions', label: { ta: 'விழாக்கள்', en: 'Occasions' } },
  { id: 'process', label: { ta: 'செய்முறை', en: 'How we make' } },
  { id: 'order', label: { ta: 'ஆர்டர்', en: 'Order' } },
]

// Opens WhatsApp with a message already typed
export function whatsapp(text) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`
}
