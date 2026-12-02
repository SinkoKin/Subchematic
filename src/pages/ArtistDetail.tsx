import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Action, SectionHeader, SplitLines, TextLink } from '../components/Brand';
import { ArrowUpRight } from '../components/Icons';
import { Lightbox } from '../components/Lightbox';
import { artists, collectiveAppearances, getArtist } from '../content/artists';
import { formatTime, getTrack } from '../content/music';
import { useMeta } from '../lib/useMeta';
import { usePageReveal } from '../lib/usePageReveal';

export default function ArtistDetail() {
  const { id } = useParams();
  const artist = id ? getArtist(id) : undefined;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useMeta(
    artist ? `${artist.name} — SUBSCHEMATIC COLLECTIVE` : 'Artists — SUBSCHEMATIC COLLECTIVE',
    artist?.quote ?? 'SUBSCHEMATIC COLLECTIVE artists.',
  );
  usePageReveal([id]);

  if (!artist) return <Navigate to="/artists" replace />;

  const artistIndex = artists.findIndex((item) => item.id === artist.id);
  const nextArtist = artists[(artistIndex + 1) % artists.length];
  const transmissions = artist.trackIds.map((trackId) => getTrack(trackId));
  const gallery =
    artist.gallery?.map((image) => ({
      src: image.src,
      alt: image.alt,
      title: `${artist.name} — SIGNAL`,
      credit: 'SVG / OFFICIAL SITE',
    })) ?? [];

  return (
    <div className="artist-page">
      <div className="shell">
        <div className="artist-page__top">
          <Link to="/artists" className="back-link">
            <span aria-hidden="true">←</span> ALL ARTISTS
          </Link>
          <span className="mono">
            {artist.index} / {artist.role}
          </span>
        </div>

        <header className="artist-page__head">
          <div>
            <span className="mono artist-page__real">
              {artist.realName} / {artist.location}
            </span>
            <SplitLines as="h1" className="artist-page__title" lines={[artist.name]} />
            <p className="artist-page__tagline">{artist.tagline}</p>
          </div>
          <blockquote className="artist-page__quote" data-reveal>
            “{artist.quote}”
            <cite className="mono">{artist.quoteSource}</cite>
          </blockquote>
        </header>

        <div className="artist-page__layout">
          <figure className={`artist-page__portrait ${artist.id === 'psi' ? 'is-square' : ''}`}>
            <img
              src={artist.image}
              alt={artist.imageAlt}
              width={artist.id === 'psi' ? 300 : 1080}
              height={artist.id === 'psi' ? 300 : 1350}
              loading="eager"
              decoding="async"
              style={{ objectPosition: artist.imagePosition ?? '50% 30%' }}
            />
            <figcaption className="mono">
              OFFICIAL PORTRAIT / {artist.id === 'psi' ? 'PROFILE IMAGE' : '2026'} / {artist.location}
            </figcaption>
          </figure>

          <div className="artist-page__content">
            <SectionHeader index="01" label="PROFILE" meta={artist.role} />
            <div className="artist-page__bio">
              {artist.bio.map((paragraph) => (
                <p key={paragraph} data-reveal>
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="artist-tags" data-reveal>
              {artist.identity.map((tag) => (
                <span key={tag} className="mono">
                  {tag}
                </span>
              ))}
            </div>

            <div className="artist-links" data-reveal>
              {artist.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="artist-link"
                >
                  <span className="mono">{link.label}</span>
                  <span>{link.handle ?? link.url}</span>
                  <ArrowUpRight />
                </a>
              ))}
            </div>
          </div>
        </div>

        <section className="artist-transmissions" aria-labelledby="artist-transmissions-title">
          <SectionHeader index="02" label="TRANSMISSIONS" meta="SELECTED / PUBLIC" />
          <h2 id="artist-transmissions-title" className="artist-section-title" data-reveal>
            {transmissions.length > 0 ? 'HEAR THE SIGNAL.' : 'SIGNAL PENDING.'}
          </h2>

          {transmissions.length > 0 ? (
            <div className="artist-track-list">
              {transmissions.map((track, index) => (
                <Link to={`/sound?track=${track.id}`} className="artist-track" key={track.id}>
                  <span className="mono">{String(index + 1).padStart(2, '0')}</span>
                  <span className="artist-track__title">{track.title}</span>
                  <span className="mono">{track.type}</span>
                  <span className="mono">{formatTime(track.durationMs / 1000)}</span>
                  <span className="artist-track__open">
                    OPEN <ArrowUpRight />
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <div className="artist-track-empty" data-reveal>
              <p>
                No public transmission is archived for {artist.name} yet. The collective
                channels carry the signal when it lands.
              </p>
              <div className="artist-track-empty__actions">
                <Action to="/sound" variant="outline">
                  LISTEN TO THE COLLECTIVE
                </Action>
                <Action href={artist.links[0].url} variant="outline">
                  {artist.links[0].label}
                </Action>
              </div>
            </div>
          )}
        </section>

        <section className="artist-appearances" aria-labelledby="artist-appearances-title">
          <SectionHeader index="03" label="APPEARANCES" meta="COLLECTIVE BILLING" />
          <h2 id="artist-appearances-title" className="artist-section-title" data-reveal>
            IN THE ROOM.
          </h2>
          <div className="appearance-list">
            {collectiveAppearances.map((appearance) => (
              <Link to={appearance.href} className="appearance-row" key={appearance.title}>
                <span className="mono">{appearance.date}</span>
                <span className="appearance-row__title">{appearance.title}</span>
                <span className="mono">{appearance.venue}</span>
                <ArrowUpRight />
              </Link>
            ))}
          </div>
          <p className="artist-appearances__note mono">
            BILLED AS SUBSCHEMATIC COLLECTIVE. INDIVIDUAL MEMBER APPEARANCES ARE NOT SPECIFIED
            IN PUBLIC MATERIALS.
          </p>
        </section>

        {gallery.length > 0 && (
          <section className="artist-gallery" aria-labelledby="artist-gallery-title">
            <SectionHeader index="04" label="SIGNALS" meta="STUDIO / ROOM" />
            <h2 id="artist-gallery-title" className="artist-section-title" data-reveal>
              AFTER HOURS.
            </h2>
            <div className="artist-gallery__grid">
              {gallery.map((image, index) => (
                <button
                  type="button"
                  key={image.src}
                  className="artist-gallery__item"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`View image ${index + 1}: ${image.alt}`}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    width={1000}
                    height={1250}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="mono">{String(index + 1).padStart(2, '0')}</span>
                </button>
              ))}
            </div>
          </section>
        )}

        <Link to={`/artists/${nextArtist.id}`} className="artist-next">
          <span className="mono">NEXT ARTIST / {nextArtist.index}</span>
          <h2>{nextArtist.name}</h2>
          <span className="artist-next__arrow">
            <ArrowUpRight />
          </span>
        </Link>
      </div>

      {lightboxIndex !== null && gallery.length > 0 && (
        <Lightbox
          items={gallery}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onIndexChange={setLightboxIndex}
        />
      )}
    </div>
  );
}
