export type EventStatus = 'UPCOMING' | 'PAST';

export type EventRecord = {
  slug: string;
  code: string;
  title: string;
  subtitle?: string;
  status: EventStatus;
  dateISO: string;
  dateLong: string;
  dateShort: string;
  day: string;
  dayNum: string;
  month: string;
  year: string;
  time: string | null;
  venue: string;
  city: string;
  address: string;
  mapsQuery: string;
  entry: string;
  lineup: string[];
  poster: string;
  posterAlt: string;
  photos?: { src: string; alt: string }[];
  photoCredit?: string;
  instagram: string;
  description: string;
  note?: string;
  calendar: boolean;
};

export const events: EventRecord[] = [
  {
    slug: 'velasco',
    code: 'VELASCO × SUB',
    title: 'VELASCO × SUBSCHEMATIC',
    subtitle: 'L’ENVERS INVITES',
    status: 'PAST',
    dateISO: '2026-10-29',
    dateLong: 'THURSDAY 29 OCTOBER 2026',
    dateShort: '29.10.26',
    day: 'THURSDAY',
    dayNum: '29',
    month: 'OCT',
    year: '2026',
    time: '20:30 — 01:30',
    venue: "L'ENVERS",
    city: 'MARRAKECH, MOROCCO',
    address: '29 RUE IBN AICHA, MARRAKECH',
    mapsQuery: '29 Rue Ibn Aicha Marrakech',
    entry: 'DOOR SELECTION',
    lineup: ['VELASCO', 'SUBSCHEMATIC — OPENING + CLOSING'],
    poster: '/media/archive/velasco-poster.webp',
    posterAlt:
      'Velasco poster: red Arabic calligraphy and white VELASCO type on a black field, bordered by repeating VELASCO / فيلاسكو text.',
    photos: [
      {
        src: '/media/archive/velasco-01.webp',
        alt: 'Velasco behind the decks at L’Envers, bathed in red light, with a white neon sign in the foreground.',
      },
      {
        src: '/media/archive/velasco-02.webp',
        alt: 'Velasco at the L’Envers booth, headphones on, red light and a large neon letterform in front of the crowd.',
      },
    ],
    photoCredit: '@marrakech_black_and_white',
    instagram:
      'https://www.instagram.com/subschematic.collective/p/DfVCITCgtll/',
    description:
      "A night at L'Envers with Velasco. SUBSCHEMATIC opened and closed the room around the headline set — low ceilings, red light, and a booth close enough to touch the dance floor.",
    note: 'Photography by @marrakech_black_and_white.',
    calendar: false,
  },
];

export const getEvent = (slug: string) => events.find((event) => event.slug === slug);

export const pastEvents = events.filter((event) => event.status === 'PAST');
