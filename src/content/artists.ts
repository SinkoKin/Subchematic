export type ArtistLink = { label: string; url: string; handle?: string };

export type Artist = {
  id: string;
  name: string;
  index: string;
  role: string;
  realName: string;
  location: string;
  tagline: string;
  quote: string;
  quoteSource: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  bio: string[];
  identity: string[];
  links: ArtistLink[];
  trackIds: string[];
  appearances: { title: string; venue: string; date: string; href: string }[];
  gallery?: { src: string; alt: string }[];
};

export const artists: Artist[] = [
  {
    id: 'sanes',
    name: 'SANES',
    index: '01',
    role: 'CO-FOUNDER / SELECTOR',
    realName: 'Ihssan Ben Khallouq',
    location: 'MARRAKECH, MA',
    tagline: 'UNDERGROUND GROOVES.',
    quote: 'Underground grooves.',
    quoteSource: 'SANES — PUBLIC BIO',
    image: '/media/artists/sanes.webp',
    imageAlt:
      'Ihssan Ben Khallouq, SANES, adjusting a dark cap against a warm plaster wall.',
    imagePosition: '50% 35%',
    bio: [
      'SANES is a co-founder of SUBSCHEMATIC COLLECTIVE and one half of its founding direction. His public signature is deliberately short: underground grooves.',
      'As a selector, he works the low-slung and the hypnotic — records that make a room lean in rather than reach up. The booth is close to the floor by design; the selection is meant to be felt before it is named.',
      'Based in Marrakech, he is part of the small group building the collective’s rooms, its visual language and its circle of collaborators.',
    ],
    identity: ['UNDERGROUND GROOVES', 'SELECTOR', 'CO-FOUNDER'],
    links: [{ label: 'INSTAGRAM', url: 'https://www.instagram.com/sanes.music/', handle: '@sanes.music' }],
    trackIds: [],
    appearances: [],
  },
  {
    id: 'psi',
    name: 'PSI',
    index: '02',
    role: 'CO-FOUNDER / PRODUCER / SELECTOR',
    realName: 'Mehdi Kassori',
    location: 'MARRAKECH, MA',
    tagline: 'THE SPACE BETWEEN RHYTHM AND SILENCE.',
    quote:
      'Psi treats the dancefloor as a cognitive field. Loops evolve slowly, textures breathe, and time becomes elastic.',
    quoteSource: 'PSI — SOUNDCLOUD BIO',
    image: '/media/artists/psi.webp',
    imageAlt:
      'PSI profile image: a painterly portrait of a bearded figure in orange sunglasses, rendered in teal and orange brushstrokes.',
    bio: [
      'PSI is a co-founder, producer and selector. His practice treats sound as a listening experiment rather than a performance — an investigation of perception, attention and the subtle space between rhythm and silence.',
      'Rooted in minimal, rominimal and dub-influenced techno, his sets move at the speed of texture. Loops evolve slowly; low end does the talking; time becomes elastic. The name comes from the idea of psi phenomena — signals that exist beyond immediate explanation.',
      'He records and releases as Ψ, with pre-masters and extended transmissions shared through the collective’s SoundCloud orbit.',
    ],
    identity: ['MINIMAL', 'ROMINIMAL', 'DUB-INFLUENCED TECHNO', 'LISTENING EXPERIMENT'],
    links: [
      { label: 'SOUNDCLOUD', url: 'https://soundcloud.com/mehdi-kassori-895289668', handle: 'PSI Ψ' },
      { label: 'INSTAGRAM', url: 'https://www.instagram.com/psi.aiff/', handle: '@psi.aiff' },
    ],
    trackIds: ['kala', 'apophenia', 'covered', 'moorish'],
    appearances: [],
  },
  {
    id: 'svg',
    name: 'SVG',
    index: '03',
    role: 'ARTIST / CO-FOUNDER',
    realName: 'Ilyas Naim',
    location: 'MARRAKECH, MA',
    tagline: 'SCALABLE VECTOR GROOVE.',
    quote: 'Eight years in the booth. One continuous signal.',
    quoteSource: 'SVG — OFFICIAL SITE',
    image: '/media/artists/svg-portrait.webp',
    imageAlt:
      'Ilyas Naim, SVG, in a dark green bomber jacket and sunglasses, photographed against a painted wall.',
    imagePosition: '50% 28%',
    bio: [
      'SVG is Ilyas Naim, a Marrakech DJ and audio-visual artist with eight years behind the decks. His project name is a working principle: scalable vector groove — a set that can expand or contract without losing its shape.',
      'House sits at the core. Electro, funk, groove and acid house move through the blend. The result is physical rather than nostalgic: sharp edges, warm low end, a continuous signal.',
      'His Instagram bio describes him as a co-founder of SUBSCHEMATIC COLLECTIVE; the collective’s public programme has also presented him as an artist in its orbit. Both roles belong to the same frequency.',
    ],
    identity: ['ELECTRO', 'HOUSE', 'FUNK', 'GROOVE', 'ACID HOUSE'],
    links: [
      { label: 'SOUNDCLOUD', url: 'https://soundcloud.com/ilyas-naim-852221500', handle: 'SVG' },
      { label: 'INSTAGRAM', url: 'https://www.instagram.com/_svg.aiff27/', handle: '@_svg.aiff27' },
      { label: 'OFFICIAL SITE', url: 'https://svg-aiff27.vercel.app/', handle: 'svg-aiff27.vercel.app' },
    ],
    trackIds: ['lenvers', 'work'],
    appearances: [],
    gallery: [
      {
        src: '/media/artists/svg-01.webp',
        alt: 'SVG behind the decks in a dark room, lit by a single warm lamp.',
      },
      {
        src: '/media/artists/svg-04.webp',
        alt: 'SVG in a dark bomber jacket and cap, lit by red club light.',
      },
      {
        src: '/media/artists/svg-05.webp',
        alt: 'SVG in profile behind the decks, washed in violet light.',
      },
      {
        src: '/media/artists/svg-06.webp',
        alt: 'SVG at the mixer in a patterned shirt, with a dancer and speakers behind him.',
      },
    ],
  },
];

export const getArtist = (id: string) => artists.find((artist) => artist.id === id);

export const collectiveAppearances = [
  {
    title: 'VELASCO × SUBSCHEMATIC',
    venue: "L'ENVERS",
    date: '29.10.26',
    href: '/programme/velasco',
    note: 'Collective billing — individual member appearances not specified in public materials.',
  },
];
