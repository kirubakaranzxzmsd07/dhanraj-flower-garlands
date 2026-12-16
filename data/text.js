// Every word on the page, in Tamil (ta) and English (en).
// Titles are [plain part, coloured part].
export const text = {
  header: {
    trade: { ta: 'பூமாலைகள் · ஸ்ரீரங்கம்', en: 'Flower Garlands · Srirangam' },
    whatsapp: { ta: 'வாட்ஸ்அப்', en: 'WhatsApp' },
    menu: { ta: 'பட்டியல்', en: 'Menu' },
    switchTo: { ta: 'Switch to English', en: 'தமிழுக்கு மாற்று' },
  },

  hero: {
    eyebrow: { ta: 'தன்ராஜ் பூமாலைகள் · ஸ்ரீரங்கம்', en: 'Dhanraj Flower Garlands · Srirangam' },
    title: { ta: ['கையால் கட்டிய', 'பூமாலை'], en: ['Tied by', 'hand.'] },
    text: {
      ta: 'திருமணம் முதல் கோயில் விழா வரை — மல்லிகை, ரோஜா, செண்டுமல்லி மாலைகளை உங்கள் நாளுக்காகப் புதிதாகக் கட்டித் தருகிறோம்.',
      en: 'From weddings to temple days — jasmine, rose and marigold garlands, tied fresh in Srirangam for your day.',
    },
    see: { ta: 'மாலைகளைப் பாருங்கள்', en: 'See garlands' },
    chat: { ta: 'வாட்ஸ்அப்பில் பேசுங்கள்', en: 'WhatsApp us' },
    hello: { ta: 'வணக்கம்! எனக்கு ஒரு மாலை ஆர்டர் செய்ய வேண்டும்.', en: 'Hi! I would like to order a garland.' },
    steps: {
      ta: ['முதலில் நூல்', 'பிறகு ஒவ்வொரு பூவாக', 'இறுதியில் தங்கக் குஞ்சம்'],
      en: ['First, the thread', 'Then, flower by flower', 'Last, the gold tassel'],
    },
    scroll: { ta: 'ஸ்க்ரோல் செய்து மாலையைக் கட்டுங்கள்', en: 'Scroll to tie the garland' },
    canvas: { ta: 'ஒரு பூமாலை கட்டப்படுகிறது', en: 'A flower garland being tied' },
  },

  garlands: {
    eyebrow: { ta: '01 — மாலைகள்', en: '01 — Garlands' },
    title: { ta: ['உங்களுக்கான', 'மாலை'], en: ['Choose your', 'maalai'] },
    styles: { ta: 'மாலை வகைகள்', en: 'Garland styles' },
    goodFor: { ta: 'ஏற்றது', en: 'Good for' },
    colour: { ta: 'நிறம்', en: 'Colour' },
    ask: { ta: 'விலை கேளுங்கள்', en: 'Ask the price' },
    drag: { ta: 'சுழற்ற இழுக்கவும்', en: 'Drag to turn' },
    canvas: { ta: '3D மாலை. சுழற்ற இழுக்கவும்.', en: 'The garland in 3D. Drag to turn it.' },
    message: {
      ta: (name, colour) => `வணக்கம்! எனக்கு ${name} (${colour}) வேண்டும். விலையும் நேரமும் சொல்லுங்கள்.`,
      en: (name, colour) => `Hi! I'd like the ${name} in ${colour.toLowerCase()}. Could you share the price and timing?`,
    },
  },

  marquee: {
    label: { ta: 'நாங்கள் பயன்படுத்தும் பூக்கள்', en: 'Flowers we use' },
    uses: {
      ta: ['திருமணம்', 'கோயில்', 'நிச்சயதார்த்தம்', 'வரவேற்பு', 'திருவிழா', 'பூஜை'],
      en: ['Weddings', 'Temples', 'Engagements', 'Welcomes', 'Festivals', 'Pooja'],
    },
  },

  work: {
    eyebrow: { ta: '02 — எங்கள் படைப்புகள்', en: '02 — Our work' },
    title: { ta: ['எங்கள்', 'கைவண்ணம்'], en: ['Fresh from', 'our table'] },
    before: {
      ta: 'திருமணம், கோயில், குடும்ப விழாக்களுக்கு நாங்கள் கட்டிய மாலைகள். மேலும் படங்கள் எங்கள் ',
      en: 'Garlands we tied for weddings, temples and family functions. See more on ',
    },
    after: { ta: ' பக்கத்தில்.', en: '.' },
  },

  occasions: {
    eyebrow: { ta: '03 — விழாக்கள்', en: '03 — Occasions' },
    title: { ta: ['ஒவ்வொரு', 'நல்ல நாளுக்கும்'], en: ['For every', 'occasion'] },
    plan: { ta: 'திட்டமிடுவோம்', en: 'Plan with us' },
    message: {
      ta: (name) => `வணக்கம்! மாலைகள் பற்றிப் பேச வேண்டும். நிகழ்வு: ${name}`,
      en: (name) => `Hi! I'd like to plan garlands for: ${name}.`,
    },
  },

  process: {
    eyebrow: { ta: '04 — செய்முறை', en: '04 — How we make it' },
    title: { ta: ['மொட்டு முதல்', 'மாலை வரை'], en: ['From bud to', 'garland'] },
    steps: {
      ta: [
        { title: 'உங்கள் நிகழ்வைச் சொல்லுங்கள்', text: 'தேதி, நிறம், மாலை வகையைப் பகிருங்கள். பிடித்த மாலையின் படம் இருந்தால் அனுப்பலாம்.' },
        { title: 'பூக்களைத் தேர்ந்தெடுக்கிறோம்', text: 'உங்கள் ஆர்டருக்கான பூக்களைப் புதிதாகத் தேர்ந்தெடுக்கிறோம். மொட்டுகள் சரியான நேரத்தில் மலரும்.' },
        { title: 'கையால் கட்டுகிறோம்', text: 'ஒவ்வொரு பூவையும் நூலில் பட்டை பட்டையாக, பாரம்பரிய முறையில் கையால் கட்டுகிறோம்.' },
        { title: 'சரியான நேரத்தில் தயார்', text: 'கடைக்கு வந்து பெற்றுக்கொள்ளலாம், அல்லது மண்டபம், கோயிலுக்கு டெலிவரி பற்றிக் கேளுங்கள்.' },
      ],
      en: [
        { title: 'Tell us the occasion', text: 'Share the date, colours and style you have in mind. A photo of a garland you love helps too.' },
        { title: 'We pick the flowers', text: 'Flowers are chosen fresh for your order, so the buds open right on time.' },
        { title: 'Tied by hand', text: 'Every flower is knotted onto the thread by hand, band by band, the traditional way.' },
        { title: 'Ready on time', text: 'Pick it up from the shop, or ask us about delivery to your hall or temple.' },
      ],
    },
  },

  order: {
    eyebrow: { ta: '05 — ஆர்டர்', en: '05 — Order' },
    title: { ta: ['உங்களுக்காகக்', 'கட்டுவோம்'], en: ["Let's make", 'yours'] },
    text: {
      ta: 'விவரங்களை நிரப்புங்கள் — உங்கள் செய்தியுடன் வாட்ஸ்அப் திறக்கும். விலையும் நேரமும் நாங்கள் சொல்வோம்.',
      en: "Fill in the details and WhatsApp opens with your message ready. We'll reply with the price and timing.",
    },
    call: { ta: 'அழைக்க', en: 'Call' },
    shop: { ta: 'கடை', en: 'Shop' },
    open: { ta: 'நேரம்', en: 'Open' },
    name: { ta: 'உங்கள் பெயர்', en: 'Your name' },
    occasion: { ta: 'நிகழ்வு', en: 'Occasion' },
    garland: { ta: 'மாலை', en: 'Garland' },
    qty: { ta: 'எத்தனை', en: 'How many' },
    date: { ta: 'தேவைப்படும் தேதி', en: 'Date needed' },
    notes: { ta: 'வேறு ஏதாவது', en: 'Anything else' },
    notesHint: { ta: 'நிறம், நீளம், இடம், நேரம்…', en: 'Colours, length, venue, time…' },
    other: { ta: 'மற்றவை', en: 'Other' },
    notSure: { ta: 'இன்னும் முடிவு செய்யவில்லை', en: 'Not sure yet' },
    send: { ta: 'வாட்ஸ்அப்பில் அனுப்புங்கள்', en: 'Send on WhatsApp' },
    message: {
      ta: (f, shop) => [`வணக்கம் ${shop}! நான் ${f.name}.`, `நிகழ்வு: ${f.occasion}`, `மாலை: ${f.garland} × ${f.qty}`, `தேதி: ${f.date}`, f.notes && `குறிப்பு: ${f.notes}`],
      en: (f, shop) => [`Hi ${shop}! I'm ${f.name}.`, `Occasion: ${f.occasion}`, `Garland: ${f.garland} × ${f.qty}`, `Date: ${f.date}`, f.notes && `Notes: ${f.notes}`],
    },
  },

  footer: {
    hello: { ta: 'வணக்கம்', en: 'Vanakkam' },
    title: { ta: ['நன்றி!', 'மீண்டும் வருக'], en: ['Thank you,', 'visit again.'] },
    line: { ta: 'உங்கள் நல்ல நாட்களில் எங்கள் மாலைகளும் இருக்கட்டும்.', en: 'May our garlands be part of all your good days.' },
    love: { ta: 'அன்புடன்', en: 'With love' },
    order: { ta: 'வாட்ஸ்அப்பில் ஆர்டர்', en: 'Order on WhatsApp' },
    photo: { ta: 'கை கூப்பி வணக்கம்', en: 'Vanakkam, with folded hands' },
    explore: { ta: 'பக்கங்கள்', en: 'Explore' },
    shop: { ta: 'கடை', en: 'Shop' },
    open: { ta: 'நேரம்', en: 'Open' },
    contact: { ta: 'தொடர்புக்கு', en: 'Say hello' },
  },
}
