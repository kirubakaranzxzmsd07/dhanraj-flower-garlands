// The garland styles shown in 3D.
// pattern(colour) lists [flower, colour, rings] bands, repeated from the bottom up.
// Flowers you can use: rose, marigold, jasmine, leaf, tulsi
// word is the big Tamil word shown behind the garland.
const JASMINE = '#fffaf0'
const LEAF = '#3d7a32'
const colour = (ta, en, hex) => ({ name: { ta, en }, hex })

export const garlands = [
  {
    id: 'rose',
    word: 'ரோஜா',
    name: { ta: 'ரோஜா மாலை', en: 'Rose Maalai' },
    line: {
      ta: 'இரண்டு நிற ரோஜாக்கள், இடையிடையே பச்சை இலைகள்.',
      en: 'Roses in two colours, with fresh green leaves between the bands.',
    },
    for: { ta: 'வரவேற்பு, பிறந்தநாள், கௌரவம்', en: 'Receptions, birthdays, honours' },
    colours: [
      colour('இளஞ்சிவப்பு', 'Pink', '#f29ab0'),
      colour('சிவப்பு', 'Red', '#c2183f'),
      colour('மஞ்சள்', 'Yellow', '#ffc94a'),
      colour('இளம் ஆரஞ்சு', 'Peach', '#ffb08a'),
    ],
    pattern: (c) => [['rose', c, 4], ['leaf', LEAF, 1], ['rose', '#fff3ea', 4], ['leaf', LEAF, 1]],
  },
  {
    id: 'wedding',
    word: 'மணமாலை',
    name: { ta: 'கல்யாண மாலை', en: 'Wedding Maalai' },
    line: {
      ta: 'அடர்த்தியான ரோஜா மாலை, இடையிடையே மல்லிகைப் பட்டைகள், கீழே தங்கக் குஞ்சம். மணமக்களுக்கு ஜோடியாகக் கட்டித் தருகிறோம்.',
      en: 'A full rose garland banded with jasmine and finished with a gold tassel. Tied as a matching pair for the couple.',
    },
    for: { ta: 'திருமணம், வரவேற்பு', en: 'Weddings, receptions' },
    colours: [colour('சிவப்பு', 'Red', '#b3123a'), colour('அடர் சிவப்பு', 'Maroon', '#7c0c24'), colour('இளஞ்சிவப்பு', 'Pink', '#e0567a')],
    pattern: (c) => [['rose', c, 6], ['jasmine', JASMINE, 7]],
  },
  {
    id: 'thulasi',
    word: 'துளசி',
    name: { ta: 'துளசி மாலை', en: 'Thulasi Maalai' },
    line: {
      ta: 'பெருமாளுக்கு உகந்த துளசி மாலை, சிறிய ரோஜா முடிச்சுகளுடன்.',
      en: 'Fresh tulsi, dear to Perumal, with small rose knots.',
    },
    for: { ta: 'பெருமாள் கோவில், ஏகாதசி', en: 'Perumal temple, Ekadasi' },
    colours: [colour('சிவப்பு', 'Red', '#c2183f'), colour('இளஞ்சிவப்பு', 'Pink', '#e0567a'), colour('மஞ்சள்', 'Yellow', '#ffc21a')],
    pattern: (c) => [['tulsi', '#3f6f2e', 9], ['rose', c, 1]],
  },
  {
    id: 'temple',
    word: 'கோவில்',
    name: { ta: 'சாமி மாலை', en: 'Temple Maalai' },
    line: {
      ta: 'இரு நிறச் செண்டுமல்லியுடன் சிவப்பு ரோஜா. பளிச்சென்ற நிறம், சீக்கிரம் வாடாது.',
      en: 'Two shades of marigold with a touch of red rose. Bright, full and slow to wilt.',
    },
    for: { ta: 'கோவில், பூஜை, விழாக்கள்', en: 'Temples, pooja, festivals' },
    colours: [colour('ஆரஞ்சு', 'Orange', '#f06a00'), colour('காவி', 'Saffron', '#e04e00'), colour('மஞ்சள்', 'Yellow', '#ffc21a')],
    pattern: (c) => [['marigold', c, 3], ['marigold', '#ffad0d', 3], ['rose', '#b3123a', 1]],
  },
  {
    id: 'jasmine',
    word: 'மல்லிகை',
    name: { ta: 'மல்லிகை மாலை', en: 'Jasmine Maalai' },
    line: {
      ta: 'நெருக்கமான மல்லிகை மொட்டுகள், ரோஜா முடிச்சுகளுடன். வாசலிலேயே மணக்கும்.',
      en: 'Close-packed jasmine buds with rose knots. You can smell it from the doorway.',
    },
    for: { ta: 'நிச்சயதார்த்தம், பூஜை, பரிசு', en: 'Engagements, pooja, gifts' },
    colours: [colour('சிவப்பு', 'Red', '#c2183f'), colour('இளஞ்சிவப்பு', 'Pink', '#e0567a'), colour('ஆரஞ்சு', 'Orange', '#f06a00')],
    pattern: (c) => [['jasmine', JASMINE, 12], ['rose', c, 1]],
  },
  {
    id: 'welcome',
    word: 'வரவேற்பு',
    name: { ta: 'வரவேற்பு மாலை', en: 'Welcome Maalai' },
    line: {
      ta: 'ரோஜா, செண்டுமல்லி, மல்லிகை சேர்ந்த மாலை — சிறப்பு விருந்தினரைக் கௌரவிக்க ஏற்றது.',
      en: 'Rose, marigold and jasmine together — the right garland to honour a chief guest.',
    },
    for: { ta: 'விழாக்கள், நிகழ்ச்சிகள், விருந்தினர்', en: 'Functions, events, guests' },
    colours: [colour('சிவப்பு', 'Red', '#b3123a'), colour('இளஞ்சிவப்பு', 'Pink', '#e0567a'), colour('வெள்ளை', 'White', '#fff3ea')],
    pattern: (c) => [['rose', c, 3], ['marigold', '#ffa200', 2], ['jasmine', JASMINE, 5], ['marigold', '#ffa200', 2]],
  },
]

