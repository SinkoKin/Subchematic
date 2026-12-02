export type ArchiveCategory = 'GATHERING' | 'TRANSMISSION' | 'OBJECT';

export type ArchiveItem = {
  id: string;
  title: string;
  subtitle?: string;
  date: string;
  year: string;
  location: string;
  category: ArchiveCategory;
  image: string;
  alt: string;
  credit?: string;
  href?: string;
  width: number;
  height: number;
  span?: 'wide' | 'tall' | 'normal';
};

export const archive: ArchiveItem[] = [
  {
    id: 'velasco-01',
    title: 'VELASCO × SUBSCHEMATIC',
    subtitle: 'RED ROOM / 01',
    date: '29.10.26',
    year: '2026',
    location: "L'ENVERS / MARRAKECH",
    category: 'GATHERING',
    image: '/media/archive/velasco-01.webp',
    alt: 'Velasco behind the decks at L’Envers, bathed in red light.',
    credit: '@marrakech_black_and_white',
    href: '/programme/velasco',
    width: 1800,
    height: 1800,
    span: 'tall',
  },
  {
    id: 'velasco-02',
    title: 'VELASCO × SUBSCHEMATIC',
    subtitle: 'RED ROOM / 02',
    date: '29.10.26',
    year: '2026',
    location: "L'ENVERS / MARRAKECH",
    category: 'GATHERING',
    image: '/media/archive/velasco-02.webp',
    alt: 'Velasco at the L’Envers booth, headphones on, red light across the room.',
    credit: '@marrakech_black_and_white',
    href: '/programme/velasco',
    width: 1600,
    height: 1600,
  },
  {
    id: 'transmission-000',
    title: 'WE ARE SUBSCHEMATIC',
    subtitle: 'TRANSMISSION 000',
    date: '04.08.26',
    year: '2026',
    location: 'DIGITAL / MARRAKECH',
    category: 'TRANSMISSION',
    image: '/media/archive/transmission-000.webp',
    alt: 'Black launch artwork with a white ring of stick figures, bursts between them, and the text WE ARE SUBSCHEMATIC COLLECTIVE.',
    credit: 'SUBSCHEMATIC',
    width: 1254,
    height: 1254,
  },
  {
    id: 'velasco-poster',
    title: 'L’ENVERS INVITES VELASCO',
    subtitle: 'POSTER / 29.10.26',
    date: '29.10.26',
    year: '2026',
    location: "L'ENVERS / MARRAKECH",
    category: 'OBJECT',
    image: '/media/archive/velasco-poster.webp',
    alt: 'Velasco poster with red Arabic calligraphy and white type on black.',
    credit: 'SUBSCHEMATIC',
    href: '/programme/velasco',
    width: 896,
    height: 1120,
    span: 'tall',
  },
  {
    id: 'the-seal',
    title: 'THE SEAL',
    subtitle: 'RING OF FIGURES',
    date: 'UNDATED',
    year: '2026',
    location: 'THE COLLECTIVE',
    category: 'OBJECT',
    image: '/media/brand/emblem-plate.webp',
    alt: 'The SUBSCHEMATIC seal: a ring of stick figures holding hands with starbursts between them.',
    credit: 'SUBSCHEMATIC',
    width: 1200,
    height: 1200,
  },
  {
    id: 'underground-tee',
    title: 'UNDERGROUND TEE',
    subtitle: 'PROTOTYPE / BACK PRINT',
    date: '2026',
    year: '2026',
    location: 'THE STUDIO',
    category: 'OBJECT',
    image: '/media/merch/underground-blue.webp',
    alt: 'Black tee with a blue ring of stick figures, a red map, and UNDERGROUND arched above.',
    credit: 'SUBSCHEMATIC — PROTOTYPE',
    href: '/merch',
    width: 1152,
    height: 1536,
    span: 'tall',
  },
];

export const archiveFilters: { label: string; value: 'ALL' | ArchiveCategory }[] = [
  { label: 'ALL', value: 'ALL' },
  { label: 'GATHERINGS', value: 'GATHERING' },
  { label: 'TRANSMISSIONS', value: 'TRANSMISSION' },
  { label: 'OBJECTS', value: 'OBJECT' },
];
