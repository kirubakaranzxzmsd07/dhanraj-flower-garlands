// The garland styles shown in 3D.
// pattern(colour) lists [flower, colour, rings] bands, repeated from the bottom up.
// Flowers you can use: rose, marigold, jasmine, leaf
const JASMINE = '#fffaf0'
const LEAF = '#3d7a32'

export const garlands = [
  {
    id: 'wedding',
    name: 'Wedding Maalai',
    tamil: 'மணமாலை',
    line: 'Thick rose garland with bands of jasmine and a gold tassel. Made as a matching pair.',
    for: 'Weddings, receptions',
    colours: { Red: '#b3123a', Maroon: '#7c0c24', Pink: '#e0567a' },
    pattern: (c) => [['rose', c, 6], ['jasmine', JASMINE, 7]],
  },
  {
    id: 'temple',
    name: 'Temple Maalai',
    tamil: 'சாமி மாலை',
    line: 'Marigolds in two shades with a touch of red rose. Bright, full and long lasting.',
    for: 'Temples, pooja, festivals',
    colours: { Orange: '#f06a00', Saffron: '#e04e00', Yellow: '#ffc21a' },
    pattern: (c) => [['marigold', c, 3], ['marigold', '#ffad0d', 3], ['rose', '#b3123a', 1]],
  },
  {
    id: 'jasmine',
    name: 'Jasmine Maalai',
    tamil: 'மல்லிகை மாலை',
    line: 'Packed jasmine buds with small rose knots. The one you can smell from the door.',
    for: 'Engagements, pooja, gifts',
    colours: { Red: '#c2183f', Pink: '#e0567a', Orange: '#f06a00' },
    pattern: (c) => [['jasmine', JASMINE, 12], ['rose', c, 1]],
  },
  {
    id: 'rose',
    name: 'Rose Maalai',
    tamil: 'ரோஜா மாலை',
    line: 'Two colours of roses, finished with fresh green leaves between the bands.',
    for: 'Receptions, birthdays, honours',
    colours: { Pink: '#f29ab0', Red: '#c2183f', Yellow: '#ffc94a', Peach: '#ffb08a' },
    pattern: (c) => [['rose', c, 4], ['leaf', LEAF, 1], ['rose', '#fff3ea', 4], ['leaf', LEAF, 1]],
  },
  {
    id: 'welcome',
    name: 'Welcome Maalai',
    tamil: 'வரவேற்பு மாலை',
    line: 'Roses, marigold and jasmine together. Our pick for honouring a chief guest.',
    for: 'Functions, events, guests',
    colours: { Red: '#b3123a', Pink: '#e0567a', White: '#fff3ea' },
    pattern: (c) => [['rose', c, 3], ['marigold', '#ffa200', 2], ['jasmine', JASMINE, 5], ['marigold', '#ffa200', 2]],
  },
]

export const occasions = [
  { name: 'Wedding', tamil: 'கல்யாணம்', colour: '#b3123a', line: 'Matching garlands for the bride and groom, and for both families.' },
  { name: 'Engagement', tamil: 'நிச்சயதார்த்தம்', colour: '#d9607e', line: 'Lighter garlands in soft colours for the ring ceremony.' },
  { name: 'Temple & pooja', tamil: 'பூஜை', colour: '#e8730c', line: 'Garlands for the deity, for daily pooja or a special day.' },
  { name: 'Welcome', tamil: 'வரவேற்பு', colour: '#2f5d34', line: 'Garlands to honour chief guests at functions and events.' },
  { name: 'Festival', tamil: 'திருவிழா', colour: '#b98a2e', line: 'Festival days at home, at the temple and in the street.' },
]