// word is the big Tamil word on each arch
export const occasions = [
  {
    word: 'கல்யாணம்',
    colour: '#b3123a',
    name: { ta: 'திருமணம்', en: 'Wedding' },
    line: { ta: 'மணமக்களுக்கு ஜோடி மாலை, இரு வீட்டாருக்கும் மாலைகள்.', en: 'A matching pair for the couple, and garlands for both families.' },
  },
  {
    word: 'நிச்சயதார்த்தம்',
    colour: '#d9607e',
    name: { ta: 'நிச்சயதார்த்தம்', en: 'Engagement' },
    line: { ta: 'மோதிரம் மாற்றும் விழாவுக்கு, மென்மையான நிறங்களில் லேசான மாலைகள்.', en: 'Lighter garlands in soft colours for the ring ceremony.' },
  },
  {
    word: 'கோவில்',
    colour: '#e8730c',
    name: { ta: 'கோவில் & பூஜை', en: 'Temple & pooja' },
    line: { ta: 'பெருமாள் சேவைக்கும், வீட்டுப் பூஜைக்கும், சிறப்பு நாட்களுக்கும் மாலைகள்.', en: 'Garlands for Perumal, for pooja at home and for special days.' },
  },
  {
    word: 'வரவேற்பு',
    colour: '#2f5d34',
    name: { ta: 'வரவேற்பு', en: 'Welcome' },
    line: { ta: 'விழாக்களில் சிறப்பு விருந்தினர்களைக் கௌரவிக்க மாலைகள்.', en: 'Garlands to honour chief guests at functions and events.' },
  },
  {
    word: 'திருவிழா',
    colour: '#b98a2e',
    name: { ta: 'திருவிழா', en: 'Festival' },
    line: { ta: 'வைகுண்ட ஏகாதசி போன்ற விழா நாட்களுக்கு, வீட்டிலும் கோவிலிலும்.', en: 'For festival days like Vaikunta Ekadasi, at home and at the temple.' },
  },
]
