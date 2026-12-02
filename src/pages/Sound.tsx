import { useSearchParams } from 'react-router-dom';
import { Action, SectionHeader, TextLink } from '../components/Brand';
import { PageHero } from '../components/PageHero';
import { SoundPlayer } from '../components/SoundPlayer';
import { ArrowUpRight } from '../components/Icons';
import { formatTime, tracks } from '../content/music';
import { site } from '../content/site';
import { useMeta } from '../lib/useMeta';
import { usePageReveal } from '../lib/usePageReveal';

export default function Sound() {
  useMeta(
    'Sound — SUBSCHEMATIC COLLECTIVE',
    'Selected frequencies: pre-masters, extended mixes and sets by PSI and SVG. Streamed through official SoundCloud channels. No autoplay.',
  );
  usePageReveal([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const requested = searchParams.get('track');
  const initialId = tracks.some((track) => track.id === requested)
    ? (requested as string)
    : tracks[0].id;

  const handleTrackChange = (id: string) => {
    setSearchParams({ track: id }, { replace: true });
  };

  return (
    <div className="sound-page">
      <PageHero
        index="02"
        label="SOUND"
        meta="OFFICIAL STREAMS / NO AUTOPLAY"
        lines={['SELECTED', 'FREQUENCIES.']}
        description="Recorded transmissions from the collective and its orbit. Pre-masters, extended mixes and sets, streamed through the artists’ own SoundCloud channels."
        stats={[
          { label: 'TRANSMISSIONS', value: '06' },
          { label: 'ARTISTS', value: 'PSI / SVG' },
          { label: 'PLAYBACK', value: 'OFFICIAL' },
        ]}
      />

      <section className="sound-page__player-section">
        <div className="shell">
          <SoundPlayer tracks={tracks} initialId={initialId} onTrackChange={handleTrackChange} />
        </div>
      </section>

      <section className="section section--dark sound-notes">
        <div className="shell">
          <SectionHeader index="01" label="SIGNAL NOTES" meta="HOW THE FREQUENCIES MOVE" />
          <div className="sound-notes__grid">
            <article data-reveal>
              <span className="mono">01 / SOURCE</span>
              <h3>OFFICIAL STREAMS</h3>
              <p>
                Every transmission is played through the artist’s public SoundCloud widget.
                Artwork, titles and durations belong to the artists.
              </p>
            </article>
            <article data-reveal>
              <span className="mono">02 / CONTROL</span>
              <h3>NO AUTOPLAY</h3>
              <p>
                Nothing starts by itself. Press play, seek with the waveform, set the volume.
                The player never takes the room before you do.
              </p>
            </article>
            <article data-reveal>
              <span className="mono">03 / STATUS</span>
              <h3>PRE-MASTERS</h3>
              <p>
                Several transmissions are pre-masters or snippets shared by the artists. They
                are documents of the work in motion, not final releases.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--light sound-log">
        <div className="shell">
          <SectionHeader index="02" label="TRANSMISSION LOG" meta="2025–2026 / PUBLIC" light />
          <h2 className="sound-log__title" data-reveal>
            THE FILE, IN ORDER.
          </h2>

          <div className="sound-table" role="table" aria-label="Transmission log">
            <div className="sound-table__head" role="row">
              <span role="columnheader">#</span>
              <span role="columnheader">ARTIST</span>
              <span role="columnheader">TITLE</span>
              <span role="columnheader">TYPE</span>
              <span role="columnheader">TIME</span>
              <span role="columnheader">LINK</span>
            </div>
            {tracks.map((track, index) => (
              <div className="sound-table__row" role="row" key={track.id}>
                <span role="cell" className="mono">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span role="cell">{track.artist}</span>
                <span role="cell" className="sound-table__title">
                  {track.title}
                </span>
                <span role="cell" className="mono">
                  {track.type}
                </span>
                <span role="cell" className="mono">
                  {formatTime(track.durationMs / 1000)}
                </span>
                <span role="cell">
                  <a
                    href={track.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="sound-table__link"
                    aria-label={`Open ${track.title} on SoundCloud`}
                  >
                    <ArrowUpRight />
                  </a>
                </span>
              </div>
            ))}
          </div>

          <p className="sound-log__note mono">
            DURATIONS SHOWN FROM PUBLIC METADATA. PRE-MASTERS MAY CHANGE. THE DUB CONTINUUM
            (2026) IS NO LONGER PUBLIC AND IS NOT INCLUDED.
          </p>
        </div>
      </section>

      <section className="section section--dark channels-section">
        <div className="shell">
          <SectionHeader index="03" label="CHANNELS" meta="FOLLOW THE SIGNAL" />
          <div className="channels-grid">
            <a
              className="channel-card"
              href={site.psiSoundcloud}
              target="_blank"
              rel="noreferrer noopener"
            >
              <span className="mono">PSI Ψ / SOUNDCLOUD</span>
              <h3>THE LISTENING EXPERIMENT</h3>
              <p>Pre-masters, extended mixes and dub-influenced techno.</p>
              <span className="channel-card__link">
                FOLLOW <ArrowUpRight />
              </span>
            </a>
            <a
              className="channel-card"
              href={site.svgSoundcloud}
              target="_blank"
              rel="noreferrer noopener"
            >
              <span className="mono">SVG / SOUNDCLOUD</span>
              <h3>SCALABLE VECTOR GROOVE</h3>
              <p>Sets and selections moving through electro, house, funk and acid.</p>
              <span className="channel-card__link">
                FOLLOW <ArrowUpRight />
              </span>
            </a>
            <a
              className="channel-card"
              href={site.instagram}
              target="_blank"
              rel="noreferrer noopener"
            >
              <span className="mono">COLLECTIVE / INSTAGRAM</span>
              <h3>THE NEXT TRANSMISSION</h3>
              <p>Announcements, rooms, posters and the occasional after-hour.</p>
              <span className="channel-card__link">
                FOLLOW <ArrowUpRight />
              </span>
            </a>
          </div>

          <div className="channels-section__foot">
            <p>All streams are official. The collective does not host or re-upload artist audio.</p>
            <Action to="/artists" variant="outline">
              MEET THE ARTISTS
            </Action>
          </div>
        </div>
      </section>
    </div>
  );
}
