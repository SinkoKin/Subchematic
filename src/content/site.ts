export type NavItem = { label: string; path: string; index: string };

export const site = {
  name: 'SUBSCHEMATIC',
  fullName: 'SUBSCHEMATIC COLLECTIVE',
  descriptor: 'Independent electronic music collective',
  city: 'Marrakech',
  country: 'Morocco',
  coords: '31.6295° N / 7.9811° W',
  coordinatesShort: '31.6295° N — 7.9811° W',
  instagram: 'https://www.instagram.com/subschematic.collective/',
  instagramHandle: '@subschematic.collective',
  instagramDM: 'https://ig.me/m/subschematic.collective',
  soundcloud: 'https://soundcloud.com/mehdi-kassori-895289668',
  psiSoundcloud: 'https://soundcloud.com/mehdi-kassori-895289668',
  svgSoundcloud: 'https://soundcloud.com/ilyas-naim-852221500',
  sanesInstagram: 'https://www.instagram.com/sanes.music/',
  psiInstagram: 'https://www.instagram.com/psi.aiff/',
  svgInstagram: 'https://www.instagram.com/_svg.aiff27/',
  svgSite: 'https://svg-aiff27.vercel.app/',
  venue: "L'Envers, 29 Rue Ibn Aicha, Marrakech",
  copyright: '© 2026 SUBSCHEMATIC COLLECTIVE. ALL RIGHTS RESERVED.',
  credit: 'DESIGNED IN MARRAKECH',
} as const;

export const nav: NavItem[] = [
  { label: 'HOME', path: '/', index: '00' },
  { label: 'PROGRAMME', path: '/programme', index: '01' },
  { label: 'SOUND', path: '/sound', index: '02' },
  { label: 'ARTISTS', path: '/artists', index: '03' },
  { label: 'COLLECTIVE', path: '/collective', index: '04' },
  { label: 'ARCHIVE', path: '/archive', index: '05' },
  { label: 'MERCH', path: '/merch', index: '06' },
  { label: 'CONTACT', path: '/contact', index: '07' },
];

export const manifesto = {
  headline: 'SMALL ROOMS. UNDERGROUND MUSIC.',
  body: "We're an independent collective in Marrakech. Our residents and guests play minimal house, deep tech, microhouse and breakbeat in rooms where the booth and the dance floor stay close.",
  launch:
    'A collective of creatives, music lovers and free thinkers. Uniting underground culture, art and sound. Building connections, creating experiences, and pushing boundaries. More than music. It’s a movement.',
  launchAttribution: 'TRANSMISSION 000 — 04.08.26',
};

export const principles = [
  {
    index: '01',
    title: 'SELECTION',
    text: 'The record before the room. The right sound at the right hour, chosen for the people in front of it.',
  },
  {
    index: '02',
    title: 'ATMOSPHERE',
    text: 'Light, smoke, distance, volume. The conditions that let a room become one organism.',
  },
  {
    index: '03',
    title: 'SOUND',
    text: 'Deep systems, patient low end, detail you can feel. Frequencies that reward attention.',
  },
  {
    index: '04',
    title: 'COMMUNITY',
    text: 'A small orbit of artists, dancers and listeners. Built slowly, held together by shared nights.',
  },
];

export const timeline = [
  {
    date: '04.08.26',
    label: 'TRANSMISSION 000',
    title: 'WE ARE SUBSCHEMATIC COLLECTIVE',
    text: 'The collective introduces itself with a manifesto and a seal: a circle of figures, hands joined, bursts between them.',
    href: '/archive',
  },
  {
    date: '29.10.26',
    label: 'GATHERING',
    title: 'VELASCO × SUBSCHEMATIC',
    text: "L'Envers, Marrakech. SUBSCHEMATIC opens and closes around a headline set from Velasco.",
    href: '/programme/velasco',
  },
];
