import { Link } from 'react-router-dom';
import { Action, SectionHeader, TextLink } from '../components/Brand';
import { ArrowUpRight } from '../components/Icons';
import { PageHero } from '../components/PageHero';
import { artists } from '../content/artists';
import { useMeta } from '../lib/useMeta';
import { usePageReveal } from '../lib/usePageReveal';

export default function Artists() {
  useMeta(
    'Artists — SUBSCHEMATIC COLLECTIVE',
    'SANES, PSI and SVG. Selectors, producers and audio-visual artists from Marrakech, connected by frequency.',
  );
  usePageReveal([]);

  return (
    <div className="artists-page">
      <PageHero
        index="03"
        label="ARTISTS"
        meta="MARRAKECH / 2026"
        lines={['THE PEOPLE.', 'THE FREQUENCIES.']}
        titleClassName="page-hero__title--wide"
        description="Selectors, producers and audio-visual artists. Based in Marrakech; connected by frequency. Three signals, one room."
        stats={[
          { label: 'ARTISTS', value: '03' },
          { label: 'BASE', value: 'MARRAKECH' },
          { label: 'STATUS', value: 'ACTIVE' },
        ]}
      />

      <section className="section artists-editorial">
        <div className="shell">
          {artists.map((artist, index) => (
            <article
              className={`artist-profile ${index % 2 === 1 ? 'artist-profile--reverse' : ''}`}
              key={artist.id}
            >
              <div className="artist-profile__media">
                <Link to={`/artists/${artist.id}`} aria-label={`Open ${artist.name} profile`}>
                  <img
                    src={artist.image}
                    alt={artist.imageAlt}
                    width={artist.id === 'psi' ? 300 : 1080}
                    height={artist.id === 'psi' ? 300 : 1350}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    style={{ objectPosition: artist.imagePosition ?? '50% 30%' }}
                  />
                </Link>
                <div className="artist-profile__plate mono">
                  <span>PLATE {String(index + 1).padStart(2, '0')}</span>
                  <span>{artist.location}</span>
                </div>
              </div>

              <div className="artist-profile__body">
                <div className="artist-profile__top mono">
                  <span>
                    {artist.index} / {artist.role}
                  </span>
                  <span>{artist.realName}</span>
                </div>

                <h2 className="artist-profile__name">
                  <Link to={`/artists/${artist.id}`}>{artist.name}</Link>
                </h2>

                <p className="artist-profile__tagline">{artist.tagline}</p>

                <blockquote className="artist-profile__quote">
                  “{artist.quote}”
                  <cite className="mono">{artist.quoteSource}</cite>
                </blockquote>

                <p className="artist-profile__bio">{artist.bio[0]}</p>

                <div className="artist-profile__identity">
                  {artist.identity.map((tag) => (
                    <span key={tag} className="mono">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="artist-profile__actions">
                  <Action to={`/artists/${artist.id}`} variant="outline">
                    ENTER PROFILE
                  </Action>
                  {artist.links.slice(0, 1).map((link) => (
                    <a
                      key={link.url}
                      className="text-link"
                      href={link.url}
                      target="_blank"
                      rel="noreferrer noopener"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--light artists-note">
        <div className="shell">
          <SectionHeader index="04" label="THE ORBIT" meta="ROLES PER PUBLIC PROFILES" light />
          <div className="artists-note__grid">
            <h2 data-reveal>
              SMALL CIRCLE.
              <br />
              LONG FREQUENCY.
            </h2>
            <div data-reveal>
              <p>
                SUBSCHEMATIC is built around a small group of residents and collaborators.
                Roles are listed as they appear on public profiles: SANES and PSI as
                co-founders; SVG as artist and co-founder. The collective’s public programme
                also presents SVG as an artist in its orbit.
              </p>
              <p>
                The circle stays deliberately tight. New signals arrive through the channels,
                not through an open call.
              </p>
              <TextLink to="/collective">READ THE COLLECTIVE STORY</TextLink>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--dark artists-outro">
        <div className="shell">
          <span className="mono">OPEN / COLLABORATION</span>
          <h2 data-reveal>BRING A SIGNAL.</h2>
          <div className="artists-outro__actions">
            <Action href="https://ig.me/m/subschematic.collective" variant="lime" magnetic>
              OPEN A CHANNEL
            </Action>
            <Action to="/sound" variant="outline">
              HEAR THE FREQUENCIES
            </Action>
          </div>
        </div>
      </section>
    </div>
  );
}
