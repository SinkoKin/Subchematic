export const merch = {
  name: 'UNDERGROUND TEE',
  subline: 'BACK PRINT / TWO COLORWAYS',
  status: 'PROTOTYPE — NOT FOR SALE',
  intro:
    'A design study in three signals: the circle, the map, the word. The Underground tee exists as a prototype — no price, no cart, no quiet pre-order. When it is real, it will be here.',
  colorways: [
    {
      id: 'white-red',
      name: 'WHITE / RED',
      code: 'CW.01',
      image: '/media/merch/underground-white.webp',
      alt: 'Black tee, back print: a white ring of stick figures with bursts, a red map of Morocco, arched UNDERGROUND text and Arabic lettering below.',
    },
    {
      id: 'blue-red',
      name: 'BLUE / RED',
      code: 'CW.02',
      image: '/media/merch/underground-blue.webp',
      alt: 'Black tee, back print: a blue ring of stick figures with bursts, a red map of Morocco, arched UNDERGROUND text and Arabic lettering below.',
    },
  ],
  detailImage: '/media/merch/underground-detail.webp',
  detailAlt:
    'Close crop of the Underground tee print: blue figures, red map, white lettering.',
  fields: [
    { label: 'STATUS', value: 'PROTOTYPE' },
    { label: 'PRICE', value: 'TBC' },
    { label: 'SIZES', value: 'TBC' },
    { label: 'COLORWAYS', value: 'WHITE/RED, BLUE/RED' },
    { label: 'PRINT', value: 'BACK' },
    { label: 'FRONT', value: 'NOT SHOWN' },
  ],
  notes: [
    {
      index: '01',
      title: 'THE CIRCLE',
      text: 'The collective seal: eight figures, hands joined, bursts between them. A room seen from above.',
    },
    {
      index: '02',
      title: 'THE MAP',
      text: 'A red map of Morocco laid diagonally through the circle. Home is part of the graphic, not a caption.',
    },
    {
      index: '03',
      title: 'THE WORD',
      text: 'UNDERGROUND arched above; تحت الأرض below. The same idea in two directions.',
    },
  ],
  cta: 'REGISTER INTEREST',
  ctaHref: 'https://ig.me/m/subschematic.collective',
};
