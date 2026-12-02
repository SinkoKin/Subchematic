export type Track = {
  id: string;
  artist: string;
  title: string;
  subtitle: string;
  type: string;
  duration: string;
  durationMs: number;
  url: string;
  artwork: string | null;
  cover?: 'svg';
  year: string;
};

export const tracks: Track[] = [
  {
    id: 'kala',
    artist: 'PSI Ψ',
    title: 'THE COSMIC FORM.. KĀLA 11:32',
    subtitle: 'PRE-MASTER / MIX',
    type: 'PRE-MASTER',
    duration: '6:17',
    durationMs: 377695,
    url: 'https://soundcloud.com/mehdi-kassori-895289668/psi-ps-the-cosmic-form-k-la-11',
    artwork: '/media/sound/psi-kala.webp',
    year: '2026',
  },
  {
    id: 'apophenia',
    artist: 'PSI Ψ',
    title: "APOPHENIA: MIND'S FALSE CONSTELLATION",
    subtitle: 'EXTENDED TRANSMISSION',
    type: 'MIX',
    duration: '1:53:24',
    durationMs: 6804338,
    url: 'https://soundcloud.com/mehdi-kassori-895289668/apophenia-minds-false-2',
    artwork: '/media/sound/psi-apophenia.webp',
    year: '2026',
  },
  {
    id: 'covered',
    artist: 'PSI Ψ',
    title: 'COVERED N MONEY',
    subtitle: 'PRE-MASTER VERSION',
    type: 'PRE-MASTER',
    duration: '4:28',
    durationMs: 268898,
    url: 'https://soundcloud.com/mehdi-kassori-895289668/psi-ps-covered-n-money-pre',
    artwork: '/media/sound/psi-covered.webp',
    year: '2026',
  },
  {
    id: 'moorish',
    artist: 'PSI Ψ & XANAKS',
    title: 'THE MOORISH TAMBOURS',
    subtitle: 'SNIPPET / PRE-MASTER',
    type: 'SNIPPET',
    duration: '1:21',
    durationMs: 81130,
    url: 'https://soundcloud.com/mehdi-kassori-895289668/psi-ps-xanaks-the-moorish',
    artwork: '/media/sound/psi-moorish.webp',
    year: '2026',
  },
  {
    id: 'lenvers',
    artist: 'SVG',
    title: 'L’ENVERS',
    subtitle: 'SET / MARRAKECH',
    type: 'SET',
    duration: '53:08',
    durationMs: 3188951,
    url: 'https://soundcloud.com/ilyas-naim-852221500/sets/lenvers',
    artwork: null,
    cover: 'svg',
    year: '2025',
  },
  {
    id: 'work',
    artist: 'SVG',
    title: 'WORK',
    subtitle: 'SET / MARRAKECH',
    type: 'SET',
    duration: '6:38',
    durationMs: 398132,
    url: 'https://soundcloud.com/ilyas-naim-852221500/sets/work-1',
    artwork: null,
    cover: 'svg',
    year: '2025',
  },
];

export const getTrack = (id: string | null) => tracks.find((track) => track.id === id) ?? tracks[0];

export const formatTime = (seconds: number) => {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const total = Math.floor(seconds);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  return `${m}:${String(s).padStart(2, '0')}`;
};
