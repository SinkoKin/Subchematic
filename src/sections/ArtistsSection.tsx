import { Link } from 'react-router-dom';
import { artists } from '../content/artists';
import { Action, SectionHeader, SplitLines } from '../components/Brand';
import { ArrowUpRight } from '../components/Icons';

export function ArtistsSection() {
  return (
    <section className="section section--dark artists-home" aria-labelledby="artists-home-title">
      <div className="shell">
        <SectionHeader index="03" label="ARTISTS" meta="THE PEOPLE / THE FREQUENCIES" />

        <div className="section-intro">
          <SplitLines as="h2" className="display display--lg" lines={['THE PEOPLE.', 'THE FREQUENCIES.']} />
          <div className="section-intro__aside" data-reveal>
            <p>
              Selectors, producers and audio-visual artists. Based in Marrakech; connected by
              frequency. Three signals, one room.
            </p>
            <Action to="/artists" variant="outline">
              MEET THE ARTISTS
            </Action>
          </div>
        </div>

        <div className="artist-list" data-reveal-group>
          {artists.map((artist) => (
            <Link
              to={`/artists/${artist.id}`}
              className="artist-row"
              key={artist.id}
              data-reveal-item
            >
              <span className="artist-row__index mono">{artist.index}</span>
              <span className="artist-row__name">{artist.name}</span>
              <span className="artist-row__role mono">{artist.role}</span>
              <span className="artist-row__tagline">{artist.tagline}</span>
              <span className="artist-row__thumb">
                <img
                  src={artist.image}
                  alt={artist.imageAlt}
                  width={640}
                  height={640}
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <span className="artist-row__arrow">
                <ArrowUpRight />
              </span>
            </Link>
          ))}
        </div>

        <div className="artists-home__foot">
          <span className="mono">ROLES PER PUBLIC PROFILES / 2026</span>
          <span className="mono">FREQUENCY / 31.6295° N</span>
        </div>
      </div>
    </section>
  );
}
